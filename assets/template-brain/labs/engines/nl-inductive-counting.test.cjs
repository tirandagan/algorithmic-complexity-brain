const assert = require('node:assert');
const eng = require('./nl-inductive-counting.js');

function bfsReachable(g, s, t) {
  return eng.bfs(g, s).dist[t] !== Infinity;
}

const tests = [
  ['Animation graph: c_0..c_7 = 1,3,5,5,5,5,5,5 and stable from d = 2', () => {
    const g = eng.preset('anim7');
    const L = eng.layers(g, g.s);
    assert.deepStrictEqual(L.c, [1, 3, 5, 5, 5, 5, 5, 5]);
    assert.strictEqual(L.stableAt, 2);
    assert.deepStrictEqual(L.reachable, [0, 1, 2, 3, 4]);
  }],
  ['Animation graph: the honest branch accepts (t unreachable) with exact counts', () => {
    const g = eng.preset('anim7');
    const r = eng.inductiveCount(g, g.s, g.t);
    assert.strictEqual(r.verdict, 'accept');
    assert.deepStrictEqual(r.counts, r.trueCounts);
    const last = r.events[r.events.length - 1];
    assert.strictEqual(last.k, 5);
  }],
  ['Reachable t (distance 3): the honest branch rejects because it finds t', () => {
    const g = eng.preset('reach6');
    assert.deepStrictEqual(eng.layers(g, g.s).c, [1, 3, 4, 5, 6, 6, 6]);
    const r = eng.inductiveCount(g, g.s, g.t);
    assert.strictEqual(r.verdict, 'reject');
    assert.strictEqual(r.events[r.events.length - 1].reason, 't-reachable');
  }],
  ['Lying guesser: skipping t in the final stage is caught by k != c_m', () => {
    const g = eng.preset('reach6');
    const r = eng.inductiveCount(g, g.s, g.t, { lies: [{ kind: 'skip', stage: 'final', node: g.t }] });
    assert.strictEqual(r.verdict, 'reject');
    const last = r.events[r.events.length - 1];
    assert.strictEqual(last.reason, 'count-mismatch');
    assert.strictEqual(last.k, 5);
    assert.strictEqual(last.cd, 6);
  }],
  ['Lying guesser: hiding a needed node of R_d is caught at the "k != c_d" check', () => {
    const g = eng.preset('chain6');
    // At layer d = 1, b is reachable only through a; hiding a means v = b sees no in-edge.
    const r = eng.inductiveCount(g, g.s, g.t, { lies: [{ kind: 'skip', stage: 1, node: 1 }] });
    assert.strictEqual(r.verdict, 'reject');
    const last = r.events[r.events.length - 1];
    assert.strictEqual(last.reason, 'count-mismatch');
    assert.strictEqual(last.d, 1);
    assert.strictEqual(last.k, 1);
    assert.strictEqual(last.cd, 2);
  }],
  ['Claiming an unreachable node is caught because the path guess fails', () => {
    const g = eng.preset('anim7');
    const r = eng.inductiveCount(g, g.s, g.t, { lies: [{ kind: 'claim', stage: 0, node: 3 }] });
    assert.strictEqual(r.verdict, 'reject');
    assert.strictEqual(r.events[r.events.length - 1].reason, 'path-fail');
  }],
  ['Soundness: no single lie on any preset produces a wrong ACCEPT or wrong counts', () => {
    for (const key of Object.keys(eng.PRESETS)) {
      const g = eng.preset(key);
      const truth = bfsReachable(g, g.s, g.t);
      const stages = ['final'];
      for (let d = 0; d < g.n; d++) stages.push(d);
      for (const stage of stages) for (let u = 0; u < g.n; u++) for (const kind of ['skip', 'claim']) {
        const r = eng.inductiveCount(g, g.s, g.t, { lies: [{ kind, stage, node: u }] });
        if (r.verdict === 'accept') {
          assert.strictEqual(truth, false, key + ': lie ' + kind + '@' + stage + '/' + u + ' accepted a reachable t');
          assert.deepStrictEqual(r.counts, r.trueCounts);
        }
      }
    }
  }],
  ['Random graphs: honest branch accepts iff t is unreachable; random lie sets never fool it', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const n = 4 + (seed % 5);
      const g = eng.randomGraph(n, 0.22 + (seed % 4) * 0.06, seed);
      const truth = bfsReachable(g, g.s, g.t);
      const honest = eng.inductiveCount(g, g.s, g.t);
      assert.strictEqual(honest.verdict === 'accept', !truth, 'seed ' + seed);
      assert.deepStrictEqual(eng.layers(g, g.s).c[n], eng.layers(g, g.s).reachable.length);
      const rnd = eng.mulberry32(seed * 7919);
      for (let trial = 0; trial < 25; trial++) {
        const lies = [];
        const count = 1 + Math.floor(rnd() * 3);
        for (let i = 0; i < count; i++) {
          const stage = rnd() < 0.3 ? 'final' : Math.floor(rnd() * n);
          lies.push({ kind: rnd() < 0.7 ? 'skip' : 'claim', stage, node: Math.floor(rnd() * n) });
        }
        const r = eng.inductiveCount(g, g.s, g.t, { lies });
        if (r.verdict === 'accept') {
          assert.strictEqual(truth, false, 'seed ' + seed + ' lies fooled the machine');
          assert.deepStrictEqual(r.counts, r.trueCounts);
        }
      }
    }
  }],
  ['Counts are monotone, c_0 = 1, and once c_d = c_{d+1} they never grow again', () => {
    for (let seed = 100; seed < 140; seed++) {
      const g = eng.randomGraph(7, 0.2, seed);
      const c = eng.layers(g, g.s).c;
      assert.strictEqual(c[0], 1);
      let stable = false;
      for (let d = 0; d < c.length - 1; d++) {
        assert.ok(c[d + 1] >= c[d]);
        if (stable) assert.strictEqual(c[d + 1], c[d]);
        if (c[d + 1] === c[d]) stable = true;
      }
    }
  }],
  ['Edge case s = t: path of length 0, so the complement machine rejects and PATH accepts', () => {
    const g = eng.preset('anim7');
    const r = eng.inductiveCount(g, g.s, g.s);
    assert.strictEqual(r.verdict, 'reject');
    assert.strictEqual(r.events[r.events.length - 1].reason, 't-reachable');
    assert.strictEqual(eng.pathGuessInit(g, g.s, g.s).status, 'accept');
  }],
  ['PATH guesser: lucky branch accepts in dist(s, t) steps; a missing edge rejects', () => {
    const g = eng.preset('detour8');
    const lucky = eng.luckyBranch(g, g.s, g.t);
    assert.deepStrictEqual(lucky.path.map((u) => g.labels[u]), ['s', 'a', 'c', 'd', 'e', 'f', 't']);
    assert.strictEqual(lucky.states[lucky.states.length - 1].status, 'accept');
    assert.strictEqual(lucky.states[lucky.states.length - 1].steps, 6);
    const bad = eng.pathGuessStep(g, eng.pathGuessInit(g, g.s, g.t), g.t, 7);
    assert.strictEqual(bad.status, 'reject');
    const none = eng.luckyBranch(eng.preset('anim7'), 0, 5);
    assert.strictEqual(none.path, null);
  }],
  ['PATH guesser: the step counter stops a branch that walks in circles', () => {
    const g = eng.preset('detour8');
    let st = eng.pathGuessInit(g, g.s, g.t);
    const cyc = [2, 3, 4, 2, 3, 4, 2, 3]; // b c d b c d b c: 8 steps
    for (const v of cyc) st = eng.pathGuessStep(g, st, g.t, v);
    assert.strictEqual(st.status, 'reject');
    assert.strictEqual(st.steps, 8);
  }],
  ['Work tape: O(log n) bits; registers hold numbers, never sets', () => {
    assert.strictEqual(eng.bitsPerRegister(7), 3);
    assert.strictEqual(eng.bitsPerRegister(8), 4);
    assert.strictEqual(eng.bitsPerRegister(1000), 10);
    const g = eng.preset('anim7');
    const r = eng.inductiveCount(g, g.s, g.t);
    const wt = eng.workTape(g, r.events[10]);
    assert.strictEqual(wt.totalBits, 8 * 3);
    assert.ok(wt.registers.every((x) => typeof x.value === 'string'));
  }],
  ['Edge parser: labels and numbers, duplicates and self-loops handled', () => {
    const res = eng.parseEdges('s>a a>b, 1>2 b>b q>s a-b', ['s', 'a', 'b']);
    assert.deepStrictEqual(res.edges, [[0, 1], [1, 2]]);
    assert.strictEqual(res.errors.length, 3);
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
