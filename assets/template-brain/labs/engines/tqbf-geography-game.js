(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_tqbfGeographyGame = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* =========================================================
     1. QBF PARSER
     Syntax:  <prefix> : <matrix>     or   <prefix> [ <matrix> ]
     Prefix:  sequence of  (E|A|exists|forall|∃|∀) <var>
     Matrix:  variables, ! ~ ¬ (not), & ∧ ^ (and), | ∨ (or),
              -> (implies), <-> (iff), parentheses ( ) [ ]
     Example: A x E y : (x | y) & (!x | !y)
     ========================================================= */

  function tokenize(src) {
    const toks = [];
    let i = 0;
    while (i < src.length) {
      const ch = src[i];
      if (/\s/.test(ch) || ch === ',') { i++; continue; }
      if (src.startsWith('<->', i)) { toks.push({ t: 'iff' }); i += 3; continue; }
      if (src.startsWith('->', i)) { toks.push({ t: 'imp' }); i += 2; continue; }
      if (ch === '∃') { toks.push({ t: 'q', q: 'E' }); i++; continue; }
      if (ch === '∀') { toks.push({ t: 'q', q: 'A' }); i++; continue; }
      if ('!~¬'.includes(ch)) { toks.push({ t: 'not' }); i++; continue; }
      if ('&∧^'.includes(ch)) { toks.push({ t: 'and' }); i++; continue; }
      if ('|∨'.includes(ch)) { toks.push({ t: 'or' }); i++; continue; }
      if (ch === '(' || ch === '[') { toks.push({ t: 'lp' }); i++; continue; }
      if (ch === ')' || ch === ']') { toks.push({ t: 'rp' }); i++; continue; }
      if (ch === ':' || ch === '.') { toks.push({ t: 'colon' }); i++; continue; }
      const m = /^[A-Za-z_][A-Za-z0-9_']*/.exec(src.slice(i));
      if (m) { toks.push({ t: 'id', v: m[0] }); i += m[0].length; continue; }
      throw new Error('Unexpected character "' + ch + '" at position ' + i);
    }
    return toks;
  }

  function parseQBF(src) {
    const toks = tokenize(String(src || ''));
    let p = 0;
    const prefix = [];
    const QWORDS = { E: 'E', exists: 'E', A: 'A', forall: 'A' };

    // Quantifier prefix
    while (p < toks.length) {
      const tk = toks[p];
      if (tk.t === 'q' && toks[p + 1] && toks[p + 1].t === 'id') {
        prefix.push({ q: tk.q, v: toks[p + 1].v }); p += 2; continue;
      }
      if (tk.t === 'id' && QWORDS[tk.v] && toks[p + 1] && toks[p + 1].t === 'id') {
        prefix.push({ q: QWORDS[tk.v], v: toks[p + 1].v }); p += 2; continue;
      }
      break;
    }
    if (prefix.length === 0) throw new Error('Formula needs a quantifier prefix, e.g. "A x E y : ..."');
    const seen = new Set();
    for (const { v } of prefix) {
      if (seen.has(v)) throw new Error('Variable "' + v + '" is quantified twice');
      seen.add(v);
    }
    if (toks[p] && toks[p].t === 'colon') p++;

    function peek() { return toks[p]; }
    function eat(t) {
      if (!toks[p] || toks[p].t !== t) throw new Error('Expected ' + t + ' near token ' + p);
      return toks[p++];
    }
    function parseIff() {
      let a = parseImp();
      while (peek() && peek().t === 'iff') { p++; a = { type: 'iff', a, b: parseImp() }; }
      return a;
    }
    function parseImp() {
      const a = parseOr();
      if (peek() && peek().t === 'imp') { p++; return { type: 'imp', a, b: parseImp() }; }
      return a;
    }
    function parseOr() {
      let a = parseAnd();
      while (peek() && peek().t === 'or') { p++; a = { type: 'or', a, b: parseAnd() }; }
      return a;
    }
    function parseAnd() {
      let a = parseUnary();
      while (peek() && peek().t === 'and') { p++; a = { type: 'and', a, b: parseUnary() }; }
      return a;
    }
    function parseUnary() {
      if (peek() && peek().t === 'not') { p++; return { type: 'not', a: parseUnary() }; }
      if (peek() && peek().t === 'lp') { p++; const e = parseIff(); eat('rp'); return e; }
      if (peek() && peek().t === 'id') { return { type: 'var', name: toks[p++].v }; }
      throw new Error('Unexpected end or token in matrix at token ' + p);
    }

    if (p >= toks.length) throw new Error('Missing matrix after quantifier prefix');
    const matrix = parseIff();
    if (p !== toks.length) throw new Error('Extra tokens after matrix at token ' + p);

    const vars = new Set();
    (function collect(n) {
      if (n.type === 'var') vars.add(n.name);
      else { if (n.a) collect(n.a); if (n.b) collect(n.b); }
    })(matrix);
    for (const v of vars) {
      if (!seen.has(v)) throw new Error('Free variable "' + v + '" is not quantified');
    }
    return { prefix, matrix };
  }

  function evalMatrix(n, env) {
    switch (n.type) {
      case 'var': return !!env[n.name];
      case 'not': return !evalMatrix(n.a, env);
      case 'and': return evalMatrix(n.a, env) && evalMatrix(n.b, env);
      case 'or': return evalMatrix(n.a, env) || evalMatrix(n.b, env);
      case 'imp': return !evalMatrix(n.a, env) || evalMatrix(n.b, env);
      case 'iff': return evalMatrix(n.a, env) === evalMatrix(n.b, env);
      default: throw new Error('Unknown node ' + n.type);
    }
  }

  function matrixToString(n) {
    switch (n.type) {
      case 'var': return n.name;
      case 'not': return '¬' + matrixToString(n.a);
      case 'and': return '(' + matrixToString(n.a) + ' ∧ ' + matrixToString(n.b) + ')';
      case 'or': return '(' + matrixToString(n.a) + ' ∨ ' + matrixToString(n.b) + ')';
      case 'imp': return '(' + matrixToString(n.a) + ' → ' + matrixToString(n.b) + ')';
      case 'iff': return '(' + matrixToString(n.a) + ' ↔ ' + matrixToString(n.b) + ')';
      default: return '?';
    }
  }

  /* Recursive TQBF evaluator: the linear-space algorithm of L19 Slide 6 */
  function evaluateQBF(qbf) {
    const env = {};
    function rec(i) {
      if (i === qbf.prefix.length) return evalMatrix(qbf.matrix, env);
      const { q, v } = qbf.prefix[i];
      env[v] = false; const f = rec(i + 1);
      env[v] = true; const t = rec(i + 1);
      delete env[v];
      return q === 'E' ? (f || t) : (f && t);
    }
    return rec(0);
  }

  /* =========================================================
     2. AND/OR GAME TREE with winning strategy
     ========================================================= */
  function buildGameTree(qbf, maxVars) {
    const limit = maxVars || 6;
    if (qbf.prefix.length > limit) throw new Error('Game tree view supports at most ' + limit + ' variables');
    const nodes = [];
    const postOrder = [];
    const env = {};

    function rec(i, parent, branch, path) {
      const id = nodes.length;
      const node = { id, parent, branch, depth: i, path, children: [], value: null, best: null, leaf: false };
      nodes.push(node);
      if (i === qbf.prefix.length) {
        node.leaf = true;
        node.value = evalMatrix(qbf.matrix, env);
        postOrder.push(id);
        return node.value;
      }
      const { q, v } = qbf.prefix[i];
      node.quant = q; node.var = v;
      env[v] = false;
      const fId = nodes.length; const fv = rec(i + 1, id, 0, path.concat([v + '=0']));
      env[v] = true;
      const tId = nodes.length; const tv = rec(i + 1, id, 1, path.concat([v + '=1']));
      delete env[v];
      node.children = [fId, tId];
      if (q === 'E') {
        node.value = fv || tv;
        node.best = node.value ? (fv ? fId : tId) : null;
      } else {
        node.value = fv && tv;
        node.best = node.value ? null : (!fv ? fId : tId);
      }
      postOrder.push(id);
      return node.value;
    }
    const value = rec(0, null, null, []);

    // Strategy subtree of the winning player
    const winner = value ? 'E' : 'A';
    const inStrategy = new Set();
    (function mark(id) {
      inStrategy.add(id);
      const n = nodes[id];
      if (n.leaf) return;
      if (n.quant === winner) mark(n.best);
      else { mark(n.children[0]); mark(n.children[1]); }
    })(0);

    return { nodes, rootId: 0, value, winner, postOrder, inStrategy: Array.from(inStrategy) };
  }

  /* =========================================================
     3. GENERALIZED GEOGRAPHY solver (optimal play)
     Player to move at vertex `cur` must move along an edge to an
     unvisited vertex; a player with no legal move loses.
     ========================================================= */
  function makeIndex(graph) {
    const idx = new Map(graph.nodes.map((n, i) => [n, i]));
    const out = graph.nodes.map(() => []);
    for (const [u, v] of graph.edges) {
      if (idx.has(u) && idx.has(v)) out[idx.get(u)].push(idx.get(v));
    }
    return { idx, out };
  }

  function createSolver(graph) {
    const { idx, out } = makeIndex(graph);
    const memo = new Map();
    function wins(cur, mask) {
      const key = cur + '|' + mask.toString(36);
      if (memo.has(key)) return memo.get(key);
      let res = false;
      for (const nxt of out[cur]) {
        const bit = 1n << BigInt(nxt);
        if (mask & bit) continue;
        if (!wins(nxt, mask | bit)) { res = true; break; }
      }
      memo.set(key, res);
      return res;
    }
    function toMask(visited) {
      let m = 0n;
      for (const v of visited) m |= 1n << BigInt(idx.get(v));
      return m;
    }
    return {
      legalMoves(cur, visited) {
        const vs = new Set(visited);
        return out[idx.get(cur)].map((i) => graph.nodes[i]).filter((v) => !vs.has(v));
      },
      moverWins(cur, visited) { return wins(idx.get(cur), toMask(visited)); },
      classifyMoves(cur, visited) {
        const mask = toMask(visited);
        return out[idx.get(cur)]
          .filter((i) => !(mask & (1n << BigInt(i))))
          .map((i) => ({ move: graph.nodes[i], winning: !wins(i, mask | (1n << BigInt(i))) }));
      }
    };
  }

  function ggPlayer1Wins(graph, start) {
    return createSolver(graph).moverWins(start, [start]);
  }

  function ggBestMove(graph, cur, visited) {
    const cls = createSolver(graph).classifyMoves(cur, visited);
    if (cls.length === 0) return null;
    const w = cls.find((c) => c.winning);
    return w ? { move: w.move, winning: true } : { move: cls[0].move, winning: false };
  }

  /* Play a whole game with both players optimal; returns move list and winner */
  function ggPlayOptimal(graph, start) {
    const solver = createSolver(graph);
    const visited = [start];
    let cur = start;
    let mover = 1;
    const moves = [];
    for (;;) {
      const cls = solver.classifyMoves(cur, visited);
      if (cls.length === 0) break;
      const pick = cls.find((c) => c.winning) || cls[0];
      moves.push({ player: mover, from: cur, to: pick.move });
      visited.push(pick.move);
      cur = pick.move;
      mover = mover === 1 ? 2 : 1;
    }
    return { moves, loser: mover, winner: mover === 1 ? 2 : 1 };
  }

  /* =========================================================
     4. TQBF  <=p  GG  (Sipser Theorem 8.14 construction)
     ========================================================= */
  function extractCNF(matrix) {
    const clauses = [];
    function lit(n) {
      if (n.type === 'var') return { v: n.name, neg: false };
      if (n.type === 'not' && n.a.type === 'var') return { v: n.a.name, neg: true };
      return null;
    }
    function clause(n, acc) {
      if (n.type === 'or') return clause(n.a, acc) && clause(n.b, acc);
      const l = lit(n);
      if (!l) return false;
      acc.push(l);
      return true;
    }
    function conj(n) {
      if (n.type === 'and') return conj(n.a) && conj(n.b);
      const acc = [];
      if (!clause(n, acc)) return false;
      clauses.push(acc);
      return true;
    }
    return conj(matrix) ? clauses : null;
  }

  function padPrefix(prefix) {
    const used = new Set(prefix.map((p) => p.v));
    let k = 0;
    function fresh() {
      let name;
      do { k++; name = 'd' + k; } while (used.has(name));
      used.add(name);
      return name;
    }
    const out = [];
    for (const item of prefix) {
      const need = out.length === 0 ? 'E' : (out[out.length - 1].q === 'E' ? 'A' : 'E');
      if (item.q !== need) out.push({ q: need, v: fresh(), dummy: true });
      out.push({ q: item.q, v: item.v, dummy: false });
    }
    if (out[out.length - 1].q !== 'E') out.push({ q: 'E', v: fresh(), dummy: true });
    return out;
  }

  function qbfToGG(qbf) {
    const clauses = extractCNF(qbf.matrix);
    if (!clauses) throw new Error('The reduction needs the matrix in CNF: (l | l | ...) & (...) with literals x or !x');
    const prefix = padPrefix(qbf.prefix);
    const nodes = [];
    const edges = [];
    const labels = {};
    const positions = {};
    const kinds = {};
    const add = (id, label, x, y, kind) => { nodes.push(id); labels[id] = label; positions[id] = { x, y }; kinds[id] = kind; };
    const varIndex = {};

    const rowH = 92;
    prefix.forEach((pv, i) => {
      varIndex[pv.v] = i;
      const y0 = 34 + i * rowH;
      add('t' + i, (pv.q === 'E' ? '∃' : '∀') + pv.v, 120, y0, pv.q === 'E' ? 'topE' : 'topA');
      add('L' + i, 'T', 70, y0 + 30, 'true');
      add('R' + i, 'F', 170, y0 + 30, 'false');
      add('b' + i, '', 120, y0 + 60, 'bottom');
      edges.push(['t' + i, 'L' + i], ['t' + i, 'R' + i], ['L' + i, 'b' + i], ['R' + i, 'b' + i]);
      if (i > 0) edges.push(['b' + (i - 1), 't' + i]);
    });
    const m = prefix.length;
    const litCount = clauses.reduce((s, c) => s + c.length, 0);
    const width = Math.max(560, 300 + litCount * 58);
    const cx = 300 + (litCount * 58) / 2;
    add('c', 'c', cx, 40, 'hub');
    edges.push(['b' + (m - 1), 'c']);
    let litX = 300;
    clauses.forEach((cl, j) => {
      const clauseX = litX + ((cl.length - 1) * 58) / 2;
      add('C' + j, 'C' + (j + 1), clauseX, 130, 'clause');
      edges.push(['c', 'C' + j]);
      cl.forEach((l, k) => {
        const id = 'l' + j + '_' + k;
        add(id, (l.neg ? '¬' : '') + l.v, litX, 220, 'literal');
        edges.push(['C' + j, id]);
        const vi = varIndex[l.v];
        edges.push([id, (l.neg ? 'R' : 'L') + vi]);
        litX += 58;
      });
    });
    const height = Math.max(300, 34 + m * rowH + 20);
    return {
      graph: { nodes, edges },
      start: 't0',
      labels, positions, kinds,
      prefix, clauses,
      width, height
    };
  }

  /* =========================================================
     5. DAG shortcut: on an acyclic graph the "no repeats" rule is
        vacuous, so win/lose labels follow reverse topological order.
     ========================================================= */
  function topoOrder(graph) {
    const { out } = makeIndex(graph);
    const indeg = graph.nodes.map(() => 0);
    out.forEach((succ) => succ.forEach((j) => { indeg[j]++; }));
    const queue = [];
    indeg.forEach((d, i) => { if (d === 0) queue.push(i); });
    const order = [];
    while (queue.length) {
      const i = queue.shift();
      order.push(i);
      for (const j of out[i]) { if (--indeg[j] === 0) queue.push(j); }
    }
    return order.length === graph.nodes.length ? order.map((i) => graph.nodes[i]) : null;
  }

  function isDAG(graph) { return topoOrder(graph) !== null; }

  /* win[v] = true iff the player who must move from v wins (DAGs only) */
  function dagWinTable(graph) {
    const order = topoOrder(graph);
    if (!order) throw new Error('Graph has a directed cycle; the DAG shortcut does not apply');
    const succ = {};
    graph.nodes.forEach((v) => { succ[v] = []; });
    graph.edges.forEach(([u, v]) => { if (succ[u]) succ[u].push(v); });
    const win = {};
    for (let i = order.length - 1; i >= 0; i--) {
      const v = order[i];
      win[v] = succ[v].some((u) => !win[u]);
    }
    return win;
  }

  /* =========================================================
     6. Reading a compiled GG play back as a formula game
     ========================================================= */
  function assignmentFromVisited(red, visited) {
    const vs = new Set(visited);
    const asg = {};
    red.prefix.forEach((pv, i) => {
      if (vs.has('L' + i)) asg[pv.v] = true;
      else if (vs.has('R' + i)) asg[pv.v] = false;
    });
    return asg;
  }

  function literalTarget(red, litId) {
    const e = red.graph.edges.find(([u]) => u === litId);
    return e ? e[1] : null;
  }

  /* A literal node is "true" when its back-edge target was already visited */
  function literalIsTrue(red, litId, visited) {
    return new Set(visited).has(literalTarget(red, litId));
  }

  function describeMove(red, from, to, visited) {
    const kind = red.kinds[to];
    const idx = (id) => Number(id.slice(1));
    if (kind === 'true' || kind === 'false') {
      const i = idx(to);
      const pv = red.prefix[i];
      const forced = red.kinds[from] !== 'topE' && red.kinds[from] !== 'topA';
      if (forced) return 'jumps back into diamond ' + pv.v + '; its only exit b leads to an already visited vertex';
      return 'sets ' + pv.v + ' = ' + (kind === 'true' ? 'TRUE' : 'FALSE') +
        (pv.dummy ? ' (dummy variable, value irrelevant)' : '') +
        ' as the ' + (pv.q === 'E' ? '∃' : '∀') + '-player';
    }
    if (kind === 'bottom') return 'forced move to the bottom of the diamond';
    if (kind === 'topE' || kind === 'topA') return 'forced move to the next diamond';
    if (kind === 'hub') return 'enters the endgame hub c';
    if (kind === 'clause') return 'claims clause ' + red.labels[to] + ' is unsatisfied';
    if (kind === 'literal') {
      const truth = literalIsTrue(red, to, visited) ? 'TRUE' : 'FALSE';
      return 'claims literal ' + red.labels[to] + ' satisfies the clause (it is ' + truth + ' under the chosen assignment)';
    }
    return 'moves to ' + to;
  }

  /* =========================================================
     PRESETS
     ========================================================= */
  const QBF_PRESETS = {
    phi1: { name: 'φ1 = ∀x ∃y [(x∨y)∧(¬x∨¬y)]  (TRUE)', text: 'A x E y : (x | y) & (!x | !y)' },
    phi2: { name: 'φ2 = ∃y ∀x [(x∨y)∧(¬x∨¬y)]  (FALSE)', text: 'E y A x : (x | y) & (!x | !y)' },
    three: { name: '∃x1 ∀x2 ∃x3 [(x1∨¬x2)∧(¬x1∨x3)]', text: 'E x1 A x2 E x3 : (x1 | !x2) & (!x1 | x3)' },
    pad: { name: '∀x ∀y ∃z (needs padding for GG)', text: 'A x A y E z : (x | y | z) & (!x | !y | !z)' },
    falsy: { name: '∀x ∃y [x ∧ y]  (FALSE)', text: 'A x E y : x & y' }
  };

  function geographyFromNames(names) {
    const edges = [];
    for (const a of names) {
      const last = a.replace(/[^A-Za-z]/g, '').slice(-1).toLowerCase();
      for (const b of names) {
        if (a !== b && b[0].toLowerCase() === last) edges.push([a, b]);
      }
    }
    return edges;
  }

  const US_NAMES = ['Boston', 'New York', 'Nebraska', 'Kansas', 'San Francisco', 'Arkansas', 'Alaska', 'Kalamazoo', 'Oklahoma', 'Oregon'];

  /* Edges read off the L19 Slide 3 figure (the red edge 3→6 is kept separate) */
  const SLIDE3_BASE_EDGES = [
    ['1', '2'], ['1', '3'], ['2', '3'], ['2', '4'], ['2', '5'], ['3', '5'],
    ['4', '5'], ['4', '7'], ['5', '6'], ['5', '7'], ['5', '8'],
    ['7', '8'], ['7', '9'], ['8', '6'], ['8', '9']
  ];
  const SLIDE3_POS = {
    '1': { x: 50, y: 160 }, '2': { x: 170, y: 100 }, '3': { x: 170, y: 220 },
    '4': { x: 290, y: 40 }, '5': { x: 290, y: 160 }, '6': { x: 290, y: 280 },
    '7': { x: 410, y: 100 }, '8': { x: 410, y: 220 }, '9': { x: 530, y: 160 }
  };

  const GG_PRESETS = {
    slide3: {
      name: 'L19 slide 3 graph (no red edge)',
      graph: { nodes: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], edges: SLIDE3_BASE_EDGES.slice() },
      start: '1', positions: SLIDE3_POS
    },
    slide3red: {
      name: 'Slide 3 graph + red edge 3→6',
      graph: { nodes: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], edges: SLIDE3_BASE_EDGES.concat([['3', '6']]) },
      start: '1', positions: SLIDE3_POS
    },
    us: {
      name: 'US geography (slide 2 places)',
      graph: { nodes: US_NAMES.slice(), edges: geographyFromNames(US_NAMES) },
      start: 'Boston',
      positions: {
        'Boston': { x: 60, y: 150 }, 'New York': { x: 175, y: 60 }, 'Nebraska': { x: 175, y: 240 },
        'Kansas': { x: 300, y: 30 }, 'Kalamazoo': { x: 300, y: 110 }, 'Arkansas': { x: 300, y: 200 },
        'Alaska': { x: 300, y: 285 }, 'San Francisco': { x: 430, y: 60 }, 'Oklahoma': { x: 470, y: 180 },
        'Oregon': { x: 430, y: 285 }
      }
    }
  };

  return {
    tokenize,
    parseQBF,
    evalMatrix,
    matrixToString,
    evaluateQBF,
    buildGameTree,
    createSolver,
    ggPlayer1Wins,
    ggBestMove,
    ggPlayOptimal,
    extractCNF,
    padPrefix,
    qbfToGG,
    topoOrder,
    isDAG,
    dagWinTable,
    assignmentFromVisited,
    literalTarget,
    literalIsTrue,
    describeMove,
    geographyFromNames,
    QBF_PRESETS,
    GG_PRESETS
  };
});
