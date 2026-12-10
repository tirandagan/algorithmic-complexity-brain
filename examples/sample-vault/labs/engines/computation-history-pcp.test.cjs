'use strict';

const assert = require('node:assert');
const eng = require('./computation-history-pcp.js');

const tests = [];
function test(name, fn) {
  tests.push({ name, fn });
}

// Test 1 (Dossier Lab 12.1 Test Input 3): 1-step TM produces exact 6-domino MPCP match
test('Preset one-step yields exact 6-domino MPCP match spelling # q0 0 # 1 q_acc # q_acc # #', () => {
  const tm = eng.getPreset('one-step');
  const built = eng.buildAcceptingMatchSequence(tm, '0');
  assert.strictEqual(built.ok, true);
  assert.strictEqual(built.sequence.length, 6);
  const evalRes = eng.evaluateDominoSequence(built.dominoes, built.sequence, true);
  assert.strictEqual(evalRes.ok, true);
  assert.strictEqual(evalRes.isMatch, true);
  assert.deepStrictEqual(evalRes.top, ['#', 'q0', '0', '#', '1', 'q_acc', '#', 'q_acc', '#', '#']);
  assert.deepStrictEqual(evalRes.top, evalRes.bot);
});

// Test 2: Two-step right-moving TM preset yields exact MPCP match
test('Preset two-step-right yields exact accepting MPCP match', () => {
  const tm = eng.getPreset('two-step-right');
  const built = eng.buildAcceptingMatchSequence(tm, 'ab');
  assert.strictEqual(built.ok, true);
  const evalRes = eng.evaluateDominoSequence(built.dominoes, built.sequence, true);
  assert.strictEqual(evalRes.ok, true);
  assert.strictEqual(evalRes.isMatch, true);
  assert.deepStrictEqual(evalRes.top, evalRes.bot);
  assert.ok(evalRes.top.join(' ').includes('# q0 a b # b q1 b # b a q_acc #'));
});

// Test 3: Left-moving TM preset activates Sipser Part 3 domino [c q a / r c b]
test('Preset left-move activates Part 3 left-move domino and yields exact MPCP match', () => {
  const tm = eng.getPreset('left-move');
  const built = eng.buildAcceptingMatchSequence(tm, '01');
  assert.strictEqual(built.ok, true);
  const evalRes = eng.evaluateDominoSequence(built.dominoes, built.sequence, true);
  assert.strictEqual(evalRes.ok, true);
  assert.strictEqual(evalRes.isMatch, true);
  const usedParts = new Set(evalRes.frames.map((f) => f.domino.part));
  assert.ok(usedParts.has(3), 'Expected Part 3 left-move domino to be used');
  assert.ok(evalRes.top.join(' ').includes('# q0 0 1 # 1 q1 1 # q_acc 1 0 #'));
});

// Test 4: Blank-expansion preset activates Sipser Part 4 tile [# / _ #]
test('Preset blank-expand triggers right-end blank expansion [# / _ #] and matches', () => {
  const tm = eng.getPreset('blank-expand');
  const built = eng.buildAcceptingMatchSequence(tm, '0');
  assert.strictEqual(built.ok, true);
  const evalRes = eng.evaluateDominoSequence(built.dominoes, built.sequence, true);
  assert.strictEqual(evalRes.ok, true);
  assert.strictEqual(evalRes.isMatch, true);
  const usedExpand = evalRes.frames.some((f) => f.domino.top.join('') === '#' && f.domino.bot.join('') === '_#');
  assert.strictEqual(usedExpand, true, 'Expected [# / _ #] tile to fire');
});

// Test 5: Sipser Part 7 star-padding converts MPCP match into valid standard PCP match
test('Part 7 star-trick ensures ONLY tile 1 matches on first token and preserves match', () => {
  const tm = eng.getPreset('one-step');
  const built = eng.buildAcceptingMatchSequence(tm, '0');
  const pcpDominoes = eng.applyPart7StarTrick(built.dominoes);

  // Verify ONLY tile #1 starts with identical top[0] === bot[0]
  const validStarters = pcpDominoes.filter((d) => d.top[0] === d.bot[0]);
  assert.strictEqual(validStarters.length, 1);
  assert.strictEqual(validStarters[0].id, 1);

  // Map MPCP sequence [1, i2, ..., im] -> PCP sequence [1, i2+1, ..., im+1, endTileId]
  const endTileId = pcpDominoes[pcpDominoes.length - 1].id;
  const pcpSeq = [1].concat(built.sequence.slice(1).map((id) => id + 1)).concat([endTileId]);
  const evalPcp = eng.evaluateDominoSequence(pcpDominoes, pcpSeq, false);
  assert.strictEqual(evalPcp.ok, true);
  assert.strictEqual(evalPcp.isMatch, true);
  assert.deepStrictEqual(evalPcp.top, evalPcp.bot);
});

// Test 6: Prefix mismatch & MPCP start-tile violation are caught cleanly
test('Prefix mismatch and wrong starting domino are rejected with clear errors', () => {
  const tm = eng.getPreset('one-step');
  const dominoes = eng.buildMpcpDominoes(tm, '0');
  const badStart = eng.evaluateDominoSequence(dominoes, [2], true);
  assert.strictEqual(badStart.ok, false);
  assert.match(badStart.error, /start with domino #1/i);

  const badSeq = eng.evaluateDominoSequence(dominoes, [1, 3], true);
  assert.strictEqual(badSeq.ok, false);
  assert.match(badSeq.error, /Mismatch/i);
});

// Test 7: Rejecting input has no accepting computation history
test('TM rejecting input reports ok === false', () => {
  const tm = eng.getPreset('one-step');
  const built = eng.buildAcceptingMatchSequence(tm, '1');
  assert.strictEqual(built.ok, false);
});

// Test 8: LBA configuration counter exact BigInt formula q * n * g^n
test('LBA configuration counter computes exact q * n * g^n including BigInt values', () => {
  const small = eng.countLbaConfigurations(5, 4, 3);
  assert.strictEqual(small.exactString, String(5 * 4 * 81)); // 1620
  assert.strictEqual(small.exactBigInt, 1620n);

  const zeroN = eng.countLbaConfigurations(6, 0, 4);
  assert.strictEqual(zeroN.exactBigInt, 24n); // 6 * 1 * 4^1

  const huge = eng.countLbaConfigurations(10, 100, 10);
  // 10 * 100 * 10^100 = 10^103 -> 104 digits
  assert.strictEqual(huge.digits, 104);
  assert.strictEqual(huge.exactBigInt, 10n * 100n * (10n ** 100n));
});

let passed = 0;
for (const t of tests) {
  try {
    t.fn();
    passed++;
  } catch (err) {
    console.error('FAIL:', t.name);
    console.error(err);
    process.exit(1);
  }
}
console.log(`PASS ${passed}/${tests.length}`);
process.exit(0);
