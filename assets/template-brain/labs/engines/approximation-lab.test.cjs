const assert = require('node:assert');
const eng = require('./approximation-lab.js');

const tests = [
  ['VC: Star K_{1,4} achieves exact worst-case ratio 2.0', () => {
    const V = ['v0', 'v1', 'v2', 'v3', 'v4'];
    const E = [['v0','v1'], ['v0','v2'], ['v0','v3'], ['v0','v4']];
    const res = eng.runMaximalMatchingVC(V, E);
    assert.strictEqual(res.valid, true);
    assert.strictEqual(res.matching.length, 1);
    assert.strictEqual(res.size, 2);
    assert.strictEqual(res.opt.size, 1);
    assert.strictEqual(res.ratio, 2);
  }],
  ['VC: L16 slide 7-vertex graph gives |A|=3, |C|=6, OPT=3, ratio=2', () => {
    const p = eng.VC_PRESETS.slide7;
    const res = eng.runMaximalMatchingVC(p.vertices, p.edges);
    assert.strictEqual(res.valid, true);
    assert.strictEqual(res.matching.length, 3);
    assert.strictEqual(res.size, 6);
    assert.strictEqual(res.opt.size, 3);
    assert.strictEqual(res.ratio, 2);
  }],
  ['VC: Triangle K3 gives |A|=1, |C|=2, OPT=2, ratio=1.0', () => {
    const V = ['1', '2', '3'];
    const E = [['1','2'], ['2','3'], ['1','3']];
    const res = eng.runMaximalMatchingVC(V, E);
    assert.strictEqual(res.valid, true);
    assert.strictEqual(res.size, 2);
    assert.strictEqual(res.opt.size, 2);
    assert.strictEqual(res.ratio, 1);
  }],
  ['VC: Empty edge graph has OPT=0 and cover size 0', () => {
    const res = eng.runMaximalMatchingVC(['a', 'b'], []);
    assert.strictEqual(res.valid, true);
    assert.strictEqual(res.size, 0);
    assert.strictEqual(res.opt.size, 0);
    assert.strictEqual(res.ratio, 1);
  }],
  ['Set Cover: Harmonic worst-case stays <= H_n and approaches H_6', () => {
    const p = eng.SC_PRESETS.harmonic;
    const res = eng.runGreedySetCover(p.universe, p.sets);
    assert.strictEqual(res.feasible, true);
    const h6 = eng.harmonicNumber(6);
    assert.ok(Math.abs(res.totalCost - h6) < 1e-9, 'greedy picks S1..S6 summing to H_6');
    assert.ok(Math.abs(res.opt.cost - 1.01) < 1e-9);
    assert.ok(res.ratio > 2.0 && res.ratio <= h6 + 1e-9);
  }],
  ['Set Cover: L16 slide VC->SC instance finds exact OPT=2 ({Sc, Sf})', () => {
    const p = eng.SC_PRESETS.slideVC;
    const res = eng.runGreedySetCover(p.universe, p.sets);
    assert.strictEqual(res.feasible, true);
    assert.strictEqual(res.opt.cost, 2);
    assert.strictEqual(res.totalCost, 2);
    assert.strictEqual(res.ratio, 1);
  }],
  ['Set Cover: Weighted software capabilities satisfies ratio <= H_6', () => {
    const p = eng.SC_PRESETS.weighted;
    const res = eng.runGreedySetCover(p.universe, p.sets);
    assert.strictEqual(res.feasible, true);
    assert.ok(res.ratio >= 1 && res.ratio <= eng.harmonicNumber(6) + 1e-9);
  }],
  ['TSP: Unit square gives MST=3, OPT=4, Double Tree=4 (ratio 1.0)', () => {
    const pts = [
      { id: 0, label: 'A', x: 0, y: 0 },
      { id: 1, label: 'B', x: 1, y: 0 },
      { id: 2, label: 'C', x: 1, y: 1 },
      { id: 3, label: 'D', x: 0, y: 1 }
    ];
    const res = eng.runDoubleTreeTSP(pts);
    assert.ok(Math.abs(res.mst.cost - 3) < 1e-9);
    assert.ok(Math.abs(res.opt.cost - 4) < 1e-9);
    assert.ok(res.cost <= 2 * res.opt.cost + 1e-9);
    assert.ok(res.mst.cost <= res.opt.cost + 1e-9);
  }],
  ['TSP: All 3 presets obey MST <= OPT <= DoubleTree <= 2*OPT', () => {
    for (const key of Object.keys(eng.TSP_PRESETS)) {
      const pts = eng.TSP_PRESETS[key].points;
      const res = eng.runDoubleTreeTSP(pts);
      assert.strictEqual(res.tour.length, pts.length + 1);
      assert.strictEqual(res.tour[0], res.tour[res.tour.length - 1]);
      assert.ok(res.mst.cost <= res.opt.cost + 1e-9, key + ': MST <= OPT');
      assert.ok(res.opt.cost <= res.cost + 1e-9, key + ': OPT <= DoubleTree');
      assert.ok(res.cost <= 2 * res.opt.cost + 1e-9, key + ': DoubleTree <= 2*OPT');
    }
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
