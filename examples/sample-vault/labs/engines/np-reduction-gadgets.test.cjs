const assert = require('node:assert');
const eng = require('./np-reduction-gadgets.js');

let passed = 0;
let total = 0;

function test(name, fn) {
  total++;
  try {
    fn();
    passed++;
  } catch (err) {
    console.error('FAIL:', name, '-', err.message);
  }
}

// Test 1 (Dossier Test Input 1): Slide 9 formula -> CLIQUE forward & reverse
test('3SAT -> CLIQUE on L15 Slide 9 formula (forward & reverse)', () => {
  const p = eng.getPreset('slide9');
  const f = eng.parse3CNF(p.formulaText);
  const g = eng.buildCliqueGadget(f);
  assert.strictEqual(g.nodes.length, 9);
  assert.strictEqual(g.targetK, 3);

  const fwd = eng.assignmentToClique(f, g, p.defaultAssignment);
  assert.strictEqual(fwd.valid, true);
  assert.strictEqual(fwd.selectedIds.length, 3);

  const rev = eng.verifyCliqueAndExtract(f, g, fwd.selectedIds);
  assert.strictEqual(rev.valid, true);
  assert.strictEqual(rev.formulaSatisfied, true);
});

// Test 2: CLIQUE rejects contradictory literal pair (!x1 and x1)
test('3SAT -> CLIQUE rejects contradictory vertices', () => {
  const f = eng.parse3CNF(eng.getPreset('slide9').formulaText);
  const g = eng.buildCliqueGadget(f);
  // c0_0 is !x1, c1_0 is x1, c2_0 is !x1 -> not a clique!
  const bad = eng.verifyCliqueAndExtract(f, g, ['c0_0', 'c1_0', 'c2_0']);
  assert.strictEqual(bad.valid, false);
  assert.strictEqual(bad.isClique, false);
});

// Test 3: Sipser Fig. 7.33 -> VERTEX-COVER (Sipser Thm 7.44) forward & reverse
test('3SAT -> VERTEX-COVER on Sipser Fig. 7.33 (target n + 2k = 8)', () => {
  const p = eng.getPreset('sipser-clique');
  const f = eng.parse3CNF(p.formulaText);
  const g = eng.buildVertexCoverGadget(f);
  assert.strictEqual(g.targetK, 2 + 2 * 3);

  const fwd = eng.assignmentToVertexCover(f, g, p.defaultAssignment);
  assert.strictEqual(fwd.valid, true);
  assert.strictEqual(fwd.selectedIds.length, 8);

  const rev = eng.verifyVertexCoverAndExtract(f, g, fwd.selectedIds);
  assert.strictEqual(rev.valid, true);
  assert.strictEqual(rev.formulaSatisfied, true);
});

// Test 4: VERTEX-COVER fails when assignment falsifies a clause
test('3SAT -> VERTEX-COVER fails on unsatisfying assignment', () => {
  const f = eng.parse3CNF(eng.getPreset('sipser-clique').formulaText);
  const g = eng.buildVertexCoverGadget(f);
  const bad = eng.assignmentToVertexCover(f, g, { x1: true, x2: true });
  assert.strictEqual(bad.valid, false);
});

// Test 5 (Dossier Test Input 3): L15 Slide 29-30 -> SUBSET-SUM (target 111444)
test('3SAT -> SUBSET-SUM on L15 Slide 29 formula hits 111444 with zero carries', () => {
  const p = eng.getPreset('slide29');
  const f = eng.parse3CNF(p.formulaText);
  const g = eng.buildSubsetSumGadget(f);
  assert.strictEqual(g.targetDecimal, '111444');
  assert.strictEqual(g.rows.length, 12);

  const fwd = eng.assignmentToSubsetSum(f, g, p.defaultAssignment);
  assert.strictEqual(fwd.valid, true);

  const rev = eng.verifySubsetSumAndExtract(f, g, fwd.selectedIds);
  assert.strictEqual(rev.valid, true);
  assert.strictEqual(rev.noCarries, true);
  assert.strictEqual(rev.sumDecimal, '111444');
  assert.strictEqual(rev.formulaSatisfied, true);
});

// Test 6: SUBSET-SUM rejects selecting both x1 and !x1
test('3SAT -> SUBSET-SUM rejects picking both t_x1 and f_x1', () => {
  const f = eng.parse3CNF(eng.getPreset('slide29').formulaText);
  const g = eng.buildSubsetSumGadget(f);
  const bad = eng.verifySubsetSumAndExtract(f, g, ['t_x1', 'f_x1', 't_x2', 't_x3']);
  assert.strictEqual(bad.valid, false);
  assert.strictEqual(bad.colSums[0], 2);
});

// Test 7: Unsatisfiable formula has no valid gadget solution in any of the 3 reductions
test('Unsatisfiable 3CNF fails CLIQUE, VERTEX-COVER, and SUBSET-SUM', () => {
  const p = eng.getPreset('unsat');
  const f = eng.parse3CNF(p.formulaText);

  const gc = eng.buildCliqueGadget(f);
  assert.strictEqual(eng.assignmentToClique(f, gc, { x1: true }).valid, false);
  assert.strictEqual(eng.assignmentToClique(f, gc, { x1: false }).valid, false);

  const gvc = eng.buildVertexCoverGadget(f);
  assert.strictEqual(eng.assignmentToVertexCover(f, gvc, { x1: true }).valid, false);
  assert.strictEqual(eng.assignmentToVertexCover(f, gvc, { x1: false }).valid, false);

  const gss = eng.buildSubsetSumGadget(f);
  assert.strictEqual(eng.assignmentToSubsetSum(f, gss, { x1: true }).valid, false);
  assert.strictEqual(eng.assignmentToSubsetSum(f, gss, { x1: false }).valid, false);
});

// Test 8: Parser rejects non-3CNF clause
test('parse3CNF throws clear error on 2-literal clause', () => {
  assert.throws(() => eng.parse3CNF('(x1 | x2) & (x1 | x2 | x3)'), /exactly 3 literals/);
});

if (passed === total) {
  console.log(`PASS ${passed}/${total}`);
  process.exit(0);
} else {
  console.log(`FAIL ${passed}/${total}`);
  process.exit(1);
}
