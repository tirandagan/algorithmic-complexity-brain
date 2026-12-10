const assert = require('node:assert');
const eng = require('./tqbf-geography-game.js');

const P = (k) => eng.parseQBF(eng.QBF_PRESETS[k].text);

/* Deterministic PRNG so the random property test is reproducible */
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomCnfQBF(rand) {
  const nVars = 1 + Math.floor(rand() * 4);
  const names = Array.from({ length: nVars }, (_, i) => 'x' + (i + 1));
  const prefix = names.map((v) => (rand() < 0.5 ? 'E ' : 'A ') + v).join(' ');
  const nClauses = 1 + Math.floor(rand() * 3);
  const clauses = [];
  for (let c = 0; c < nClauses; c++) {
    const width = 1 + Math.floor(rand() * 3);
    const lits = [];
    for (let k = 0; k < width; k++) {
      const v = names[Math.floor(rand() * nVars)];
      lits.push((rand() < 0.5 ? '!' : '') + v);
    }
    clauses.push('(' + lits.join(' | ') + ')');
  }
  return prefix + ' : ' + clauses.join(' & ');
}

const tests = [
  /* ---------- Formula side (L19 slides 5 and 6) ---------- */
  ['Parser + evaluator: φ1 = ∀x∃y[(x∨y)∧(¬x∨¬y)] is TRUE (L19 slide 5)', () => {
    assert.strictEqual(eng.evaluateQBF(P('phi1')), true);
  }],
  ['Parser + evaluator: φ2 = ∃y∀x[(x∨y)∧(¬x∨¬y)] is FALSE (L19 slide 5)', () => {
    assert.strictEqual(eng.evaluateQBF(P('phi2')), false);
  }],
  ['Unicode syntax parses identically', () => {
    const q = eng.parseQBF('∀x ∃y [(x ∨ y) ∧ (¬x ∨ ¬y)]');
    assert.strictEqual(q.prefix.length, 2);
    assert.strictEqual(eng.evaluateQBF(q), true);
  }],
  ['Parser rejects free variables and duplicate quantifiers', () => {
    assert.throws(() => eng.parseQBF('E x : x & y'), /Free variable/);
    assert.throws(() => eng.parseQBF('E x A x : x'), /twice/);
    assert.throws(() => eng.parseQBF('x & y'), /quantifier prefix/);
  }],
  ['Quantifier order matters: ∀x∃y(x↔y) TRUE but ∃y∀x(x↔y) FALSE', () => {
    assert.strictEqual(eng.evaluateQBF(eng.parseQBF('A x E y : x <-> y')), true);
    assert.strictEqual(eng.evaluateQBF(eng.parseQBF('E y A x : x <-> y')), false);
  }],
  ['Game tree for φ1: root TRUE, ∃ strategy picks y = ¬x', () => {
    const tree = eng.buildGameTree(P('phi1'));
    assert.strictEqual(tree.value, true);
    assert.strictEqual(tree.winner, 'E');
    assert.strictEqual(tree.nodes.length, 7);
    const root = tree.nodes[0];
    const xF = tree.nodes[root.children[0]];
    const xT = tree.nodes[root.children[1]];
    assert.strictEqual(tree.nodes[xF.best].branch, 1, 'x=0 → y=1');
    assert.strictEqual(tree.nodes[xT.best].branch, 0, 'x=1 → y=0');
    assert.strictEqual(tree.postOrder[tree.postOrder.length - 1], 0);
  }],
  ['Game tree for φ2: root FALSE, the ∀-player wins', () => {
    const tree = eng.buildGameTree(P('phi2'));
    assert.strictEqual(tree.value, false);
    assert.strictEqual(tree.winner, 'A');
  }],

  /* ---------- Generalized Geography on the slide graphs ---------- */
  ['Slide 3 graph has the 15 edges of the figure (16 with red 3→6) and is a DAG', () => {
    assert.strictEqual(eng.GG_PRESETS.slide3.graph.edges.length, 15);
    assert.strictEqual(eng.GG_PRESETS.slide3red.graph.edges.length, 16);
    assert.ok(eng.isDAG(eng.GG_PRESETS.slide3.graph));
    assert.ok(eng.isDAG(eng.GG_PRESETS.slide3red.graph));
  }],
  ['Dossier input 1: without 3→6, Player I wins and 1→3 is the unique winning opening', () => {
    const p = eng.GG_PRESETS.slide3;
    assert.strictEqual(eng.ggPlayer1Wins(p.graph, '1'), true);
    assert.deepStrictEqual(eng.ggBestMove(p.graph, '1', ['1']), { move: '3', winning: true });
    const cls = eng.createSolver(p.graph).classifyMoves('1', ['1']);
    assert.deepStrictEqual(cls.filter((c) => c.winning).map((c) => c.move), ['3']);
    // after 1→3 Player II is forced to 5, and Player I finishes with 5→6
    const s = eng.createSolver(p.graph);
    assert.deepStrictEqual(s.legalMoves('3', ['1', '3']), ['5']);
    assert.deepStrictEqual(s.classifyMoves('5', ['1', '3', '5']).filter((c) => c.winning).map((c) => c.move), ['6']);
  }],
  ['Without 3→6, the opening 1→2 loses: Player II answers 2→3 or 2→4', () => {
    const s = eng.createSolver(eng.GG_PRESETS.slide3.graph);
    const replies = s.classifyMoves('2', ['1', '2']).filter((c) => c.winning).map((c) => c.move).sort();
    assert.deepStrictEqual(replies, ['3', '4']);
  }],
  ['Dossier input 2: with red edge 3→6, Player I loses; refutations are 3→6 and 2→4', () => {
    const p = eng.GG_PRESETS.slide3red;
    assert.strictEqual(eng.ggPlayer1Wins(p.graph, '1'), false);
    const s = eng.createSolver(p.graph);
    assert.deepStrictEqual(s.classifyMoves('3', ['1', '3']).filter((c) => c.winning).map((c) => c.move), ['6']);
    assert.deepStrictEqual(s.classifyMoves('2', ['1', '2']).filter((c) => c.winning).map((c) => c.move), ['4']);
    assert.strictEqual(eng.ggPlayOptimal(p.graph, '1').winner, 2);
  }],
  ['DAG reverse-topological table agrees with the full minimax solver on every vertex', () => {
    for (const key of ['slide3', 'slide3red']) {
      const g = eng.GG_PRESETS[key].graph;
      const win = eng.dagWinTable(g);
      for (const v of g.nodes) assert.strictEqual(win[v], eng.ggPlayer1Wins(g, v), key + ' vertex ' + v);
    }
    assert.throws(() => eng.dagWinTable({ nodes: ['a', 'b'], edges: [['a', 'b'], ['b', 'a']] }), /cycle/);
  }],
  ['US geography: last-letter edges, and optimal play matches the solver verdict', () => {
    const p = eng.GG_PRESETS.us;
    const has = (u, v) => p.graph.edges.some(([a, b]) => a === u && b === v);
    assert.ok(has('Boston', 'Nebraska') && has('Boston', 'New York'));
    assert.ok(has('San Francisco', 'Oklahoma') && !has('Alaska', 'Alaska'));
    const game = eng.ggPlayOptimal(p.graph, 'Boston');
    assert.strictEqual(game.winner, eng.ggPlayer1Wins(p.graph, 'Boston') ? 1 : 2);
  }],
  ['Edge cases: a sink start loses for Player I; a single edge wins; a 2-cycle cannot revisit the start', () => {
    assert.strictEqual(eng.ggPlayer1Wins({ nodes: ['a'], edges: [] }, 'a'), false);
    assert.strictEqual(eng.ggPlayer1Wins({ nodes: ['a', 'b'], edges: [['a', 'b']] }, 'a'), true);
    assert.strictEqual(eng.ggPlayer1Wins({ nodes: ['a', 'b'], edges: [['a', 'b'], ['b', 'a']] }, 'a'), true);
    assert.strictEqual(eng.ggPlayOptimal({ nodes: ['a'], edges: [] }, 'a').moves.length, 0);
  }],

  /* ---------- TQBF ≤p GG (Sipser Theorem 8.14) ---------- */
  ['Padding: ∀x∀y∃z becomes strictly alternating, starting and ending with ∃', () => {
    const padded = eng.padPrefix(P('pad').prefix);
    assert.strictEqual(padded[0].q, 'E');
    assert.strictEqual(padded[padded.length - 1].q, 'E');
    for (let i = 1; i < padded.length; i++) assert.notStrictEqual(padded[i].q, padded[i - 1].q);
    assert.strictEqual(padded.length % 2, 1);
    assert.deepStrictEqual(padded.filter((p) => p.dummy).map((p) => p.q), ['E', 'E']);
  }],
  ['Dossier input 3: compiled φ1 is a Player I win, compiled φ2 a Player I loss', () => {
    const r1 = eng.qbfToGG(P('phi1'));
    const r2 = eng.qbfToGG(P('phi2'));
    assert.strictEqual(eng.ggPlayer1Wins(r1.graph, r1.start), true);
    assert.strictEqual(eng.ggPlayer1Wins(r2.graph, r2.start), false);
    assert.strictEqual(eng.isDAG(r1.graph), false, 'literal back-edges create cycles');
  }],
  ['Reduction on every preset: Player I wins GG iff the formula is TRUE', () => {
    for (const key of Object.keys(eng.QBF_PRESETS)) {
      const q = P(key);
      const red = eng.qbfToGG(q);
      assert.strictEqual(eng.ggPlayer1Wins(red.graph, red.start), eng.evaluateQBF(q), key);
    }
  }],
  ['Reduction on 80 random CNF QBFs (seeded): GG verdict equals TQBF verdict', () => {
    const rand = mulberry32(601);
    let trues = 0;
    for (let i = 0; i < 80; i++) {
      const text = randomCnfQBF(rand);
      const q = eng.parseQBF(text);
      const red = eng.qbfToGG(q);
      const truth = eng.evaluateQBF(q);
      if (truth) trues++;
      assert.strictEqual(eng.ggPlayer1Wins(red.graph, red.start), truth, text);
    }
    assert.ok(trues > 5 && trues < 75, 'sample should contain both TRUE and FALSE formulas');
  }],
  ['Endgame: a truthful literal traps Player II, a lie traps Player I', () => {
    const red = eng.qbfToGG(P('three')); // ∃x1 ∀x2 ∃x3 [(x1∨¬x2)∧(¬x1∨x3)]
    const s = eng.createSolver(red.graph);
    // diamonds: x1 = TRUE (L0), x2 = TRUE (L1), x3 = TRUE (L2), then hub c
    const visited = ['t0', 'L0', 'b0', 't1', 'L1', 'b1', 't2', 'L2', 'b2', 'c', 'C1'];
    assert.deepStrictEqual(eng.assignmentFromVisited(red, visited), { x1: true, x2: true, x3: true });
    const truthful = 'l1_1'; // x3 in clause 2
    const liar = 'l1_0';     // ¬x1 in clause 2
    assert.strictEqual(eng.literalIsTrue(red, truthful, visited), true);
    assert.strictEqual(eng.literalIsTrue(red, liar, visited), false);
    assert.deepStrictEqual(s.legalMoves(truthful, visited.concat([truthful])), [], 'Player II stuck');
    const afterLie = visited.concat([liar]);
    assert.deepStrictEqual(s.legalMoves(liar, afterLie), ['R0'], 'Player II jumps to unvisited R0');
    assert.deepStrictEqual(s.legalMoves('R0', afterLie.concat(['R0'])), [], 'Player I stuck: b0 already visited');
    assert.match(eng.describeMove(red, 'C1', liar, visited), /FALSE/);
  }],
  ['Reduction rejects a non-CNF matrix', () => {
    assert.throws(() => eng.qbfToGG(eng.parseQBF('E x A y : (x & y) | !x')), /CNF/);
  }],
  ['Reduction size is linear: 4m + 1 + k + (#literals) vertices', () => {
    const red = eng.qbfToGG(P('three'));
    const m = red.prefix.length;
    const k = red.clauses.length;
    const lits = red.clauses.reduce((s, c) => s + c.length, 0);
    assert.strictEqual(red.graph.nodes.length, 4 * m + 1 + k + lits);
  }]
];

let passed = 0;
for (const [name, fn] of tests) {
  try { fn(); passed++; } catch (err) { console.error('FAIL:', name, '-', err.message); }
}
console.log('PASS ' + passed + '/' + tests.length);
process.exit(passed === tests.length ? 0 : 1);
