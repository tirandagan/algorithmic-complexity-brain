const assert = require('node:assert');
const eng = require('./savitch-visualizer.js');

const tests = [
  ['5-node path: CANYIELD(c0, c4, 4) accepts with peak depth 3', () => {
    const g = eng.PRESETS.path5;
    const res = eng.traceCanYield(g, 'c0', 'c4', 4);
    assert.strictEqual(res.result, true);
    assert.deepStrictEqual(res.witnessPath, ['c0', 'c1', 'c2', 'c3', 'c4']);
    assert.strictEqual(res.maxDepth, 3);
    assert.ok(res.maxDepth <= res.theoreticalDepthBound);
  }],
  ['5-node path: CANYIELD(c0, c4, 3) rejects (shortest path is 4)', () => {
    const g = eng.PRESETS.path5;
    const res = eng.traceCanYield(g, 'c0', 'c4', 3);
    assert.strictEqual(res.result, false);
    assert.strictEqual(res.witnessPath, null);
    assert.ok(res.maxDepth <= res.theoreticalDepthBound);
  }],
  ['NTM branching graph: ignores dead loop c1<->c3 and finds c0->c2->c4->c5', () => {
    const g = eng.PRESETS.ntmBranch6;
    const res = eng.traceCanYield(g, 'c0', 'c5', 4);
    assert.strictEqual(res.result, true);
    assert.strictEqual(eng.shortestDistance(g, 'c0', 'c5'), 3);
    assert.ok(res.maxDepth <= 3);
    assert.ok(res.trace.some((e) => e.type === 'left_ok'), 'shows left->right slot reuse');
  }],
  ['8-node chain: CANYIELD(c0, c7, 8) accepts with peak depth <= log2(8)+1 = 4', () => {
    const g = eng.PRESETS.chain8;
    const res = eng.traceCanYield(g, 'c0', 'c7', 8, { maxEvents: 5000 });
    assert.strictEqual(res.result, true);
    assert.strictEqual(res.theoreticalDepthBound, 4);
    assert.strictEqual(res.maxDepth, 4);
    assert.ok(res.totalCalls > res.maxDepth, 'total calls exceed stack depth due to reuse');
  }],
  ['Disconnected graph: rejects and obeys depth bound', () => {
    const g = eng.PRESETS.unreachable5;
    const res = eng.traceCanYield(g, 'c0', 'c4', 4);
    assert.strictEqual(res.result, false);
    assert.strictEqual(res.maxDepth, 3);
  }],
  ['Reflexive reachability: CANYIELD(c0, c0, 1) accepts immediately in depth 1', () => {
    const g = eng.PRESETS.path5;
    const res = eng.traceCanYield(g, 'c0', 'c0', 1);
    assert.strictEqual(res.result, true);
    assert.strictEqual(res.maxDepth, 1);
    assert.strictEqual(res.totalCalls, 1);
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
