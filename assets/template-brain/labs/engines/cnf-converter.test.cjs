'use strict';

const assert = require('node:assert');
const eng = require('./cnf-converter.js');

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

// Test 1: Dossier Test 1 — Bhatt Slide 27 grammar (even number of 0s)
test('Bhatt Slide 27 grammar converts to valid CNF and preserves language up to length 8', () => {
  const orig = eng.parseCFG('X -> YXY | Y | eps\nY -> 00 | eps');
  const res = eng.convertToCNF(orig);
  assert.strictEqual(res.steps.length, 6);
  assert.strictEqual(res.isCNF, true);
  assert.strictEqual(eng.validateCNF(res.finalCNF).isCNF, true);

  const ver = eng.verifyLanguageEquivalence(orig, res.finalCNF, 8);
  assert.strictEqual(ver.equivalent, true);
  assert.deepStrictEqual(ver.acceptedStrings, ['ε', '00', '0000', '000000', '00000000']);
});

// Test 2: Dossier Test 2 — Subtle CNF violation (start variable on RHS)
test('validateCNF catches start variable S on RHS of A -> S A', () => {
  const g = eng.parseCFG('S -> A A | eps\nA -> S A | a');
  const val = eng.validateCNF(g);
  assert.strictEqual(val.isCNF, false);
  assert.ok(val.violations.some((v) => v.kind === 'start-on-rhs'));
});

// Test 3: Sipser Ex 2.14 (S -> ASA | aB, A -> B | S, B -> b | eps)
test('Sipser Ex 2.14 converts to valid CNF and matches original language via Earley vs CYK', () => {
  const orig = eng.parseCFG('S -> A S A | a B\nA -> B | S\nB -> b | eps');
  const res = eng.convertToCNF(orig);
  assert.strictEqual(res.isCNF, true);
  const ver = eng.verifyLanguageEquivalence(orig, res.finalCNF, 5);
  assert.strictEqual(ver.equivalent, true);
  assert.strictEqual(eng.cykParse(res.finalCNF, '').accepted, false);
  assert.strictEqual(eng.cykParse(res.finalCNF, 'a').accepted, true);
  assert.strictEqual(eng.cykParse(res.finalCNF, 'ab').accepted, true);
  assert.strictEqual(eng.cykParse(res.finalCNF, 'bab').accepted, true);
  assert.strictEqual(eng.cykParse(res.finalCNF, 'bbb').accepted, false);
});

// Test 4: Unit-rule cycles (A -> B, B -> A) do not infinite-loop
test('Unit-rule cycle terminates and preserves language', () => {
  const orig = eng.parseCFG('S -> A\nA -> B | a\nB -> A | b');
  const res = eng.convertToCNF(orig);
  assert.strictEqual(res.isCNF, true);
  const ver = eng.verifyLanguageEquivalence(orig, res.finalCNF, 4);
  assert.strictEqual(ver.equivalent, true);
  assert.deepStrictEqual(ver.acceptedStrings.sort(), ['a', 'b']);
});

// Test 5: Balanced a^n b^n (n >= 0) with CYK parse tree recovery
test('a^n b^n converts to CNF and produces valid CYK parse tree for aabb', () => {
  const orig = eng.parseCFG('S -> a S b | eps');
  const res = eng.convertToCNF(orig);
  assert.strictEqual(res.isCNF, true);
  const ver = eng.verifyLanguageEquivalence(orig, res.finalCNF, 6);
  assert.strictEqual(ver.equivalent, true);
  const parse = eng.cykParse(res.finalCNF, 'aabb');
  assert.strictEqual(parse.accepted, true);
  assert.ok(parse.tree !== null);
  assert.strictEqual(parse.tree.sym, res.finalCNF.start);
  assert.strictEqual(eng.cykParse(res.finalCNF, 'aab').accepted, false);
});

// Test 6: Binary palindromes (multi-character long rules + epsilon)
test('Binary palindromes convert to CNF and verify up to length 5', () => {
  const orig = eng.parseCFG('S -> 0 S 0 | 1 S 1 | 0 | 1 | eps');
  const res = eng.convertToCNF(orig);
  assert.strictEqual(res.isCNF, true);
  const ver = eng.verifyLanguageEquivalence(orig, res.finalCNF, 5);
  assert.strictEqual(ver.equivalent, true);
  assert.strictEqual(eng.cykParse(res.finalCNF, '0110').accepted, true);
  assert.strictEqual(eng.cykParse(res.finalCNF, '0101').accepted, false);
});

// Test 7: Edge case — epsilon-only language S -> eps
test('Epsilon-only grammar stays valid CNF accepting only empty string', () => {
  const orig = eng.parseCFG('S -> eps');
  const res = eng.convertToCNF(orig);
  assert.strictEqual(res.isCNF, true);
  assert.strictEqual(eng.cykParse(res.finalCNF, '').accepted, true);
  assert.strictEqual(eng.cykParse(res.finalCNF, 'a').accepted, false);
});

// Test 8: All built-in presets pass strict CNF validation and language equivalence
test('All built-in presets convert cleanly and pass equivalence verification', () => {
  assert.ok(eng.PRESETS.length >= 3);
  for (const preset of eng.PRESETS) {
    const orig = eng.parseCFG(preset.grammar);
    const res = eng.convertToCNF(orig);
    assert.strictEqual(res.isCNF, true, `Preset ${preset.id} not in CNF`);
    const ver = eng.verifyLanguageEquivalence(orig, res.finalCNF, 4);
    assert.strictEqual(ver.equivalent, true, `Preset ${preset.id} language mismatch`);
  }
});

if (passed === total) {
  console.log(`PASS ${passed}/${total}`);
  process.exit(0);
} else {
  console.error(`FAIL ${passed}/${total}`);
  process.exit(1);
}
