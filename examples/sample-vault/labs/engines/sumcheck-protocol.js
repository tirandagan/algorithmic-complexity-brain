(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_sumcheckProtocol = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // Modular arithmetic over F_q (q prime). q === null means "work over Z".
  // Numbers stay below 2^53 because q <= 65521 and products are reduced at once.
  // ---------------------------------------------------------------------------
  const MAX_Q = 65521;
  const MAX_VARS = 4;

  function md(a, q) {
    if (q === null || q === undefined) return a;
    const r = a % q;
    return r < 0 ? r + q : r;
  }

  function isPrime(n) {
    if (!Number.isInteger(n) || n < 2) return false;
    if (n % 2 === 0) return n === 2;
    for (let f = 3; f * f <= n; f += 2) if (n % f === 0) return false;
    return true;
  }

  function inv(a, q) {
    let t = 0, nt = 1, r = q, nr = md(a, q);
    if (nr === 0) throw new Error('0 has no inverse mod ' + q);
    while (nr !== 0) {
      const qt = Math.floor(r / nr);
      [t, nt] = [nt, t - qt * nt];
      [r, nr] = [nr, r - qt * nr];
    }
    return md(t, q);
  }

  // Representative in (-q/2, q/2], handy for reading small integers mod q.
  function signedRep(a, q) {
    const r = md(a, q);
    return r > q / 2 ? r - q : r;
  }

  function nextPrimeAbove(n) {
    let p = Math.max(2, Math.floor(n) + 1);
    while (!isPrime(p)) p++;
    return p;
  }

  // Seeded PRNG (mulberry32) so runs and tests are reproducible.
  function makeRng(seed) {
    let a = (seed >>> 0) || 0x9e3779b9;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randInt(rng, q) {
    return Math.floor(rng() * q) % q;
  }

  // ---------------------------------------------------------------------------
  // Sparse multivariate polynomials: { nv, terms: Map<"e1,e2,...", coeff> }.
  // ---------------------------------------------------------------------------
  function keyOf(exps) { return exps.join(','); }
  function expsOf(key, nv) { return nv === 0 ? [] : key.split(',').map(Number); }

  function pZero(nv) { return { nv, terms: new Map() }; }
  function pConst(c, nv, q) {
    const p = pZero(nv);
    const v = md(c, q);
    if (v !== 0) p.terms.set(keyOf(new Array(nv).fill(0)), v);
    return p;
  }
  function pVar(i, nv) {
    const p = pZero(nv);
    const e = new Array(nv).fill(0);
    e[i] = 1;
    p.terms.set(keyOf(e), 1);
    return p;
  }
  function pAddScaled(a, b, s, q) {
    const out = pZero(a.nv);
    for (const [k, c] of a.terms) out.terms.set(k, c);
    for (const [k, c] of b.terms) {
      const v = md((out.terms.get(k) || 0) + s * c, q);
      if (v === 0) out.terms.delete(k); else out.terms.set(k, v);
    }
    return out;
  }
  function pAdd(a, b, q) { return pAddScaled(a, b, 1, q); }
  function pSub(a, b, q) { return pAddScaled(a, b, -1, q); }
  function pMul(a, b, q) {
    const out = pZero(a.nv);
    for (const [ka, ca] of a.terms) {
      const ea = expsOf(ka, a.nv);
      for (const [kb, cb] of b.terms) {
        const eb = expsOf(kb, b.nv);
        const k = keyOf(ea.map((x, i) => x + eb[i]));
        const v = md((out.terms.get(k) || 0) + md(ca * cb, q), q);
        if (v === 0) out.terms.delete(k); else out.terms.set(k, v);
      }
    }
    return out;
  }
  function pPow(a, n, q) {
    let r = pConst(1, a.nv, q);
    for (let i = 0; i < n; i++) r = pMul(r, a, q);
    return r;
  }
  function pReduce(a, q) {
    const out = pZero(a.nv);
    for (const [k, c] of a.terms) {
      const v = md(c, q);
      if (v !== 0) out.terms.set(k, v);
    }
    return out;
  }
  function powMod(b, e, q) {
    let r = 1, x = md(b, q);
    for (let i = 0; i < e; i++) r = md(r * x, q);
    return r;
  }
  function pEval(a, point, q) {
    let s = 0;
    for (const [k, c] of a.terms) {
      const e = expsOf(k, a.nv);
      let t = c;
      for (let i = 0; i < a.nv; i++) if (e[i]) t = md(t * powMod(point[i], e[i], q), q);
      s = md(s + t, q);
    }
    return s;
  }
  function pIsZero(a) { return a.terms.size === 0; }
  function pTotalDegree(a) {
    let d = -Infinity;
    for (const k of a.terms.keys()) d = Math.max(d, expsOf(k, a.nv).reduce((x, y) => x + y, 0));
    return d;
  }
  function pDegreeIn(a, i) {
    let d = -Infinity;
    for (const k of a.terms.keys()) d = Math.max(d, expsOf(k, a.nv)[i]);
    return d;
  }

  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sup(n) { return String(n).split('').map((ch) => SUP[ch]).join(''); }

  // Pretty-print. With q given, coefficients are shown as signed residues.
  function pToString(a, names, q) {
    if (pIsZero(a)) return '0';
    const entries = [...a.terms.entries()].map(([k, c]) => [expsOf(k, a.nv), q ? signedRep(c, q) : c]);
    entries.sort((x, y) => {
      const dx = x[0].reduce((s, t) => s + t, 0), dy = y[0].reduce((s, t) => s + t, 0);
      if (dx !== dy) return dy - dx;
      for (let i = 0; i < x[0].length; i++) if (x[0][i] !== y[0][i]) return y[0][i] - x[0][i];
      return 0;
    });
    let out = '';
    entries.forEach(([e, c], idx) => {
      if (c === 0) return;
      const mono = e.map((x, i) => (x === 0 ? '' : names[i] + (x > 1 ? sup(x) : ''))).join('');
      const abs = Math.abs(c);
      const body = mono === '' ? String(abs) : (abs === 1 ? mono : abs + mono);
      if (idx === 0) out += (c < 0 ? '−' : '') + body;
      else out += (c < 0 ? ' − ' : ' + ') + body;
    });
    return out || '0';
  }

  // ---------------------------------------------------------------------------
  // Univariate helpers (coefficient arrays, lowest degree first).
  // ---------------------------------------------------------------------------
  function uEval(coeffs, x, q) {
    let r = 0;
    for (let i = coeffs.length - 1; i >= 0; i--) r = md(r * x + coeffs[i], q);
    return r;
  }
  function uTrim(c) {
    const out = c.slice();
    while (out.length > 1 && out[out.length - 1] === 0) out.pop();
    return out;
  }
  function uDegree(c) {
    const t = uTrim(c);
    return t.length === 1 && t[0] === 0 ? -Infinity : t.length - 1;
  }
  function uMulLinear(c, a, q) { // c(z) * (z - a)
    const out = new Array(c.length + 1).fill(0);
    for (let i = 0; i < c.length; i++) {
      out[i + 1] = md(out[i + 1] + c[i], q);
      out[i] = md(out[i] - a * c[i], q);
    }
    return out;
  }
  // Lagrange interpolation through (xs[j], ys[j]); returns coefficients mod q.
  function interpolate(xs, ys, q) {
    const n = xs.length;
    let res = new Array(n).fill(0);
    for (let j = 0; j < n; j++) {
      let basis = [1];
      let denom = 1;
      for (let k = 0; k < n; k++) {
        if (k === j) continue;
        basis = uMulLinear(basis, xs[k], q);
        denom = md(denom * (xs[j] - xs[k]), q);
      }
      const f = md(ys[j] * inv(denom, q), q);
      for (let i = 0; i < basis.length; i++) res[i] = md(res[i] + f * basis[i], q);
    }
    return res.slice(0, Math.max(1, n));
  }
  function uToString(coeffs, q, v) {
    const name = v || 'z';
    const parts = [];
    for (let i = coeffs.length - 1; i >= 0; i--) {
      const c = md(coeffs[i], q);
      if (c === 0) continue;
      const mono = i === 0 ? '' : (i === 1 ? name : name + sup(i));
      parts.push((c === 1 && mono) ? mono : c + mono);
    }
    return parts.length ? parts.join(' + ') : '0';
  }
  function uToSignedString(coeffs, q, v) {
    const name = v || 'z';
    let out = '';
    for (let i = coeffs.length - 1; i >= 0; i--) {
      const c = signedRep(coeffs[i], q);
      if (c === 0) continue;
      const mono = i === 0 ? '' : (i === 1 ? name : name + sup(i));
      const abs = Math.abs(c);
      const body = (abs === 1 && mono) ? mono : abs + mono;
      out += out === '' ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body;
    }
    return out || '0';
  }

  // ---------------------------------------------------------------------------
  // CNF formulas.  Syntax: (x1 | !x2 | x3) & (x2 | x4).  NOT: ! ~ ¬ -   OR: | ∨   AND: & ∧
  // Variables are x1..x4; m = the largest index used (unused smaller indices are free).
  // ---------------------------------------------------------------------------
  function parseCNF(src) {
    const text = String(src || '').trim();
    if (!text) throw new Error('Type a CNF formula, for example (x1 | x2) & (!x1 | x2).');
    const clauseTexts = text.split(/&|∧/).map((s) => s.trim());
    const clauses = [];
    let m = 0;
    for (const ct of clauseTexts) {
      const inner = ct.replace(/^\(+/, '').replace(/\)+$/, '').trim();
      if (!inner) throw new Error('Empty clause near "' + ct + '".');
      if (/[()]/.test(inner)) throw new Error('Only CNF is supported: one level of parentheses per clause.');
      const lits = inner.split(/\||∨/).map((s) => s.trim());
      const clause = [];
      for (const lt of lits) {
        const mt = /^([!~¬-]*)\s*x\s*(\d+)$/i.exec(lt);
        if (!mt) throw new Error('Cannot read literal "' + lt + '". Use x1..x' + MAX_VARS + ', negated with !.');
        const idx = Number(mt[2]);
        if (idx < 1 || idx > MAX_VARS) throw new Error('Variables must be x1..x' + MAX_VARS + '.');
        const neg = mt[1].length % 2 === 1;
        clause.push({ v: idx - 1, neg });
        m = Math.max(m, idx);
      }
      clauses.push(clause);
    }
    return { m, clauses };
  }

  function cnfToString(cnf) {
    return cnf.clauses.map((c) => '(' + c.map((l) => (l.neg ? '¬' : '') + 'x' + (l.v + 1)).join(' ∨ ') + ')').join(' ∧ ');
  }

  function evalCNF(cnf, bits) {
    return cnf.clauses.every((c) => c.some((l) => (bits[l.v] ? 1 : 0) !== (l.neg ? 1 : 0)));
  }

  function allBitVectors(n) {
    const out = [];
    for (let b = 0; b < (1 << n); b++) {
      const v = [];
      for (let i = 0; i < n; i++) v.push((b >> (n - 1 - i)) & 1);
      out.push(v);
    }
    return out;
  }

  function countSat(cnf) {
    return allBitVectors(cnf.m).filter((bits) => evalCNF(cnf, bits)).length;
  }

  // Arithmetization: x -> x, ¬a -> 1 - a, a ∧ b -> ab, a ∨ b -> a + b - ab.
  function literalPoly(l, nv, q) {
    const x = pVar(l.v, nv);
    return l.neg ? pSub(pConst(1, nv, q), x, q) : x;
  }
  function clausePoly(clause, nv, q) {
    let acc = literalPoly(clause[0], nv, q);
    for (let j = 1; j < clause.length; j++) {
      const b = literalPoly(clause[j], nv, q);
      acc = pSub(pAdd(acc, b, q), pMul(acc, b, q), q);
    }
    return acc;
  }
  function arithmetize(cnf, q) {
    let p = pConst(1, cnf.m, q);
    for (const c of cnf.clauses) p = pMul(p, clausePoly(c, cnf.m, q), q);
    return p;
  }

  // The verifier's public degree bound for x_i: the number of occurrences of x_i.
  // (Each OR step and each AND step at most adds degrees.)
  function degreeBounds(cnf) {
    const d = new Array(cnf.m).fill(0);
    for (const c of cnf.clauses) for (const l of c) d[l.v]++;
    return d;
  }

  // #phi(a_1 ... a_i) = sum over Boolean a_{i+1..m} of p_phi(a_1 ... a_m), computed in F_q.
  function sharpPhi(p, prefix, m, q) {
    const rest = m - prefix.length;
    let s = 0;
    for (const bits of allBitVectors(rest)) s = md(s + pEval(p, prefix.concat(bits), q), q);
    return s;
  }

  // The honest prover's round-i polynomial s_i(z) = #phi(r_1 ... r_{i-1}, z), as coefficients.
  function honestRoundPoly(p, prefix, m, q, deg) {
    const xs = [], ys = [];
    for (let j = 0; j <= deg; j++) {
      xs.push(j);
      ys.push(sharpPhi(p, prefix.concat([j]), m, q));
    }
    return uTrim(interpolate(xs, ys, q));
  }

  function addCoeffs(a, b, q) {
    const n = Math.max(a.length, b.length);
    const out = [];
    for (let i = 0; i < n; i++) out.push(md((a[i] || 0) + (b[i] || 0), q));
    return uTrim(out);
  }
  function scaleCoeffs(a, s, q) { return a.map((c) => md(c * s, q)); }

  // A degree <= d polynomial h with h(0) + h(1) = 1 and d distinct roots in F_q.
  function maxRootsShape(d, q) {
    if (d === 0) return { h: [inv(2, q)], roots: [] };
    for (let s = 2; s < q + 2; s++) {
      const roots = [];
      for (let j = 0; j < d; j++) roots.push(md(s + j, q));
      if (new Set(roots).size < d) continue;
      let h = [1];
      for (const a of roots) h = uMulLinear(h, a, q);
      const sum = md(uEval(h, 0, q) + uEval(h, 1, q), q);
      if (sum === 0) continue;
      return { h: scaleCoeffs(h, inv(sum, q), q), roots: roots.slice().sort((x, y) => x - y) };
    }
    return null;
  }

  const STRATEGIES = {
    honest: { name: 'Honest prover', note: 'Always sends the true polynomial s_i(z).' },
    linear: { name: 'Crooked: linear patch', note: 'Sends s_i(z) + delta*z, which passes the sum check; survives only if r_i = 0.' },
    constant: { name: 'Crooked: constant patch', note: 'Sends s_i(z) + delta/2; the patch has no roots, so the lie can never be washed out.' },
    smart: { name: 'Crooked: max-roots patch', note: 'Sends s_i(z) + delta*h(z) with h of full degree d_i and d_i roots; survives with probability d_i/q per round, the best possible.' }
  };

  // The cheater's polynomial for one round, given the true s and the discrepancy delta.
  function cheatPoly(strategy, s, delta, d, q) {
    if (delta === 0 || strategy === 'honest') return { g: s.slice(), roots: [] };
    if (strategy === 'linear' && d >= 1) return { g: addCoeffs(s, [0, delta], q), roots: [0] };
    if (strategy === 'smart') {
      const shape = maxRootsShape(d, q);
      if (shape) return { g: addCoeffs(s, scaleCoeffs(shape.h, delta, q), q), roots: shape.roots };
    }
    // constant patch (also the fallback when d = 0): g(0)+g(1) moves by 2c = delta.
    return { g: addCoeffs(s, [md(delta * inv(2, q), q)], q), roots: [] };
  }

  function validateSetup(cnf, q, k) {
    if (!cnf || cnf.m < 1) throw new Error('The formula needs at least one variable.');
    if (!isPrime(q)) throw new Error('q = ' + q + ' is not prime; F_q must be a field.');
    if (q > MAX_Q) throw new Error('Keep q at most ' + MAX_Q + ' in this lab.');
    const need = Math.max(1 << cnf.m, Math.max.apply(null, degreeBounds(cnf)));
    if (q <= need) throw new Error('Need a prime q > max(2^m, d) = ' + need + ' (try q = ' + nextPrimeAbove(need) + ').');
    if (!Number.isInteger(k)) throw new Error('k must be an integer.');
  }

  // Run the #SAT sum-check protocol. opts: { strategy, rs (array of r_i), rng }.
  function runProtocol(cnf, q, k, opts) {
    const o = opts || {};
    validateSetup(cnf, q, k);
    const strategy = o.strategy || 'honest';
    const rng = o.rng || makeRng(o.seed || 1);
    const m = cnf.m;
    const p = arithmetize(cnf, q);
    const degs = degreeBounds(cnf);
    const trueCount = countSat(cnf);
    const out = {
      m, q, k, strategy, trueCount, degs,
      poly: p, rounds: [], prefix: [], accepted: false, rejectRound: null, reason: '',
      finalValue: null, finalClaim: null, bound: Math.min(1, degs.reduce((a, b) => a + b, 0) / q)
    };
    if (k < 0 || k > (1 << m)) {
      out.rejectRound = 0;
      out.reason = 'k = ' + k + ' is outside 0..2^m = ' + (1 << m) + ', so V rejects at once.';
      return out;
    }
    let claim = md(k, q);
    const prefix = [];
    for (let i = 1; i <= m; i++) {
      const d = degs[i - 1];
      const s = honestRoundPoly(p, prefix, m, q, d);
      const sSum = md(uEval(s, 0, q) + uEval(s, 1, q), q);
      const delta = md(claim - sSum, q);
      const { g, roots } = cheatPoly(strategy, s, delta, d, q);
      const gSum = md(uEval(g, 0, q) + uEval(g, 1, q), q);
      const degOk = uDegree(g) <= d;
      const sumOk = gSum === claim;
      const round = {
        i, claim, trueClaim: sSum, lying: delta !== 0, g, s, deg: d,
        g0: uEval(g, 0, q), g1: uEval(g, 1, q), gSum, sumOk, degOk, luckyRoots: roots,
        r: null, newClaim: null, trueNew: null, lucky: false
      };
      out.rounds.push(round);
      if (!degOk || !sumOk) {
        out.rejectRound = i;
        out.reason = !degOk
          ? 'Round ' + i + ': the polynomial has degree above ' + d + ', so V rejects.'
          : 'Round ' + i + ': g(0) + g(1) = ' + gSum + ' but the claim is ' + claim + ' (mod ' + q + '), so V rejects.';
        out.prefix = prefix.slice();
        return out;
      }
      const r = (o.rs && o.rs[i - 1] !== undefined) ? md(o.rs[i - 1], q) : randInt(rng, q);
      round.r = r;
      round.newClaim = uEval(g, r, q);
      round.trueNew = uEval(s, r, q);
      round.lucky = round.lying && round.newClaim === round.trueNew;
      claim = round.newClaim;
      prefix.push(r);
    }
    out.prefix = prefix.slice();
    out.finalClaim = claim;
    out.finalValue = pEval(p, prefix, q);
    if (out.finalValue === claim) {
      out.accepted = true;
      out.reason = 'Final check: p(' + prefix.join(', ') + ') = ' + out.finalValue + ' equals the last claim, so V accepts.';
    } else {
      out.rejectRound = m + 1;
      out.reason = 'Final check: p(' + prefix.join(', ') + ') = ' + out.finalValue + ' but the prover claimed ' + claim + ', so V rejects.';
    }
    return out;
  }

  // Exact acceptance probability for the built-in strategies (r_i uniform in F_q).
  function exactAcceptance(cnf, q, k, strategy) {
    validateSetup(cnf, q, k);
    const trueCount = countSat(cnf);
    if (k < 0 || k > (1 << cnf.m)) return 0;
    if (k === trueCount) return 1;
    if (strategy === 'honest') return 0;
    const degs = degreeBounds(cnf);
    let survive = 1; // probability that the lie is still alive (never washed out)
    for (const d of degs) {
      let roots = 0;
      if (strategy === 'linear' && d >= 1) roots = 1;
      else if (strategy === 'smart') roots = d;
      survive *= 1 - roots / q;
    }
    return 1 - survive;
  }

  function runTrials(cnf, q, k, strategy, n, seed) {
    const rng = makeRng(seed || 12345);
    let accepted = 0;
    let firstLuckyRound = 0;
    const rejectHistogram = {};
    for (let t = 0; t < n; t++) {
      const res = runProtocol(cnf, q, k, { strategy, rng });
      if (res.accepted) {
        accepted++;
        if (res.rounds.some((r) => r.lucky)) firstLuckyRound++;
      } else {
        rejectHistogram[res.rejectRound] = (rejectHistogram[res.rejectRound] || 0) + 1;
      }
    }
    const degs = degreeBounds(cnf);
    const sumD = degs.reduce((a, b) => a + b, 0);
    return {
      n, accepted, rate: accepted / n, luckyAccepts: firstLuckyRound, rejectHistogram,
      exact: exactAcceptance(cnf, q, k, strategy),
      bound: Math.min(1, sumD / q),
      mdBound: Math.min(1, cnf.m * Math.max.apply(null, degs) / q)
    };
  }

  // ---------------------------------------------------------------------------
  // Schwartz-Zippel playground: parse two polynomial expressions, compare them.
  // Grammar: expr = term (('+'|'-') term)*; term = factor (('*')? factor)*; factor = unary ('^' int)?
  // ---------------------------------------------------------------------------
  function tokenize(s) {
    const toks = [];
    const re = /\s*(?:(\d+)|([A-Za-z][A-Za-z0-9_]*)|(\S))/g;
    let mt;
    while ((mt = re.exec(s)) !== null) {
      if (mt[0].trim() === '' && mt.index >= s.length) break;
      if (mt[1] !== undefined) toks.push({ t: 'num', v: Number(mt[1]) });
      else if (mt[2] !== undefined) toks.push({ t: 'var', v: mt[2] });
      else if (mt[3] !== undefined) {
        const ch = mt[3] === '−' ? '-' : (mt[3] === '·' || mt[3] === '×' ? '*' : mt[3]);
        if (!'+-*^()'.includes(ch)) throw new Error('Unexpected character "' + mt[3] + '".');
        toks.push({ t: ch });
      }
    }
    return toks;
  }
  function parseExpr(src) {
    const toks = tokenize(String(src || ''));
    if (!toks.length) throw new Error('Empty polynomial.');
    let pos = 0;
    const peek = () => toks[pos];
    const eat = (t) => { if (!peek() || peek().t !== t) throw new Error('Expected "' + t + '".'); pos++; };
    function expr() {
      let node = term();
      while (peek() && (peek().t === '+' || peek().t === '-')) {
        const op = toks[pos++].t;
        node = { op, a: node, b: term() };
      }
      return node;
    }
    function term() {
      let node = unary();
      for (;;) {
        const nx = peek();
        if (nx && nx.t === '*') { pos++; node = { op: '*', a: node, b: unary() }; }
        else if (nx && (nx.t === 'num' || nx.t === 'var' || nx.t === '(')) node = { op: '*', a: node, b: power() };
        else break;
      }
      return node;
    }
    function power() {
      let node = primary();
      if (peek() && peek().t === '^') {
        pos++;
        const e = peek();
        if (!e || e.t !== 'num') throw new Error('Exponents must be whole numbers.');
        pos++;
        if (e.v > 30) throw new Error('Keep exponents at most 30.');
        node = { op: '^', a: node, n: e.v };
      }
      return node;
    }
    // A sign binds more loosely than '^', so -x^2 means -(x^2).
    function unary() {
      const nx = peek();
      if (nx && nx.t === '-') { pos++; return { op: 'neg', a: unary() }; }
      if (nx && nx.t === '+') { pos++; return unary(); }
      return power();
    }
    function primary() {
      const nx = peek();
      if (!nx) throw new Error('Unexpected end of polynomial.');
      if (nx.t === 'num') { pos++; return { op: 'num', v: nx.v }; }
      if (nx.t === 'var') { pos++; return { op: 'var', v: nx.v }; }
      if (nx.t === '(') { pos++; const e = expr(); eat(')'); return e; }
      throw new Error('Unexpected "' + nx.t + '".');
    }
    const tree = expr();
    if (pos !== toks.length) throw new Error('Could not read the whole polynomial.');
    return tree;
  }
  function collectVars(node, set) {
    if (!node) return set;
    if (node.op === 'var') set.add(node.v);
    collectVars(node.a, set);
    collectVars(node.b, set);
    return set;
  }
  function treeToPoly(node, vars, q) {
    const nv = vars.length;
    switch (node.op) {
      case 'num': return pConst(node.v, nv, q);
      case 'var': return pVar(vars.indexOf(node.v), nv);
      case 'neg': return pSub(pZero(nv), treeToPoly(node.a, vars, q), q);
      case '+': return pAdd(treeToPoly(node.a, vars, q), treeToPoly(node.b, vars, q), q);
      case '-': return pSub(treeToPoly(node.a, vars, q), treeToPoly(node.b, vars, q), q);
      case '*': return pMul(treeToPoly(node.a, vars, q), treeToPoly(node.b, vars, q), q);
      case '^': return pPow(treeToPoly(node.a, vars, q), node.n, q);
      default: throw new Error('Bad node');
    }
  }

  // Compare A and B over F_q: exact zero fraction of A - B (when small enough), bound D/q, trials.
  function szAnalyze(exprA, exprB, q, opts) {
    const o = opts || {};
    if (!isPrime(q)) throw new Error('q = ' + q + ' is not prime; use a field.');
    const ta = parseExpr(exprA), tb = parseExpr(exprB);
    const vars = [...collectVars(tb, collectVars(ta, new Set()))].sort();
    if (vars.length > 4) throw new Error('Use at most 4 variables.');
    const A = treeToPoly(ta, vars, q), B = treeToPoly(tb, vars, q);
    const D = pSub(A, B, q);
    const identical = pIsZero(D);
    const totalDeg = identical ? 0 : pTotalDegree(D);
    const nv = vars.length;
    let zeros = null, space = Math.pow(q, nv);
    if (space <= (o.maxExhaustive || 250000)) {
      zeros = 0;
      const pt = new Array(nv).fill(0);
      for (let idx = 0; idx < space; idx++) {
        let x = idx;
        for (let i = 0; i < nv; i++) { pt[i] = x % q; x = Math.floor(x / q); }
        if (pEval(D, pt, q) === 0) zeros++;
      }
    }
    const trials = o.trials || 0;
    const rng = makeRng(o.seed || 7);
    let falseEqual = 0;
    const samples = [];
    for (let t = 0; t < trials; t++) {
      const pt = vars.map(() => randInt(rng, q));
      const a = pEval(A, pt, q), b = pEval(B, pt, q);
      if (a === b) falseEqual++;
      if (samples.length < 8) samples.push({ point: pt, a, b });
    }
    return {
      vars, q, identical, totalDegree: totalDeg,
      diff: pToString(D, vars, q), A: pToString(A, vars, q), B: pToString(B, vars, q),
      zeros, space, exactFraction: zeros === null ? null : zeros / space,
      bound: identical ? 1 : Math.min(1, totalDeg / q),
      trials, equalCount: falseEqual, empirical: trials ? falseEqual / trials : null, samples
    };
  }

  // ---------------------------------------------------------------------------
  // Presets.
  // ---------------------------------------------------------------------------
  const PRESETS = {
    slide: { name: 'Two clauses: (x1 ∨ x2) ∧ (¬x1 ∨ x2)', formula: '(x1 | x2) & (!x1 | x2)', q: 13, k: 3, strategy: 'linear' },
    xor: { name: 'XOR: (x1 ∨ x2) ∧ (¬x1 ∨ ¬x2)', formula: '(x1 | x2) & (!x1 | !x2)', q: 7, k: 2, strategy: 'honest' },
    three: { name: '3 variables, 3 clauses', formula: '(x1 | x2 | x3) & (!x1 | x2) & (!x2 | !x3)', q: 17, k: 4, strategy: 'smart' },
    unsat: { name: 'Unsatisfiable: coNP claim k = 0', formula: '(x1 | x2) & (!x1) & (!x2)', q: 11, k: 0, strategy: 'honest' },
    four: { name: '4 variables (k = 7 is a lie)', formula: '(x1 | x2) & (x3 | !x4) & (!x1 | !x3) & (x2 | x4)', q: 29, k: 7, strategy: 'smart' }
  };

  const SZ_PRESETS = {
    square: { name: '(x + y)² vs x² + 2xy + y² (identical)', a: '(x + y)^2', b: 'x^2 + 2*x*y + y^2', q: 11 },
    product: { name: 'xy vs 0 (zero on two lines)', a: 'x*y', b: '0', q: 7 },
    roots: { name: '(x − 1)(x − 2) vs 0 (bound is tight)', a: '(x - 1)(x - 2)', b: '0', q: 11 },
    typo: { name: '(x + 1)³ vs x³ + 3x² + 3x (off by 1)', a: '(x + 1)^3', b: 'x^3 + 3x^2 + 3x', q: 13 },
    det: { name: '(a − b)(a + b) vs a² − b² + ab − ab', a: '(a - b)(a + b)', b: 'a^2 - b^2 + a*b - a*b', q: 5 }
  };

  return {
    md, isPrime, inv, signedRep, nextPrimeAbove, makeRng,
    pConst, pVar, pAdd, pSub, pMul, pEval, pToString, pTotalDegree, pDegreeIn, pIsZero, pReduce,
    uEval, uToString, uToSignedString, uDegree, interpolate,
    parseCNF, cnfToString, evalCNF, allBitVectors, countSat,
    literalPoly, clausePoly, arithmetize, degreeBounds, sharpPhi, honestRoundPoly,
    maxRootsShape, cheatPoly, runProtocol, exactAcceptance, runTrials, STRATEGIES,
    parseExpr, szAnalyze, PRESETS, SZ_PRESETS, MAX_VARS
  };
});
