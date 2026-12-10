'use strict';

const assert = require('node:assert');
const eng = require('./pumping-game-cfl.js');

let passed = 0;
let total = 0;

function test(name, fn) {
  total++;
  try {
    fn();
    passed++;
  } catch (err) {
    console.error('FAIL:', name, '\n', err && err.stack ? err.stack : err);
  }
}

// Test 1: Dossier Test 1 — L3 bad witness 1^p 2^p 3^p 4^p lets adversary win
test('L3 trap witness 1^p 2^p 3^p 4^p allows adversary to survive all pump exponents', () => {
  const p = 3;
  const s = eng.parseWitnessTemplate('1^p 2^p 3^p 4^p', p);
  assert.strictEqual(s, '111222333444');
  const res = eng.evaluateWitness('l3', s, p, 5);
  assert.strictEqual(res.validWitness, true);
  assert.strictEqual(res.learnerWins, false);
  assert.ok(res.survivingSplit !== null);
  assert.strictEqual(eng.validateSplit(s, res.survivingSplit, p).valid, true);
  for (const i of [0, 1, 2, 3, 4, 5]) {
    const move = eng.testLearnerMove('l3', res.survivingSplit, i);
    assert.strictEqual(move.inLanguage, true);
  }
});

// Test 2: Dossier Test 2 — L3 winning witness 1^p 3^p 2^p 4^p defeats every split
test('L3 interleaved witness 1^p 3^p 2^p 4^p defeats all adversary splits', () => {
  const p = 3;
  const s = eng.parseWitnessTemplate('1^p 3^p 2^p 4^p', p);
  assert.strictEqual(s, '111333222444');
  const res = eng.evaluateWitness('l3', s, p, 4);
  assert.strictEqual(res.validWitness, true);
  assert.strictEqual(res.learnerWins, true);
  assert.strictEqual(res.survivingCount, 0);
  assert.ok(res.totalSplits > 0);
});

// Test 3: Canonical a^n b^n c^n defeated by a^p b^p c^p
test('a^n b^n c^n witness a^p b^p c^p defeats all adversary splits', () => {
  const p = 3;
  const s = eng.parseWitnessTemplate('a^p b^p c^p', p);
  const res = eng.evaluateWitness('anbncn', s, p, 4);
  assert.strictEqual(res.validWitness, true);
  assert.strictEqual(res.learnerWins, true);
  assert.strictEqual(res.survivingCount, 0);
});

// Test 4: ww defeated by 0^p 1^p 0^p 1^p, but trap witness 0^(2p) loses to adversary
test('ww: 0^p 1^p 0^p 1^p wins, while trap 0^(2p) lets adversary survive', () => {
  const p = 3;
  const trap = eng.parseWitnessTemplate('0^(2p)', p);
  const trapRes = eng.evaluateWitness('ww', trap, p, 5);
  assert.strictEqual(trapRes.validWitness, true);
  assert.strictEqual(trapRes.learnerWins, false);

  const win = eng.parseWitnessTemplate('0^p 1^p 0^p 1^p', p);
  const winRes = eng.evaluateWitness('ww', win, p, 4);
  assert.strictEqual(winRes.validWitness, true);
  assert.strictEqual(winRes.learnerWins, true);
});

// Test 5: a^(n^2) defeated by a^(p^2)
test('a^(n^2) witness a^(p^2) defeats all adversary splits', () => {
  const p = 4;
  const s = eng.parseWitnessTemplate('a^(p^2)', p);
  assert.strictEqual(s.length, 16);
  const res = eng.evaluateWitness('an2', s, p, 4);
  assert.strictEqual(res.validWitness, true);
  assert.strictEqual(res.learnerWins, true);
});

// Test 6: Context-free language a^n b^n CANNOT be beaten for any s in L with |s| >= p >= 2
test('Context-free preset a^n b^n is unbeatable across multiple witnesses', () => {
  const p = 3;
  for (const n of [2, 3, 4, 5]) {
    const s = 'a'.repeat(n) + 'b'.repeat(n);
    const res = eng.evaluateWitness('anbn', s, p, 6);
    assert.strictEqual(res.validWitness, true);
    assert.strictEqual(res.learnerWins, false, `Expected adversary to survive on a^${n}b^${n}`);
    assert.strictEqual(res.survivingSplit.v, 'a');
    assert.strictEqual(res.survivingSplit.y, 'b');
  }
});

// Test 7: Split validator catches |vy| = 0, |vxy| > p, and bad concatenation
test('validateSplit enforces |vy| > 0, |vxy| <= p, and uvxyz == s', () => {
  const s = 'aabbcc';
  assert.strictEqual(eng.validateSplit(s, { u: 'a', v: 'a', x: 'b', y: 'b', z: 'cc' }, 3).valid, true);
  assert.strictEqual(eng.validateSplit(s, { u: 'aa', v: '', x: 'b', y: '', z: 'bcc' }, 3).valid, false);
  assert.strictEqual(eng.validateSplit(s, { u: '', v: 'aa', x: 'b', y: 'b', z: 'cc' }, 3).valid, false);
  assert.strictEqual(eng.validateSplit(s, { u: 'a', v: 'b', x: 'b', y: 'c', z: 'c' }, 3).valid, false);
});

// Test 8: Invalid witness (not in L or too short) rejected cleanly
test('evaluateWitness rejects witness not in L or shorter than p', () => {
  const bad1 = eng.evaluateWitness('anbncn', 'aabbc', 3);
  assert.strictEqual(bad1.validWitness, false);
  const bad2 = eng.evaluateWitness('anbncn', 'abc', 4);
  assert.strictEqual(bad2.validWitness, false);
});

if (passed === total) {
  console.log(`PASS ${passed}/${total}`);
  process.exit(0);
} else {
  console.error(`FAIL ${passed}/${total}`);
  process.exit(1);
}
