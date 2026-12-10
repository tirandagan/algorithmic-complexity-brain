(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_bppIpArena = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------------------------------------------------------------
  // Seeded random numbers (mulberry32), so tests and demos replay.
  // ---------------------------------------------------------------
  function makeRng(seed) {
    let a = (seed >>> 0) || 0x9e3779b9;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------------------------------------------------------------
  // Part 1: amplification by majority vote (Sipser Lemma 10.5).
  // M2 runs M1 k times and outputs the majority answer. M2 is wrong
  // when at least half of the k runs are wrong (a tie counts as an
  // error, as in Sipser's counting argument). Use odd k to avoid ties.
  // ---------------------------------------------------------------
  function gcdBig(a, b) {
    a = a < 0n ? -a : a; b = b < 0n ? -b : b;
    while (b) { const t = a % b; a = b; b = t; }
    return a;
  }

  function binomBig(n, r) {
    let res = 1n;
    for (let i = 1; i <= r; i++) res = (res * BigInt(n - r + i)) / BigInt(i);
    return res;
  }

  // Exact error for eps = p/q as a reduced fraction {num, den} of BigInts.
  function majorityErrorExact(p, q, k) {
    const P = BigInt(p), Q = BigInt(q), R = Q - P;
    if (P < 0n || R < 0n || k < 1) throw new Error('need 0 <= p <= q and k >= 1');
    const jmin = Math.ceil(k / 2);
    let num = 0n;
    for (let j = jmin; j <= k; j++) num += binomBig(k, j) * (P ** BigInt(j)) * (R ** BigInt(k - j));
    let den = Q ** BigInt(k);
    const g = gcdBig(num, den) || 1n;
    return { num: num / g, den: den / g };
  }

  const LOGFACT = [0];
  function logFact(n) {
    while (LOGFACT.length <= n) LOGFACT.push(LOGFACT[LOGFACT.length - 1] + Math.log(LOGFACT.length));
    return LOGFACT[n];
  }
  function logChoose(n, r) { return logFact(n) - logFact(r) - logFact(n - r); }

  // Probability that exactly j of k independent runs are wrong.
  function binomialPmf(k, j, eps) {
    if (j < 0 || j > k) return 0;
    if (eps <= 0) return j === 0 ? 1 : 0;
    if (eps >= 1) return j === k ? 1 : 0;
    return Math.exp(logChoose(k, j) + j * Math.log(eps) + (k - j) * Math.log(1 - eps));
  }

  function wrongCountDistribution(eps, k) {
    const out = [];
    for (let j = 0; j <= k; j++) out.push(binomialPmf(k, j, eps));
    return out;
  }

  // Exact majority-vote error (floating point), ties counted as errors.
  function majorityError(eps, k) {
    let s = 0;
    for (let j = Math.ceil(k / 2); j <= k; j++) s += binomialPmf(k, j, eps);
    return Math.min(1, s);
  }

  // Sipser's counting bound from the proof of Lemma 10.5:
  // at most 2^k bad sequences, each with probability <= (eps(1-eps))^(k/2).
  function sipserBound(eps, k) { return Math.pow(4 * eps * (1 - eps), k / 2); }

  // Chernoff-Hoeffding bound: Pr[#wrong >= k/2] <= exp(-2k(1/2 - eps)^2).
  function chernoffBound(eps, k) {
    const d = 0.5 - eps;
    return d <= 0 ? 1 : Math.exp(-2 * k * d * d);
  }

  // Smallest odd k (<= limit) whose error measure is <= target.
  function minRuns(eps, target, method, limit) {
    const f = method === 'sipser' ? sipserBound : method === 'chernoff' ? chernoffBound : majorityError;
    const cap = limit || 20001;
    for (let k = 1; k <= cap; k += 2) if (f(eps, k) <= target) return k;
    return null;
  }

  // One amplified decision: k runs of M1, each wrong with probability eps.
  function simulateMajority(eps, k, rng) {
    const runs = [];
    let wrong = 0;
    for (let i = 0; i < k; i++) {
      const w = rng() < eps;
      runs.push(w);
      if (w) wrong++;
    }
    return { runs, wrong, majorityWrong: wrong >= k / 2 };
  }

  function empiricalMajorityError(eps, k, trials, rng) {
    let bad = 0;
    for (let t = 0; t < trials; t++) if (simulateMajority(eps, k, rng).majorityWrong) bad++;
    return bad / trials;
  }

  // ---------------------------------------------------------------
  // Part 2: graphs and the graph non-isomorphism protocol (Sipser 10.4).
  // A graph is {n, edges: [[u, v], ...]} on vertices 0..n-1, undirected.
  // ---------------------------------------------------------------
  function edgeKey(u, v) { return u < v ? u + '-' + v : v + '-' + u; }

  function edgeSet(g) {
    const s = new Set();
    for (const [u, v] of g.edges) s.add(edgeKey(u, v));
    return s;
  }

  function sameGraph(g, h) {
    if (g.n !== h.n) return false;
    const a = edgeSet(g), b = edgeSet(h);
    if (a.size !== b.size) return false;
    for (const e of a) if (!b.has(e)) return false;
    return true;
  }

  // perm[i] = new name of vertex i.
  function permuteGraph(g, perm) {
    return { n: g.n, edges: g.edges.map(([u, v]) => { const a = perm[u], b = perm[v]; return a < b ? [a, b] : [b, a]; }) };
  }

  function degrees(g) {
    const d = new Array(g.n).fill(0);
    for (const [u, v] of g.edges) { d[u]++; d[v]++; }
    return d;
  }

  // Brute-force isomorphism test with degree pruning (fine for n <= 8).
  // Returns a permutation perm with permuteGraph(g, perm) equal to h, or null.
  function findIsomorphism(g, h) {
    if (g.n !== h.n || edgeSet(g).size !== edgeSet(h).size) return null;
    const n = g.n, dg = degrees(g), dh = degrees(h);
    const sg = dg.slice().sort().join(','), sh = dh.slice().sort().join(',');
    if (sg !== sh) return null;
    const eh = edgeSet(h);
    const perm = new Array(n).fill(-1), used = new Array(n).fill(false);
    const adjG = Array.from({ length: n }, () => []);
    for (const [u, v] of g.edges) { adjG[u].push(v); adjG[v].push(u); }
    function place(i) {
      if (i === n) return true;
      for (let c = 0; c < n; c++) {
        if (used[c] || dh[c] !== dg[i]) continue;
        let ok = true;
        for (const j of adjG[i]) if (j < i && !eh.has(edgeKey(c, perm[j]))) { ok = false; break; }
        if (!ok) continue;
        perm[i] = c; used[c] = true;
        if (place(i + 1)) return true;
        used[c] = false; perm[i] = -1;
      }
      return false;
    }
    return place(0) ? perm.slice() : null;
  }

  function areIsomorphic(g, h) { return findIsomorphism(g, h) !== null; }

  function randomPermutation(n, rng) {
    const p = [];
    for (let i = 0; i < n; i++) p.push(i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = p[i]; p[i] = p[j]; p[j] = t; }
    return p;
  }

  // Verifier's secret move: flip a fair coin, pick G or H, relabel it
  // by a uniformly random permutation, and send only K.
  function verifierChallenge(G, H, rng) {
    const coin = rng() < 0.5 ? 'G' : 'H';
    const perm = randomPermutation(G.n, rng);
    const K = permuteGraph(coin === 'G' ? G : H, perm);
    return { coin, perm, K };
  }

  const STRATEGIES = {
    honest: 'All-powerful prover (tests K against G and H, guesses only if both match)',
    alwaysG: 'Cheating prover: always answers G',
    random: 'Cheating prover: flips its own coin'
  };

  // Prover's answer to challenge K. `knows` says whether K pins down the coin.
  function proverAnswer(strategy, G, H, K, rng) {
    const isoG = areIsomorphic(K, G), isoH = areIsomorphic(K, H);
    const knows = isoG !== isoH;
    if (strategy === 'alwaysG') return { answer: 'G', knows: false, isoG, isoH };
    if (strategy === 'random') return { answer: rng() < 0.5 ? 'G' : 'H', knows: false, isoG, isoH };
    if (knows) return { answer: isoG ? 'G' : 'H', knows: true, isoG, isoH };
    return { answer: rng() < 0.5 ? 'G' : 'H', knows: false, isoG, isoH };
  }

  // Verifier's rule: accept iff the prover named the secret graph in every round.
  function verifierDecision(transcript) {
    return transcript.length > 0 && transcript.every((r) => r.answer === r.coin);
  }

  function runProtocol(G, H, rounds, strategy, rng) {
    const transcript = [];
    for (let i = 0; i < rounds; i++) {
      const ch = verifierChallenge(G, H, rng);
      const pa = proverAnswer(strategy, G, H, ch.K, rng);
      transcript.push({ coin: ch.coin, perm: ch.perm, K: ch.K, answer: pa.answer, knows: pa.knows, correct: pa.answer === ch.coin });
    }
    return { transcript, accepted: verifierDecision(transcript) };
  }

  function acceptanceRate(G, H, rounds, strategy, trials, rng) {
    let acc = 0;
    for (let t = 0; t < trials; t++) if (runProtocol(G, H, rounds, strategy, rng).accepted) acc++;
    return acc / trials;
  }

  // Theory: non-isomorphic + all-powerful prover -> 1.
  // Isomorphic -> K has the same distribution for both coins, so ANY
  // prover is right with probability exactly 1/2 per round: 2^-r.
  // The two "cheating" strategies also get 2^-r on non-isomorphic pairs.
  function predictedAcceptance(G, H, rounds, strategy) {
    if (!areIsomorphic(G, H) && strategy === 'honest') return 1;
    return Math.pow(2, -rounds);
  }

  const PRESETS = {
    p4star: {
      label: 'Path P4 vs star K1,3 (not isomorphic)',
      G: { n: 4, edges: [[0, 1], [1, 2], [2, 3]] },
      H: { n: 4, edges: [[0, 1], [0, 2], [0, 3]] },
      isomorphic: false
    },
    c6twoTriangles: {
      label: 'Hexagon C6 vs two triangles (same degrees, not isomorphic)',
      G: { n: 6, edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] },
      H: { n: 6, edges: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3]] },
      isomorphic: false
    },
    prismK33: {
      label: 'Prism vs K3,3 (both 3-regular, not isomorphic)',
      G: { n: 6, edges: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]] },
      H: { n: 6, edges: [[0, 1], [0, 3], [0, 5], [2, 1], [2, 3], [2, 5], [4, 1], [4, 3], [4, 5]] },
      isomorphic: false
    },
    pentagram: {
      label: 'Pentagon vs pentagram (isomorphic)',
      G: { n: 5, edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] },
      H: { n: 5, edges: [[0, 2], [2, 4], [4, 1], [1, 3], [3, 0]] },
      isomorphic: true
    },
    p4relabeled: {
      label: 'Path P4 vs a relabeled path (isomorphic)',
      G: { n: 4, edges: [[0, 1], [1, 2], [2, 3]] },
      H: { n: 4, edges: [[1, 3], [3, 0], [0, 2]] },
      isomorphic: true
    },
    c6relabeled: {
      label: 'Hexagon vs a scrambled hexagon (isomorphic)',
      G: { n: 6, edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] },
      H: { n: 6, edges: [[0, 2], [2, 4], [4, 1], [1, 5], [5, 3], [3, 0]] },
      isomorphic: true
    }
  };

  const AMP_PRESETS = {
    bpp: { label: 'BPP standard: eps = 1/3, k = 3', eps: 1 / 3, k: 3 },
    bpp25: { label: 'eps = 1/3, k = 25', eps: 1 / 3, k: 25 },
    edge45: { label: 'Close to 1/2: eps = 0.45, k = 101', eps: 0.45, k: 101 },
    edge49: { label: 'Very close: eps = 0.49, k = 1001', eps: 0.49, k: 1001 },
    useless: { label: 'Useless: eps = 1/2, k = 51', eps: 0.5, k: 51 }
  };

  return {
    makeRng,
    majorityErrorExact,
    binomialPmf,
    wrongCountDistribution,
    majorityError,
    sipserBound,
    chernoffBound,
    minRuns,
    simulateMajority,
    empiricalMajorityError,
    edgeSet,
    sameGraph,
    permuteGraph,
    degrees,
    findIsomorphism,
    areIsomorphic,
    randomPermutation,
    verifierChallenge,
    proverAnswer,
    verifierDecision,
    runProtocol,
    acceptanceRate,
    predictedAcceptance,
    STRATEGIES,
    PRESETS,
    AMP_PRESETS
  };
});
