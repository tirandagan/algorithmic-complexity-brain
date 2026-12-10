const assert = require('node:assert');
const eng = require('./multitape-simulation.js');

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

// Test 1: {w#w} accepts "01#01"
test('w#w accepts 01#01', () => {
  const sim = eng.runToCompletion(eng.createSimulation('w_hash_w', '01#01'));
  assert.strictEqual(sim.halted, true);
  assert.strictEqual(sim.verdict, 'ACCEPT');
  assert.ok(sim.multiSteps > 0);
  assert.ok(sim.singleSteps > sim.multiSteps);
});

// Test 2: {w#w} rejects "01#10"
test('w#w rejects 01#10', () => {
  const sim = eng.runToCompletion(eng.createSimulation('w_hash_w', '01#10'));
  assert.strictEqual(sim.halted, true);
  assert.strictEqual(sim.verdict, 'REJECT');
});

// Test 3: {w#w} edge cases: empty w ("#") accepts, missing # ("0101") rejects
test('w#w edge cases: # accepts and 0101 rejects', () => {
  const s1 = eng.runToCompletion(eng.createSimulation('w_hash_w', '#'));
  assert.strictEqual(s1.verdict, 'ACCEPT');
  const s2 = eng.runToCompletion(eng.createSimulation('w_hash_w', '0101'));
  assert.strictEqual(s2.verdict, 'REJECT');
});

// Test 4: {0^n 1^n} accepts "0011" and empty "", rejects "001" and "0101"
test('0^n1^n accepts 0011 and empty, rejects 001 and 0101', () => {
  assert.strictEqual(eng.runToCompletion(eng.createSimulation('zero_n_one_n', '0011')).verdict, 'ACCEPT');
  assert.strictEqual(eng.runToCompletion(eng.createSimulation('zero_n_one_n', '')).verdict, 'ACCEPT');
  assert.strictEqual(eng.runToCompletion(eng.createSimulation('zero_n_one_n', '001')).verdict, 'REJECT');
  assert.strictEqual(eng.runToCompletion(eng.createSimulation('zero_n_one_n', '0101')).verdict, 'REJECT');
});

// Test 5: Binary increment on "1011" produces "01100" on Tape 2 and triggers # shifts
test('binary increment on 1011 produces 01100 and triggers # shifts', () => {
  const sim = eng.runToCompletion(eng.createSimulation('binary_inc', '1011'));
  assert.strictEqual(sim.verdict, 'ACCEPT');
  const t2str = sim.tape2.filter(c => c !== eng.BLANK).join('');
  assert.strictEqual(t2str, '01100');
  assert.ok(sim.shiftsCount >= 4, `Expected >=4 # shifts, got ${sim.shiftsCount}`);
});

// Test 6: Binary increment carry overflow "111" -> "1000"
test('binary increment carry overflow 111 -> 1000', () => {
  const sim = eng.runToCompletion(eng.createSimulation('binary_inc', '111'));
  assert.strictEqual(sim.verdict, 'ACCEPT');
  const t2str = sim.tape2.filter(c => c !== eng.BLANK).join('');
  assert.strictEqual(t2str, '1000');
});

// Test 7: Packed single-tape invariant holds after every macroStep
test('packed 1-tape invariant matches 2-tape state after every macroStep', () => {
  let sim = eng.createSimulation('w_hash_w', '101#101');
  while (!sim.halted) {
    const unpacked = eng.unpackPacked(sim.packed);
    assert.deepStrictEqual(unpacked.tape1, sim.tape1);
    assert.strictEqual(unpacked.head1, sim.head1);
    assert.deepStrictEqual(unpacked.tape2, sim.tape2);
    assert.strictEqual(unpacked.head2, sim.head2);
    const dottedCount = sim.packed.filter(c => c.dotted).length;
    assert.strictEqual(dottedCount, 2, 'Exactly 2 dotted head markers must exist at step boundary');
    sim = eng.macroStep(sim);
  }
  assert.strictEqual(sim.verdict, 'ACCEPT');
});

// Test 8: Quadratic O(t^2) step growth bound verified across lengths
test('single-tape steps stay bounded by O(t(n)^2) across input lengths', () => {
  const sShort = eng.runToCompletion(eng.createSimulation('w_hash_w', '01#01'));
  const sLong = eng.runToCompletion(eng.createSimulation('w_hash_w', '01101#01101'));
  assert.strictEqual(sShort.verdict, 'ACCEPT');
  assert.strictEqual(sLong.verdict, 'ACCEPT');
  // Ratio s / t grows linearly with tape length, while s / (t * (n + t)) stays bounded by a small constant
  const ratioLong = sLong.singleSteps / (sLong.multiSteps * sLong.multiSteps);
  assert.ok(ratioLong < 6, `Expected s / t^2 bounded by constant, got ${ratioLong}`);
  assert.ok(sLong.singleSteps / sLong.multiSteps > sShort.singleSteps / sShort.multiSteps,
    'Cost per simulated step must increase as packed tape grows');
});

// Test 9: Micro-stepping visits READ_PASS and UPDATE_PASS cleanly
test('microStep transitions through READY -> READ_PASS -> UPDATE_PASS -> READY', () => {
  let sim = eng.createSimulation('w_hash_w', '0#0');
  assert.strictEqual(sim.phase, 'READY');
  sim = eng.microStep(sim);
  assert.strictEqual(sim.phase, 'READ_PASS');
  let sawUpdate = false;
  let guard = 0;
  while (sim.multiSteps === 0 && guard < 100) {
    sim = eng.microStep(sim);
    if (sim.phase === 'UPDATE_PASS') sawUpdate = true;
    guard++;
  }
  assert.strictEqual(sawUpdate, true);
  assert.strictEqual(sim.multiSteps, 1);
  assert.strictEqual(sim.phase, 'READY');
});

// Regression: the HTML must load engines/multitape-simulation.js before its inline UI script,
// and the global it reads must be the one the UMD wrapper sets (browser load bug).
test('HTML loads its engine before the UI script under the UMD global name', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const html = fs.readFileSync(path.join(__dirname, '..', 'multitape-simulation.html'), 'utf8');
  const tag = '<script src="engines/multitape-simulation.js"></script>';
  const tagAt = html.indexOf(tag);
  assert.ok(tagAt !== -1, 'missing ' + tag);
  assert.ok(tagAt < html.indexOf('<script>'), 'engine must load before the inline UI script');
  const src = fs.readFileSync(path.join(__dirname, 'multitape-simulation.js'), 'utf8');
  assert.ok(src.includes('root.Lab_multitapeSimulation = api'), 'UMD wrapper must set Lab_multitapeSimulation');
  assert.ok(html.includes('window.Lab_multitapeSimulation'), 'UI must read window.Lab_multitapeSimulation');
  // Evaluate the engine as a browser would (no module object) and check the global.
  const fakeSelf = {};
  new Function('self', 'module', src)(fakeSelf, undefined);
  for (const k of ['PRESETS', 'MACHINES']) assert.ok(fakeSelf.Lab_multitapeSimulation && fakeSelf.Lab_multitapeSimulation[k], 'global lacks ' + k);
});

console.log(`PASS ${passed}/${total}`);
if (passed !== total) process.exit(1);
