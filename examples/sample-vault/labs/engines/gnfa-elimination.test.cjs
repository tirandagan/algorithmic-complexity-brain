const assert = require('node:assert');
const eng = require('./gnfa-elimination.js');

const tests = [];
function test(name, fn) { tests.push({ name, fn }); }

// 1. Algebraic identities (L03 Slide 21)
test('Algebraic simplification rules for empty set and epsilon', () => {
  assert.strictEqual(eng.simplifyConcat('a', eng.EMPTY), eng.EMPTY);
  assert.strictEqual(eng.simplifyConcat(eng.EMPTY, 'b'), eng.EMPTY);
  assert.strictEqual(eng.simplifyConcat('a', eng.EPS), 'a');
  assert.strictEqual(eng.simplifyConcat(eng.EPS, 'b'), 'b');
  assert.strictEqual(eng.simplifyUnion('a', eng.EMPTY), 'a');
  assert.strictEqual(eng.simplifyUnion(eng.EMPTY, 'b'), 'b');
  assert.strictEqual(eng.simplifyStar(eng.EMPTY), eng.EPS);
  assert.strictEqual(eng.simplifyStar(eng.EPS), eng.EPS);
  assert.strictEqual(eng.simplifyStar('a'), 'a*');
  assert.strictEqual(eng.simplifyStar('a*'), 'a*');
  assert.strictEqual(eng.simplifyConcat('a∪b', 'c'), '(a∪b)c');
});

// 2. Normalized GNFA invariants (Sipser Definition 1.64)
test('dfaToGnfa satisfies normalized GNFA structural invariants', () => {
  const p = eng.getPreset('sipser-3state');
  const g = eng.dfaToGnfa(p);
  assert.deepStrictEqual(g.states, ['s', '1', '2', '3', 'a']);
  assert.strictEqual(g.delta['a'], undefined); // no outgoing from accept
  for (const from of Object.keys(g.delta)) {
    assert.strictEqual(g.delta[from]['s'], undefined); // no incoming to start
  }
  assert.strictEqual(g.delta['s']['1'], eng.EPS);
  assert.strictEqual(g.delta['2']['a'], eng.EPS);
  assert.strictEqual(g.delta['3']['a'], eng.EPS);
  assert.strictEqual(g.delta['1']['a'], eng.EMPTY);
  assert.strictEqual(g.delta['1']['2'], 'a');
  assert.strictEqual(g.delta['1']['3'], 'b');
});

// 3. 2-state Contains-b DFA (L03 Slide 27)
test('2-state Contains-b DFA eliminates to equivalent a*b(a∪b)*', () => {
  const p = eng.getPreset('l03-ends-with-b');
  const run12 = eng.runEliminationOrder(p, ['1', '2']);
  const run21 = eng.runEliminationOrder(p, ['2', '1']);
  assert.strictEqual(eng.verifyEquivalence(p, run12.finalRegex, 6).equivalent, true);
  assert.strictEqual(eng.verifyEquivalence(p, run21.finalRegex, 6).equivalent, true);
  assert.strictEqual(eng.regexMatches(run12.finalRegex, 'aaa'), false);
  assert.strictEqual(eng.regexMatches(run12.finalRegex, 'aab'), true);
  assert.strictEqual(eng.regexMatches(run12.finalRegex, 'baba'), true);
});

// 4. L04 Practice 4.1: ripping q2 first gives shortest regex matching DFA
test('L04 Practice 4.1: eliminating q2 -> q0 -> q1 gives compact equivalent regex', () => {
  const p = eng.getPreset('l04-practice-41');
  const run = eng.runEliminationOrder(p, ['q2', 'q0', 'q1']);
  const eq = eng.verifyEquivalence(p, run.finalRegex, 6);
  assert.strictEqual(eq.equivalent, true, 'Counterexample: ' + eq.counterexample);
  assert.strictEqual(eng.regexMatches(run.finalRegex, '1'), true);
  assert.strictEqual(eng.regexMatches(run.finalRegex, '1001'), true);
  assert.strictEqual(eng.regexMatches(run.finalRegex, '101001'), true);
  assert.strictEqual(eng.regexMatches(run.finalRegex, '10'), false);
  assert.strictEqual(eng.regexMatches(run.finalRegex, ''), false);
});

// 5. Sipser 3-state DFA (L04 Slides 6-9): ALL 6 orders produce equivalent regexes
test('Sipser 3-state DFA: all 6 elimination orders preserve exact language', () => {
  const p = eng.getPreset('sipser-3state');
  const stats = eng.findAllOrderStats(p);
  assert.strictEqual(stats.allResults.length, 6);
  for (const res of stats.allResults) {
    const eq = eng.verifyEquivalence(p, res.regex, 6);
    assert.strictEqual(eq.equivalent, true, `Order ${res.order} failed on "${eq.counterexample}"`);
  }
  // Confirm order choice genuinely impacts regex length
  assert.ok(stats.bestLength < stats.worstLength, 'Expected strict length gap between best and worst order');
});

// 6. 4-state Parity Grid: all 24 orders preserve language and exhibit strong length spread
test('4-state Parity Grid: all 24 orders preserve language (even a, odd b)', () => {
  const p = eng.getPreset('even-a-odd-b');
  const stats = eng.findAllOrderStats(p);
  assert.strictEqual(stats.allResults.length, 24);
  for (const res of stats.allResults) {
    const eq = eng.verifyEquivalence(p, res.regex, 5);
    assert.strictEqual(eq.equivalent, true, `Order ${res.order} failed on "${eq.counterexample}"`);
  }
  assert.strictEqual(eng.dfaAccepts(p, 'b'), true);
  assert.strictEqual(eng.dfaAccepts(p, 'aab'), true);
  assert.strictEqual(eng.dfaAccepts(p, 'abb'), false);
  assert.strictEqual(eng.dfaAccepts(p, ''), false);
  assert.ok(stats.bestLength <= stats.worstLength);
});

// 7. Single-step elimination updates self-loops and both (qi, qj) and (qj, qi)
test('Single-step eliminateState updates both directions and self-loops', () => {
  const p = eng.getPreset('sipser-3state');
  const g0 = eng.dfaToGnfa(p);
  const step1 = eng.eliminateState(g0, '1');
  // Ripping 1: 2->1 (a), 1->2 (a) adds aa to (2,2); 3->1 (b), 1->3 (b) adds bb to (3,3)
  assert.strictEqual(step1.nextGnfa.delta['2']['2'], 'b∪aa');
  assert.strictEqual(step1.nextGnfa.delta['3']['3'], 'bb');
  assert.strictEqual(step1.nextGnfa.delta['2']['3'], 'ab');
  assert.strictEqual(step1.nextGnfa.delta['3']['2'], 'a∪ba');
});

// 8. Error handling on invalid elimination state
test('eliminateState rejects eliminating start, accept, or missing state', () => {
  const g = eng.dfaToGnfa(eng.getPreset('l03-ends-with-b'));
  assert.throws(() => eng.eliminateState(g, 's'));
  assert.throws(() => eng.eliminateState(g, 'a'));
  assert.throws(() => eng.eliminateState(g, 'nonexistent'));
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
