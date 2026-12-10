const assert = require('node:assert');
const eng = require('./cook-levin-tableau.js');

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

const slide22 = eng.getPreset('sipser-ab').ntm;

// Test 1 (Dossier Test Input 1): Slide 22 Legal Window (a): [a, q1, b] / [q2, a, c]
test('Legal window (a): [a, q1, b] / [q2, a, c]', () => {
  const res = eng.checkWindowLegal(slide22, [['a', 'q1', 'b'], ['q2', 'a', 'c']], 1, 2);
  assert.strictEqual(res.legal, true);
});

// Test 2: Slide 22 Legal Windows (b)-(f)
test('Legal windows (b)-(f) from L14 Slide 22', () => {
  assert.strictEqual(eng.checkWindowLegal(slide22, [['a', 'q1', 'b'], ['a', 'a', 'q2']]).legal, true);
  assert.strictEqual(eng.checkWindowLegal(slide22, [['a', 'a', 'q1'], ['a', 'a', 'b']]).legal, true);
  assert.strictEqual(eng.checkWindowLegal(slide22, [['#', 'b', 'a'], ['#', 'b', 'a']]).legal, true);
  assert.strictEqual(eng.checkWindowLegal(slide22, [['a', 'b', 'a'], ['a', 'b', 'q2']]).legal, true);
  assert.strictEqual(eng.checkWindowLegal(slide22, [['b', 'b', 'b'], ['c', 'b', 'b']]).legal, true);
});

// Test 3 (Dossier Test Input 2): Slide 22 Illegal Window (a): [a, b, a] / [a, a, a]
test('Illegal window (a): [a, b, a] / [a, a, a] catches center mutation', () => {
  const res = eng.checkWindowLegal(slide22, [['a', 'b', 'a'], ['a', 'a', 'a']], 1, 4);
  assert.strictEqual(res.legal, false);
  assert.ok(res.clause.includes('¬x[2,5,b]'));
});

// Test 4 (Dossier Test Input 3): Slide 22 Illegal Windows (b) and (c)
test('Illegal windows (b) and (c) from L14 Slide 22', () => {
  const resB = eng.checkWindowLegal(slide22, [['a', 'q1', 'b'], ['q2', 'a', 'a']]);
  assert.strictEqual(resB.legal, false);
  const resC = eng.checkWindowLegal(slide22, [['b', 'q1', 'b'], ['q2', 'b', 'q2']]);
  assert.strictEqual(resC.legal, false);
});

// Test 5: Accepting branch vs Rejecting branch on "ab"
test('Preset sipser-ab: branch 0 accepts, branch 1 rejects', () => {
  const p = eng.getPreset('sipser-ab');
  const tabAccept = eng.buildTableau(p, 'ab', [0, 0, 0], 4);
  const auditAccept = eng.auditTableau(p.ntm, tabAccept.rows, 'ab');
  assert.strictEqual(auditAccept.cellOk, true);
  assert.strictEqual(auditAccept.startOk, true);
  assert.strictEqual(auditAccept.moveOk, true);
  assert.strictEqual(auditAccept.acceptOk, true);
  assert.strictEqual(auditAccept.satisfiable, true);

  const tabReject = eng.buildTableau(p, 'ab', [0, 1, 0], 4);
  const auditReject = eng.auditTableau(p.ntm, tabReject.rows, 'ab');
  assert.strictEqual(auditReject.moveOk, true);
  assert.strictEqual(auditReject.acceptOk, false);
  assert.strictEqual(auditReject.satisfiable, false);
});

// Test 6: Injecting a fake q_acc bug into a rejecting tableau is caught by phi_move
test('Mutating rejecting tableau to fake q_acc fails phi_move', () => {
  const p = eng.getPreset('sipser-aa');
  const tab = eng.buildTableau(p, 'aa', [0, 0, 0], 4);
  const badRows = eng.mutateCell(tab.rows, 3, 4, 'q_acc');
  const audit = eng.auditTableau(p.ntm, badRows, 'aa');
  assert.strictEqual(audit.acceptOk, true);
  assert.strictEqual(audit.moveOk, false);
  assert.strictEqual(audit.satisfiable, false);
  assert.ok(audit.illegalWindows.length >= 1);
});

// Test 7: Substring "10" NTM nondeterministic guess preset
test('Preset find-10 accepts on branch [0,1,0,0] and rejects on [0,0,0,0]', () => {
  const p = eng.getPreset('find-10');
  const tabYes = eng.buildTableau(p, '010', [0, 1, 0, 0], 5);
  assert.strictEqual(eng.auditTableau(p.ntm, tabYes.rows, '010').satisfiable, true);
  const tabNo = eng.buildTableau(p, '010', [0, 0, 0, 0], 5);
  assert.strictEqual(eng.auditTableau(p.ntm, tabNo.rows, '010').acceptOk, false);
});

// Test 8: Clause count math for phi_cell, phi_start, phi_move, phi_accept
test('Clause counts match Cook-Levin formulas exactly', () => {
  // |Q|=4, |Gamma|=4 => |C|=9, T=4 => cols=7, cells=28, C(9,2)=36 => 37 clauses/cell => 28*37=1036
  const cc = eng.countClauses(2, 2, 4, 4, 4);
  assert.strictEqual(cc.alphabetSize, 9);
  assert.strictEqual(cc.numCells, 28);
  assert.strictEqual(cc.numVars, 252);
  assert.strictEqual(cc.phiCell.clauses, 28 * 37);
  assert.strictEqual(cc.phiStart.clauses, 7);
  assert.strictEqual(cc.phiMove.windows, 3 * 5);
  assert.strictEqual(cc.phiAccept.clauses, 1);
});

if (passed === total) {
  console.log(`PASS ${passed}/${total}`);
  process.exit(0);
} else {
  console.log(`FAIL ${passed}/${total}`);
  process.exit(1);
}
