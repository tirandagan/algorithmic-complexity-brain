const assert = require('node:assert');
const eng = require('./pumping-game-regular.js');

const tests = [];
function test(name, fn) { tests.push({ name, fn }); }

// 1. Dossier test 1: 0^i 1^j (i > j), s = 0^{p+1} 1^p, pump DOWN i=0 -> learner wins
test('0^i 1^j (i > j): s = 0^{p+1} 1^p pumped down (i = 0) defeats adversary', () => {
  const p = 4;
  const s = '0'.repeat(p + 1) + '1'.repeat(p);
  const split = eng.adversaryPickSplit('0i1j-gt', s, p);
  assert.ok(split.y.length > 0 && split.x.length + split.y.length <= p);
  const res0 = eng.evaluatePump('0i1j-gt', split, 0);
  assert.strictEqual(res0.winner, 'learner');
  assert.strictEqual(res0.inLanguage, false);
});

// 2. Dossier test 2: 0^i 1^j (i > j), s = 0^{p+1} 1^p, pump UP i=2 -> adversary survives
test('0^i 1^j (i > j): pumping UP (i = 2) fails — adversary survives', () => {
  const p = 4;
  const s = '0'.repeat(p + 1) + '1'.repeat(p);
  const split = eng.adversaryPickSplit('0i1j-gt', s, p);
  const res2 = eng.evaluatePump('0i1j-gt', split, 2);
  assert.strictEqual(res2.winner, 'adversary');
  assert.strictEqual(res2.inLanguage, true);
});

// 3. Dossier test 3: edge case p = 1 on 0^i 1^j (i > j) with s = "0"
test('0^i 1^j (i > j): edge case p = 1, s = "0", i = 0 yields empty string not in L', () => {
  const split = eng.adversaryPickSplit('0i1j-gt', '0', 1);
  assert.strictEqual(split.x, '');
  assert.strictEqual(split.y, '0');
  assert.strictEqual(split.z, '');
  const res0 = eng.evaluatePump('0i1j-gt', split, 0);
  assert.strictEqual(res0.pumped, '');
  assert.strictEqual(res0.winner, 'learner');
});

// 4. Classic 0^n 1^n with s = 0^p 1^p loses for adversary on both i = 0 and i = 2
test('0^n 1^n: s = 0^p 1^p beats adversary on both i = 0 and i = 2', () => {
  const p = 4;
  const s = '00001111';
  const split = eng.adversaryPickSplit('0n1n', s, p);
  assert.strictEqual(eng.evaluatePump('0n1n', split, 0).winner, 'learner');
  assert.strictEqual(eng.evaluatePump('0n1n', split, 2).winner, 'learner');
});

// 5. Unary primes: s = 0^5 (p = 5), adversary picks |y| = 2 so i=2 gives 7 (prime!), defeated by i = 1 + 5 = 6
test('Primes {0^n : n prime}: i = 1 + m always produces composite length m(1 + |y|)', () => {
  const p = 5;
  const s = '00000'; // m = 5
  const split = eng.adversaryPickSplit('primes', s, p);
  assert.ok(split.y.length >= 1 && split.x.length + split.y.length <= p);
  // Check that i = 1 + m = 6 ALWAYS wins
  const res = eng.evaluatePump('primes', split, 1 + s.length);
  assert.strictEqual(res.winner, 'learner');
  assert.strictEqual(res.inLanguage, false);
});

// 6. Balanced #0 = #1 trap string (01)^p lets adversary escape with y = 01
test('Balanced {w : #0 = #1}: trap string (01)^p lets adversary win for all i', () => {
  const p = 4;
  const s = '01010101';
  const split = eng.adversaryPickSplit('equal-0-1', s, p);
  assert.strictEqual(split.unbeatable, true);
  for (let i = 0; i <= 10; i++) {
    assert.strictEqual(eng.evaluatePump('equal-0-1', split, i).winner, 'adversary');
  }
  // Whereas 0^p 1^p defeats adversary!
  const split2 = eng.adversaryPickSplit('equal-0-1', '00001111', p);
  assert.strictEqual(eng.evaluatePump('equal-0-1', split2, 2).winner, 'learner');
});

// 7. REGULAR language {w : #01 = #10}: adversary's DFA-cycle split survives EVERY i >= 0 for ALL valid strings of length 5 & 6!
test('REGULAR preset {w : #01 = #10}: adversary ALWAYS wins for every string in L of length 5 or 6', () => {
  const lang = eng.getPreset('equal-01-10');
  const p = 5;
  let checkedStrings = 0;
  for (const len of [5, 6]) {
    for (let mask = 0; mask < (1 << len); mask++) {
      const s = mask.toString(2).padStart(len, '0');
      if (!lang.member(s)) continue;
      checkedStrings++;
      const split = eng.adversaryPickSplit('equal-01-10', s, p);
      assert.ok(split.y.length > 0 && split.x.length + split.y.length <= p, 'Invalid split on ' + s);
      for (let i = 0; i <= 12; i++) {
        const res = eng.evaluatePump('equal-01-10', split, i);
        assert.strictEqual(res.inLanguage, true, `Adversary failed on ${s} with i=${i} -> ${res.pumped}`);
      }
    }
  }
  assert.ok(checkedStrings >= 40, 'Should test all valid length-5 and length-6 strings');
});

// 8. Validation catches invalid strings (too short or not in L)
test('validateCandidateString rejects strings shorter than p or outside L', () => {
  assert.strictEqual(eng.validateCandidateString('0n1n', '01', 4).ok, false);
  assert.strictEqual(eng.validateCandidateString('0n1n', '00011', 4).ok, false);
  assert.strictEqual(eng.validateCandidateString('0n1n', '00001111', 4).ok, true);
});

let passed = 0;
for (const t of tests) {
  try {
    t.fn();
    passed++;
  } catch (err) {
    console.error('FAIL:', t.name);
    console.error(err);
  }
}
console.log(`PASS ${passed}/${tests.length}`);
process.exit(passed === tests.length ? 0 : 1);
