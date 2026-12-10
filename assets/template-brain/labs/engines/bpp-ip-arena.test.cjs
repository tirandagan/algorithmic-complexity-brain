const assert = require('node:assert');
const eng = require('./bpp-ip-arena.js');

const close = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' expected ' + b + ' got ' + a);

const tests = [
  ['Amplification: eps = 1/3, k = 3 gives exactly 7/27', () => {
    const r = eng.majorityErrorExact(1, 3, 3);
    assert.strictEqual(r.num, 7n);
    assert.strictEqual(r.den, 27n);
    close(eng.majorityError(1 / 3, 3), 7 / 27, 1e-12);
  }],
  ['Amplification: eps = 1/3, k = 5 gives 17/81 (= 51/243 reduced)', () => {
    const r = eng.majorityErrorExact(1, 3, 5);
    assert.strictEqual(r.num, 17n);
    assert.strictEqual(r.den, 81n);
    close(eng.majorityError(1 / 3, 5), 17 / 81, 1e-12);
  }],
  ['Amplification: k = 1 returns eps itself; eps = 1/4, k = 3 gives 10/64 = 5/32', () => {
    const r1 = eng.majorityErrorExact(1, 4, 1);
    assert.deepStrictEqual([r1.num, r1.den], [1n, 4n]);
    // wrong >= 2 of 3: 3 * (1/4)^2 * (3/4) + (1/4)^3 = 9/64 + 1/64 = 10/64
    const r3 = eng.majorityErrorExact(1, 4, 3);
    assert.deepStrictEqual([r3.num, r3.den], [5n, 32n]);
  }],
  ['Edge case: even k counts a tie as an error (eps = 1/3, k = 2 gives 5/9)', () => {
    const r = eng.majorityErrorExact(1, 3, 2);
    assert.deepStrictEqual([r.num, r.den], [5n, 9n]);
  }],
  ['Edge case: eps = 1/2 cannot be amplified (odd k gives exactly 1/2)', () => {
    for (const k of [1, 3, 11, 51]) {
      const r = eng.majorityErrorExact(1, 2, k);
      assert.deepStrictEqual([r.num, r.den], [1n, 2n], 'k=' + k);
    }
  }],
  ['Distribution sums to 1 and floats agree with exact fractions', () => {
    for (const [p, q, k] of [[1, 3, 9], [2, 5, 13], [1, 10, 21]]) {
      const d = eng.wrongCountDistribution(p / q, k);
      close(d.reduce((a, b) => a + b, 0), 1, 1e-12, 'sum');
      const ex = eng.majorityErrorExact(p, q, k);
      close(eng.majorityError(p / q, k), Number(ex.num) / Number(ex.den), 1e-12, 'p/q=' + p + '/' + q);
    }
  }],
  ['Bounds: exact <= Sipser counting bound <= Chernoff-Hoeffding bound', () => {
    for (const eps of [0.05, 0.2, 1 / 3, 0.4, 0.45, 0.49]) {
      for (const k of [1, 3, 7, 25, 101, 401]) {
        const ex = eng.majorityError(eps, k), sb = eng.sipserBound(eps, k), cb = eng.chernoffBound(eps, k);
        assert.ok(ex <= sb + 1e-12, 'exact <= sipser at ' + eps + ',' + k);
        assert.ok(sb <= cb + 1e-12, 'sipser <= chernoff at ' + eps + ',' + k);
      }
    }
  }],
  ['Error falls as odd k grows (eps < 1/2)', () => {
    let prev = 1;
    for (let k = 1; k <= 61; k += 2) {
      const e = eng.majorityError(0.3, k);
      assert.ok(e < prev, 'k=' + k);
      prev = e;
    }
  }],
  ['minRuns: eps = 1/3 needs k = 47 for error <= 1%; bounds ask for more', () => {
    assert.strictEqual(eng.minRuns(1 / 3, 0.01), 47);
    assert.strictEqual(eng.minRuns(1 / 3, 0.01, 'sipser'), 79);
    assert.ok(eng.minRuns(1 / 3, 0.01, 'chernoff') >= 79);
    assert.strictEqual(eng.minRuns(0.45, 0.1), 163);
  }],
  ['Simulation: empirical majority error is near the exact value', () => {
    const rng = eng.makeRng(601);
    const emp = eng.empiricalMajorityError(1 / 3, 3, 20000, rng);
    close(emp, 7 / 27, 0.015, 'empirical');
  }],
  ['Isomorphism: every preset is classified correctly', () => {
    for (const [key, p] of Object.entries(eng.PRESETS)) {
      assert.strictEqual(eng.areIsomorphic(p.G, p.H), p.isomorphic, key);
    }
  }],
  ['Isomorphism: the returned permutation really maps G onto H', () => {
    for (const key of ['pentagram', 'p4relabeled', 'c6relabeled']) {
      const p = eng.PRESETS[key];
      const perm = eng.findIsomorphism(p.G, p.H);
      assert.ok(perm, key);
      assert.ok(eng.sameGraph(eng.permuteGraph(p.G, perm), p.H), key);
    }
  }],
  ['Isomorphism: same degree sequence is not enough (C6 vs two triangles, prism vs K3,3)', () => {
    for (const key of ['c6twoTriangles', 'prismK33']) {
      const p = eng.PRESETS[key];
      assert.strictEqual(eng.degrees(p.G).slice().sort().join(), eng.degrees(p.H).slice().sort().join(), key);
      assert.strictEqual(eng.findIsomorphism(p.G, p.H), null, key);
    }
  }],
  ['Verifier: K is a relabeling of the secretly chosen graph', () => {
    const rng = eng.makeRng(7);
    const p = eng.PRESETS.prismK33;
    for (let i = 0; i < 50; i++) {
      const ch = eng.verifierChallenge(p.G, p.H, rng);
      assert.ok(eng.areIsomorphic(ch.K, ch.coin === 'G' ? p.G : p.H));
      assert.ok(!eng.areIsomorphic(ch.K, ch.coin === 'G' ? p.H : p.G));
      assert.ok(eng.sameGraph(ch.K, eng.permuteGraph(ch.coin === 'G' ? p.G : p.H, ch.perm)));
    }
  }],
  ['Verifier decision: accept iff every answer matches the secret coin', () => {
    assert.strictEqual(eng.verifierDecision([{ coin: 'G', answer: 'G' }, { coin: 'H', answer: 'H' }]), true);
    assert.strictEqual(eng.verifierDecision([{ coin: 'G', answer: 'G' }, { coin: 'H', answer: 'G' }]), false);
    assert.strictEqual(eng.verifierDecision([]), false);
  }],
  ['Completeness: honest prover on non-isomorphic pairs is accepted every time', () => {
    const rng = eng.makeRng(2026);
    for (const key of ['p4star', 'c6twoTriangles', 'prismK33']) {
      const p = eng.PRESETS[key];
      assert.strictEqual(eng.acceptanceRate(p.G, p.H, 3, 'honest', 300, rng), 1, key);
      assert.strictEqual(eng.predictedAcceptance(p.G, p.H, 3, 'honest'), 1, key);
    }
  }],
  ['Soundness: on isomorphic pairs any prover is accepted about 2^-r of the time', () => {
    const rng = eng.makeRng(1985);
    const p = eng.PRESETS.pentagram;
    for (const s of ['honest', 'alwaysG', 'random']) {
      const rate = eng.acceptanceRate(p.G, p.H, 2, s, 6000, rng);
      close(rate, 0.25, 0.03, s);
      assert.strictEqual(eng.predictedAcceptance(p.G, p.H, 2, s), 0.25);
      assert.ok(rate < 1 / 3, s + ' below the 1/3 soundness threshold');
    }
  }],
  ['Weak prover on a non-isomorphic pair: guessing also gives about 2^-r', () => {
    const rng = eng.makeRng(42);
    const p = eng.PRESETS.p4star;
    close(eng.acceptanceRate(p.G, p.H, 3, 'random', 8000, rng), 0.125, 0.02, 'random');
  }]
];

let passed = 0;
for (const [name, fn] of tests) {
  try {
    fn();
    passed++;
  } catch (err) {
    console.error('FAIL:', name, '-', err.message);
  }
}
console.log('PASS ' + passed + '/' + tests.length);
process.exit(passed === tests.length ? 0 : 1);
