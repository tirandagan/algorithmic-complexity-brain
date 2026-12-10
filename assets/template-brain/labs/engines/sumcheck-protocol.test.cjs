const assert = require('node:assert');
const E = require('./sumcheck-protocol.js');

const FORMULAS = {
  slide: '(x1 | x2) & (!x1 | x2)',
  xor: '(x1 | x2) & (!x1 | !x2)',
  three: '(x1 | x2 | x3) & (!x1 | x2) & (!x2 | !x3)',
  unsat: '(x1 | x2) & (!x1) & (!x2)',
  four: '(x1 | x2) & (x3 | !x4) & (!x1 | !x3) & (x2 | x4)',
  repeat: '(x1 | !x1 | x2) & (x2 | x2)'
};

const tests = [
  ['CNF parser reads literals, negations and the number of variables', () => {
    const c = E.parseCNF('(x1 | ¬x3) ∧ (~x2 | x1)');
    assert.strictEqual(c.m, 3);
    assert.deepStrictEqual(c.clauses[0], [{ v: 0, neg: false }, { v: 2, neg: true }]);
    assert.throws(() => E.parseCNF('(x1 | x5)'));
    assert.throws(() => E.parseCNF('(x1 & x2) | x3'));
  }],
  ['Arithmetization agrees with the truth table on every Boolean point', () => {
    for (const f of Object.values(FORMULAS)) {
      const c = E.parseCNF(f);
      for (const q of [null, 17, 101]) {
        const p = E.arithmetize(c, q);
        for (const bits of E.allBitVectors(c.m)) {
          assert.strictEqual(E.pEval(p, bits, q), E.evalCNF(c, bits) ? 1 : 0, f + ' at ' + bits.join(''));
        }
      }
    }
  }],
  ['p_phi for (x1 ∨ x2) ∧ (¬x1 ∨ x2) expands as computed by hand', () => {
    const c = E.parseCNF(FORMULAS.slide);
    const p = E.arithmetize(c, null);
    assert.strictEqual(E.pToString(p, ['x1', 'x2'], null), '−x1²x2² + 2x1²x2 + x1x2² − x1² − 2x1x2 + x1 + x2');
    assert.ok(E.pTotalDegree(p) <= 4, 'total degree at most |phi|');
    const d = E.degreeBounds(c);
    assert.deepStrictEqual(d, [2, 2]);
    assert.ok(E.pDegreeIn(p, 0) <= d[0] && E.pDegreeIn(p, 1) <= d[1]);
  }],
  ['#phi matches hand counts', () => {
    const want = { slide: 2, xor: 2, three: 3, unsat: 0, four: 4, repeat: 2 };
    for (const [k, f] of Object.entries(FORMULAS)) {
      const c = E.parseCNF(f);
      assert.strictEqual(E.countSat(c), want[k], k);
      assert.strictEqual(E.sharpPhi(E.arithmetize(c, 31), [], c.m, 31), want[k] % 31, k + ' via p_phi');
    }
  }],
  ['#phi(a1..ai) = #phi(a1..ai 0) + #phi(a1..ai 1) at random field points', () => {
    const rng = E.makeRng(2026);
    for (const f of Object.values(FORMULAS)) {
      const c = E.parseCNF(f);
      const q = 101;
      const p = E.arithmetize(c, q);
      for (let trial = 0; trial < 25; trial++) {
        const i = Math.floor(rng() * c.m);
        const prefix = [];
        for (let j = 0; j < i; j++) prefix.push(Math.floor(rng() * q));
        const lhs = E.sharpPhi(p, prefix, c.m, q);
        const rhs = E.md(E.sharpPhi(p, prefix.concat([0]), c.m, q) + E.sharpPhi(p, prefix.concat([1]), c.m, q), q);
        assert.strictEqual(lhs, rhs, f + ' prefix ' + prefix.join(','));
      }
      // and #phi(r1..rm) = p_phi(r1..rm)
      const r = [];
      for (let j = 0; j < c.m; j++) r.push(Math.floor(rng() * q));
      assert.strictEqual(E.sharpPhi(p, r, c.m, q), E.pEval(p, r, q));
    }
  }],
  ['Honest round polynomial interpolates #phi(r1..r_{i-1} z) correctly', () => {
    const c = E.parseCNF(FORMULAS.slide);
    const q = 13;
    const p = E.arithmetize(c, q);
    const s1 = E.honestRoundPoly(p, [], 2, q, 2);
    assert.strictEqual(E.uToSignedString(s1, q), '−z² + z + 1');
    const s2 = E.honestRoundPoly(p, [5], 2, q, 2);
    assert.strictEqual(E.uToString(s2, q), '6z² + 2z + 6');
    for (let z = 0; z < q; z++) assert.strictEqual(E.uEval(s2, z, q), E.pEval(p, [5, z], q));
  }],
  ['Honest prover with the true k is accepted for every choice of random r (exhaustive when small)', () => {
    for (const [name, f] of Object.entries(FORMULAS)) {
      const c = E.parseCNF(f);
      const q = E.nextPrimeAbove(Math.max(1 << c.m, 4));
      const k = E.countSat(c);
      const total = Math.pow(q, c.m);
      const exhaustive = total <= 6000;
      const rng = E.makeRng(404);
      for (let idx = 0; idx < (exhaustive ? total : 1500); idx++) {
        const rs = [];
        let x = idx;
        for (let i = 0; i < c.m; i++) {
          if (exhaustive) { rs.push(x % q); x = Math.floor(x / q); } else rs.push(Math.floor(rng() * q));
        }
        const res = E.runProtocol(c, q, k, { strategy: 'honest', rs });
        assert.ok(res.accepted, name + ' rejected honest prover at r = ' + rs.join(','));
      }
    }
  }],
  ['Animation run: crooked k = 3, q = 13, r = (5, 3) is caught at the final check', () => {
    const c = E.parseCNF(FORMULAS.slide);
    const res = E.runProtocol(c, 13, 3, { strategy: 'linear', rs: [5, 3] });
    assert.strictEqual(res.rounds[0].gSum, 3);
    assert.strictEqual(E.uToSignedString(res.rounds[0].g, 13), '−z² + 2z + 1');
    assert.strictEqual(res.rounds[0].newClaim, 12);
    assert.strictEqual(res.rounds[0].trueNew, 7);
    assert.strictEqual(E.uToString(res.rounds[1].g, 13), '6z² + 7z + 6');
    assert.strictEqual(res.rounds[1].gSum, 12);
    assert.strictEqual(res.rounds[1].newClaim, 3);
    assert.strictEqual(res.finalValue, 1);
    assert.strictEqual(res.accepted, false);
    assert.strictEqual(res.rejectRound, 3);
  }],
  ['Exhaustive acceptance of crooked provers matches the exact formula and the bound', () => {
    const c = E.parseCNF(FORMULAS.slide);
    const q = 13;
    for (const [strategy, want] of [['linear', 25], ['smart', 48], ['constant', 0], ['honest', 0]]) {
      let acc = 0;
      for (let a = 0; a < q; a++) for (let b = 0; b < q; b++) {
        if (E.runProtocol(c, q, 3, { strategy, rs: [a, b] }).accepted) acc++;
      }
      assert.strictEqual(acc, want, strategy);
      assert.ok(Math.abs(E.exactAcceptance(c, q, 3, strategy) - want / 169) < 1e-12, strategy + ' exact');
      assert.ok(want / 169 <= 4 / 13 + 1e-12, strategy + ' within m*d/q');
    }
  }],
  ['A wrong claim is rejected immediately when the prover tells the truth; k out of range is rejected', () => {
    const c = E.parseCNF(FORMULAS.three);
    const res = E.runProtocol(c, 17, 5, { strategy: 'honest', rs: [1, 2, 3] });
    assert.strictEqual(res.accepted, false);
    assert.strictEqual(res.rejectRound, 1);
    const big = E.runProtocol(c, 17, 9, { strategy: 'smart', rs: [1, 2, 3] });
    assert.strictEqual(big.rejectRound, 0);
  }],
  ['Cheating polynomials always pass the sum check and respect the degree bound', () => {
    const rng = E.makeRng(99);
    for (const f of [FORMULAS.three, FORMULAS.four, FORMULAS.repeat]) {
      const c = E.parseCNF(f);
      const q = 29;
      const k = (E.countSat(c) + 1) % ((1 << c.m) + 1);
      for (const strategy of ['linear', 'constant', 'smart']) {
        for (let t = 0; t < 40; t++) {
          const res = E.runProtocol(c, q, k, { strategy, rng });
          for (const r of res.rounds) { assert.ok(r.sumOk && r.degOk, f + ' ' + strategy); }
          assert.notStrictEqual(res.rejectRound, 1);
        }
      }
    }
  }],
  ['Empirical catch rate of the smart cheater respects the bound 1 - (sum of d_i)/q', () => {
    const c = E.parseCNF(FORMULAS.four);
    const stats = E.runTrials(c, 29, 7, 'smart', 3000, 5);
    assert.ok(stats.exact <= stats.bound + 1e-12);
    assert.ok(Math.abs(stats.rate - stats.exact) < 0.04, 'rate ' + stats.rate + ' vs exact ' + stats.exact);
    assert.ok(1 - stats.rate >= 1 - stats.bound - 0.04);
  }],
  ['Setup validation: q must be prime and exceed 2^m and every degree bound', () => {
    const c = E.parseCNF(FORMULAS.three);
    assert.throws(() => E.runProtocol(c, 15, 2, {}));
    assert.throws(() => E.runProtocol(c, 7, 2, {}));
    assert.doesNotThrow(() => E.runProtocol(c, 11, 2, {}));
  }],
  ['Schwartz-Zippel playground: identities, zero counts and the D/q bound', () => {
    const same = E.szAnalyze('(x + y)^2', 'x^2 + 2*x*y + y^2', 11, { trials: 50 });
    assert.strictEqual(same.identical, true);
    assert.strictEqual(same.equalCount, 50);
    const xy = E.szAnalyze('x*y', '0', 7, {});
    assert.strictEqual(xy.zeros, 13);
    assert.ok(xy.exactFraction <= xy.bound);
    const tight = E.szAnalyze('(x - 1)(x - 2)', '0', 11, {});
    assert.strictEqual(tight.zeros, 2);
    assert.strictEqual(tight.exactFraction, tight.bound);
    const typo = E.szAnalyze('(x + 1)^3', 'x^3 + 3x^2 + 3x', 13, {});
    assert.strictEqual(typo.diff, '1');
    assert.strictEqual(typo.zeros, 0);
    const cancel = E.szAnalyze('(a - b)(a + b)', 'a^2 - b^2 + a*b - a*b', 5, {});
    assert.strictEqual(cancel.identical, true);
    assert.strictEqual(E.szAnalyze('-x^2 + 1', '1 - x^2', 7, {}).identical, true, 'unary minus binds looser than ^');
    assert.throws(() => E.szAnalyze('x', 'y', 9, {}));
  }]
];

let passed = 0;
for (const [name, fn] of tests) {
  try {
    fn();
    passed++;
  } catch (err) {
    console.error('FAIL:', name, '-', err.message);
  }
}
console.log('PASS ' + passed + '/' + tests.length);
process.exit(passed === tests.length ? 0 : 1);
