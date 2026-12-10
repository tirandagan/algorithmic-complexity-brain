'use strict';

const assert = require('node:assert');
const eng = require('./quine-builder.js');

const tests = [];
function test(name, fn) {
  tests.push({ name, fn });
}

// Dossier Test Input 1: Circular definition trap (A -> B -> A)
test('Circular definition A=P(<B>), B=P(<A>) is rejected with cycle', () => {
  const res = eng.buildSelf({ mode: 'circular' });
  assert.strictEqual(res.ok, false);
  assert.strictEqual(res.deps.acyclic, false);
  assert.ok(Array.isArray(res.deps.cycle) && res.deps.cycle.length >= 3);
  assert.match(res.error, /Circular dependency/i);
});

// Dossier Test Input 2: Valid SELF = AB construction
test('Valid SELF = AB compiles acyclically and outputs <SELF> verbatim', () => {
  const res = eng.buildSelf({ mode: 'quine', bLabel: 'standard', input: 'ignored-input' });
  assert.strictEqual(res.ok, true);
  assert.strictEqual(res.deps.acyclic, true);
  assert.deepStrictEqual(res.deps.order, ['B', 'A', 'SELF']);
  assert.strictEqual(res.computedA, res.aCode);
  assert.strictEqual(res.output, res.selfCode);
  assert.strictEqual(res.isExactQuine, true);
  assert.strictEqual(res.steps.length, 4);
});

// Changing B automatically changes A = P_<B> and preserves exact quine property
test('Editing Stage B automatically updates Stage A and keeps SELF an exact quine', () => {
  const r1 = eng.buildSelf({ mode: 'quine', bLabel: 'v1' });
  const r2 = eng.buildSelf({ mode: 'quine', bLabel: 'v2-custom-tag' });
  assert.notStrictEqual(r1.bCode, r2.bCode);
  assert.notStrictEqual(r1.aCode, r2.aCode);
  assert.notStrictEqual(r1.selfCode, r2.selfCode);
  assert.strictEqual(r1.isExactQuine, true);
  assert.strictEqual(r2.isExactQuine, true);
  assert.ok(r2.aCode.includes('v2-custom-tag'));
});

// Double quine SELF2 (Practice Problem 11.1)
test('SELF2 outputs <SELF2>#<SELF2>', () => {
  const res = eng.buildSelf({ mode: 'double', bLabel: 'dup' });
  assert.strictEqual(res.ok, true);
  assert.strictEqual(res.isDoubleQuine, true);
  assert.strictEqual(res.output, res.selfCode + '#' + res.selfCode);
});

// General Recursion Theorem R = ABT (length + input)
test('General Recursion Theorem R = ABT matches T(<R>, w) identically', () => {
  const res = eng.buildRecursionMachine({ preset: 'length-and-input', w: 'hello' });
  assert.strictEqual(res.ok, true);
  assert.strictEqual(res.deps.acyclic, true);
  assert.strictEqual(res.rMatchesAssembled, true);
  assert.strictEqual(res.matchesExternalT, true);
  assert.ok(res.output.includes('len(<R>)=' + res.rCode.length));
  assert.ok(res.output.includes('"hello"'));
  assert.strictEqual(res.steps.length, 5);
});

// Fixed-Point Theorem: semantic equivalence without syntactic equality
test('Fixed-Point preset demonstrates L(R) = L(f(<R>)) with <R> != f(<R>)', () => {
  const res = eng.buildRecursionMachine({ preset: 'fixed-point', w: '0101' });
  assert.strictEqual(res.ok, true);
  assert.strictEqual(res.matchesExternalT, true);
  assert.notStrictEqual(res.rCode, res.extra.transformedCode);
  assert.ok(res.extra.transformedCode.length > res.rCode.length);
});

// Dossier Test Input 3: REGULAR_TM sabotage with mock oracle H (both verdicts)
test('REGULAR_TM sabotage produces contradiction for both H(<D>)=ACCEPT and REJECT', () => {
  const accCase = eng.buildRecursionMachine({ preset: 'regular-sabotage', w: '0011', oracleVerdict: 'ACCEPT' });
  assert.strictEqual(accCase.extra.contradiction, true);
  assert.strictEqual(accCase.output, 'ACCEPT'); // 0011 is in 0^n 1^n

  const accCaseBad = eng.buildRecursionMachine({ preset: 'regular-sabotage', w: '001', oracleVerdict: 'ACCEPT' });
  assert.strictEqual(accCaseBad.extra.contradiction, true);
  assert.strictEqual(accCaseBad.output, 'REJECT'); // 001 is NOT in 0^n 1^n

  const rejCase = eng.buildRecursionMachine({ preset: 'regular-sabotage', w: '001', oracleVerdict: 'REJECT' });
  assert.strictEqual(rejCase.extra.contradiction, true);
  assert.strictEqual(rejCase.output, 'ACCEPT'); // D accepts Sigma*
});

// Working JavaScript quines verify bit-for-bit
test('Both built-in JavaScript quines execute and output their own exact source', () => {
  const quines = eng.getWorkingJsQuines();
  assert.ok(quines.length >= 2);
  for (const qItem of quines) {
    const v = eng.verifyJsQuine(qItem.source);
    assert.strictEqual(v.ok, true, 'Failed to run ' + qItem.id + ': ' + v.error);
    assert.strictEqual(v.isQuine, true, 'Not a quine: ' + qItem.id + '\nSRC: ' + v.source + '\nOUT: ' + v.output);
  }
});

// Non-quine JS expression is properly detected as false
test('Non-quine JS expression returns isQuine === false', () => {
  const v = eng.verifyJsQuine('"hello world"');
  assert.strictEqual(v.ok, true);
  assert.strictEqual(v.isQuine, false);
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
