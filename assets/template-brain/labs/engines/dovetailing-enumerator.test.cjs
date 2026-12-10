const assert = require('node:assert');
const eng = require('./dovetailing-enumerator.js');

let passed = 0;
let total = 0;

function test(name, fn) {
  total++;
  try {
    fn();
    passed++;
  } catch (err) {
    console.error(`FAIL: ${name}\n  ${err.message}`);
    process.exitCode = 1;
  }
}

// Test 1: Shortlex enumeration order
test('shortlexStrings generates ε, 0, 1, 00, 01, 10, 11, 000', () => {
  const s = eng.shortlexStrings(8);
  assert.deepStrictEqual(s, ['', '0', '1', '00', '01', '10', '11', '000']);
});

// Test 2: Dovetailing escapes looping odd strings on even_loop_odd
test('dovetailing enumerates even-length strings despite looping on s2="0" and s3="1"', () => {
  let st = eng.createEnumerator('even_loop_odd', 'dovetail', 8);
  for (let d = 0; d < 10; d++) st = eng.stepStage(st);
  const printedStrs = st.printed.map(p => p.str);
  assert.deepStrictEqual(printedStrs, ['', '00', '01', '10', '11']);
  // Verify s2="0" and s3="1" are still RUNNING (looping) and did not block s4..s7
  assert.strictEqual(st.colStates[1].status, 'RUNNING');
  assert.strictEqual(st.colStates[2].status, 'RUNNING');
});

// Test 3: Naive sequential mode gets permanently trapped on s2="0" in even_loop_odd
test('naive sequential mode gets trapped on looping s2="0" and never prints "00"', () => {
  let st = eng.createEnumerator('even_loop_odd', 'naive', 8);
  for (let k = 0; k < 40; k++) st = eng.stepOne(st);
  const printedStrs = st.printed.map(p => p.str);
  assert.deepStrictEqual(printedStrs, ['']); // printed ε, then stuck forever on "0"!
  assert.strictEqual(st.naiveCol, 2);
  assert.ok(st.colStates[1].stepsRun > 30);
  assert.strictEqual(st.colStates[3].stepsRun, 0);
});

// Test 4: Diagonal arrival formula j + t - 1 holds for every accepted string
test('triangle schedule catches (s_j, t) at exact diagonal d = j + t - 1', () => {
  let st = eng.createEnumerator('has_11_loop_zeros', 'dovetail', 10);
  for (let d = 0; d < 14; d++) st = eng.stepStage(st);
  // s7 = "11" (j=7), pos=0 -> haltStep = 3 -> diagonal = 7 + 3 - 1 = 9
  const p11 = st.printed.find(p => p.str === '11');
  assert.ok(p11, 'Expected "11" to be printed');
  assert.strictEqual(p11.index, 7);
  assert.strictEqual(p11.step, 3);
  assert.strictEqual(p11.diagonal, 9);
  // Check all 3 outcomes appeared in colStates: LOOP (s1="", s2="0"), REJECT (s3="1"), ACCEPT (s7="11")
  assert.strictEqual(st.colStates[0].status, 'RUNNING');
  assert.strictEqual(st.colStates[2].status, 'REJECT');
  assert.strictEqual(st.colStates[6].status, 'ACCEPT');
});

// Test 5: Finite language preset prints {"1", "01"} and keeps running without duplicates
test('finite_loop_rest prints exactly "1" and "01" without hanging on s1=ε or s2="0"', () => {
  let st = eng.createEnumerator('finite_loop_rest', 'dovetail', 8);
  for (let d = 0; d < 12; d++) st = eng.stepStage(st);
  assert.deepStrictEqual(st.printed.map(p => p.str), ['1', '01']);
});

// Test 6: Palindromes preset enumerates palindromes cleanly
test('palindromes_loop_rest enumerates palindromes and skips looping non-palindromes', () => {
  let st = eng.createEnumerator('palindromes_loop_rest', 'dovetail', 8);
  for (let d = 0; d < 12; d++) st = eng.stepStage(st);
  assert.deepStrictEqual(st.printed.map(p => p.str), ['', '0', '1', '00', '11', '000']);
  assert.strictEqual(st.colStates[4].status, 'RUNNING'); // "01" loops
});

// Test 7: Mapping-reduction direction trainer has exactly 6 items with verified answers
test('mapping-reduction trainer has 6 statements and accurate grading', () => {
  assert.strictEqual(eng.REDUCTION_ITEMS.length, 6);
  const expected = { r1: true, r2: false, r3: true, r4: false, r5: true, r6: false };
  for (const [id, ans] of Object.entries(expected)) {
    assert.strictEqual(eng.gradeReductionChoice(id, ans).correct, true);
    assert.strictEqual(eng.gradeReductionChoice(id, !ans).correct, false);
  }
  const full = eng.scoreTrainer(expected);
  assert.deepStrictEqual(full, { answered: 6, correct: 6, total: 6 });
  const partial = eng.scoreTrainer({ r1: true, r2: true });
  assert.deepStrictEqual(partial, { answered: 2, correct: 1, total: 6 });
});

// Regression: the HTML must load engines/dovetailing-enumerator.js before its inline UI script,
// and the global it reads must be the one the UMD wrapper sets (browser load bug).
test('HTML loads its engine before the UI script under the UMD global name', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '..', 'dovetailing-enumerator.html'), 'utf8');
  const tag = '<script src="engines/dovetailing-enumerator.js"></script>';
  const tagAt = html.indexOf(tag);
  assert.ok(tagAt !== -1, 'missing ' + tag);
  assert.ok(tagAt < html.indexOf('<script>'), 'engine must load before the inline UI script');
  const src = fs.readFileSync(path.join(__dirname, 'dovetailing-enumerator.js'), 'utf8');
  assert.ok(src.includes('root.Lab_dovetailingEnumerator = api'), 'UMD wrapper must set Lab_dovetailingEnumerator');
  assert.ok(html.includes('window.Lab_dovetailingEnumerator'), 'UI must read window.Lab_dovetailingEnumerator');
  // Evaluate the engine as a browser would (no module object) and check the global.
  const fakeSelf = {};
  new Function('self', 'module', src)(fakeSelf, undefined);
  for (const k of ['RECOGNIZERS', 'REDUCTION_ITEMS']) assert.ok(fakeSelf.Lab_dovetailingEnumerator && fakeSelf.Lab_dovetailingEnumerator[k], 'global lacks ' + k);
});

console.log(`PASS ${passed}/${total}`);
if (passed !== total) process.exit(1);
