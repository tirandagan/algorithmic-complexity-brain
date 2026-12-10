(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_pumpingGameRegular = api;
})(typeof self !== 'undefined' ? self : this, function () {

  function isPrime(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let d = 3; d * d <= n; d += 2) {
      if (n % d === 0) return false;
    }
    return true;
  }

  function countSubstring(s, sub) {
    let c = 0;
    for (let i = 0; i + sub.length <= s.length; i++) {
      if (s.slice(i, i + sub.length) === sub) c++;
    }
    return c;
  }

  function countChar(s, ch) {
    let c = 0;
    for (let i = 0; i < s.length; i++) if (s[i] === ch) c++;
    return c;
  }

  function isBinary(s) {
    return /^[01]*$/.test(s);
  }

  // Minimal 5-state DFA for equal-01-10 (L04 Slide 15)
  function findEqual0110DfaCycle(s, p) {
    // States: START, S0_0, S0_1, S1_1, S1_0
    let state = 'START';
    const seen = new Map();
    seen.set(state, 0);
    const limit = Math.min(p, s.length);
    for (let idx = 0; idx < limit; idx++) {
      const ch = s[idx];
      if (state === 'START') state = ch === '0' ? 'S0_0' : 'S1_1';
      else if (state === 'S0_0' || state === 'S0_1') state = ch === '0' ? 'S0_0' : 'S0_1';
      else state = ch === '0' ? 'S1_0' : 'S1_1';
      const pos = idx + 1;
      if (seen.has(state)) {
        const j = seen.get(state);
        return {
          x: s.slice(0, j),
          y: s.slice(j, pos),
          z: s.slice(pos),
          dfaLoopState: state
        };
      }
      seen.set(state, pos);
    }
    return null;
  }

  const PRESETS = [
    {
      id: '0n1n',
      name: '{ 0ⁿ1ⁿ : n ≥ 0 }',
      alphabet: ['0', '1'],
      isRegular: false,
      defaultP: 4,
      minP: 2,
      description: 'Classic non-regular language requiring unbounded counting of 0s and 1s (L04 Slide 21).',
      suggestions: p => [
        { label: `0^${p} 1^${p} (winning)`, value: '0'.repeat(p) + '1'.repeat(p) },
        { label: `0^${Math.ceil(p / 2)} 1^${Math.ceil(p / 2)} (risky!)`, value: '0'.repeat(Math.ceil(p / 2)) + '1'.repeat(Math.ceil(p / 2)) }
      ],
      member(s) {
        if (!isBinary(s)) return false;
        const m = s.match(/^(0*)(1*)$/);
        if (!m) return false;
        return m[1].length === m[2].length;
      },
      explainMember(s) {
        if (!isBinary(s)) return 'Contains symbols outside {0, 1}.';
        const m = s.match(/^(0*)(1*)$/);
        if (!m) return 'Not of the form 0*1* (a 0 appears after a 1).';
        const n0 = m[1].length, n1 = m[2].length;
        return n0 === n1
          ? `0^${n0} 1^${n1} has equal numbers of 0s and 1s (${n0} = ${n1}).`
          : `0^${n0} 1^${n1} has ${n0} zeros vs ${n1} ones (${n0} ≠ ${n1}).`;
      }
    },
    {
      id: '0i1j-gt',
      name: '{ 0ⁱ1ʲ : i > j ≥ 0 }',
      alphabet: ['0', '1'],
      isRegular: false,
      defaultP: 4,
      minP: 2,
      description: 'Non-regular language where pumping UP fails—you must pump DOWN with i = 0! (L04 Slide 22).',
      suggestions: p => [
        { label: `0^${p + 1} 1^${p} (needs i = 0)`, value: '0'.repeat(p + 1) + '1'.repeat(p) },
        { label: `0^${p + 2} 1^${p} (harder: y=0 survives i=0!)`, value: '0'.repeat(p + 2) + '1'.repeat(p) }
      ],
      member(s) {
        if (!isBinary(s)) return false;
        const m = s.match(/^(0*)(1*)$/);
        if (!m) return false;
        return m[1].length > m[2].length;
      },
      explainMember(s) {
        if (!isBinary(s)) return 'Contains symbols outside {0, 1}.';
        const m = s.match(/^(0*)(1*)$/);
        if (!m) return 'Not of the form 0*1*.';
        const n0 = m[1].length, n1 = m[2].length;
        return n0 > n1
          ? `0^${n0} 1^${n1} satisfies ${n0} > ${n1}.`
          : `0^${n0} 1^${n1} violates i > j (${n0} ≤ ${n1}).`;
      }
    },
    {
      id: 'primes',
      name: '{ 0ⁿ : n is prime }',
      alphabet: ['0'],
      isRegular: false,
      defaultP: 5,
      minP: 2,
      description: 'Unary primes (L04 Slide 23): i = 2 can still be prime! Use i = 1 + m to force length m(1 + |y|).',
      suggestions: p => {
        let m = Math.max(p, 2);
        while (!isPrime(m)) m++;
        let m2 = m + 1;
        while (!isPrime(m2)) m2++;
        return [
          { label: `0^${m} (smallest prime ≥ p)`, value: '0'.repeat(m) },
          { label: `0^${m2} (next prime)`, value: '0'.repeat(m2) }
        ];
      },
      member(s) {
        if (!/^0*$/.test(s)) return false;
        return isPrime(s.length);
      },
      explainMember(s) {
        if (!/^0*$/.test(s)) return 'Contains symbols outside {0}.';
        const n = s.length;
        return isPrime(n)
          ? `Length ${n} is prime.`
          : `Length ${n} is NOT prime${n >= 4 ? ' (composite)' : ''}.`;
      }
    },
    {
      id: 'equal-0-1',
      name: '{ w ∈ {0,1}* : #₀(w) = #₁(w) }',
      alphabet: ['0', '1'],
      isRegular: false,
      defaultP: 4,
      minP: 2,
      description: 'Non-regular balanced binary strings. Trap: picking (01)^p lets the adversary choose y = 01 and survive forever!',
      suggestions: p => [
        { label: `0^${p} 1^${p} (winning)`, value: '0'.repeat(p) + '1'.repeat(p) },
        { label: `(01)^${p} (TRAP: adversary wins!)`, value: '01'.repeat(p) }
      ],
      member(s) {
        if (!isBinary(s)) return false;
        return countChar(s, '0') === countChar(s, '1');
      },
      explainMember(s) {
        if (!isBinary(s)) return 'Contains symbols outside {0, 1}.';
        const n0 = countChar(s, '0'), n1 = countChar(s, '1');
        return n0 === n1
          ? `Has ${n0} zeros and ${n1} ones (balanced).`
          : `Has ${n0} zeros and ${n1} ones (${n0} ≠ ${n1}).`;
      }
    },
    {
      id: 'equal-01-10',
      name: '{ w ∈ {0,1}* : #₀₁(w) = #₁₀(w) } [REGULAR!]',
      alphabet: ['0', '1'],
      isRegular: true,
      defaultP: 5,
      minP: 5,
      description: 'SURPRISE: This language IS REGULAR (5-state DFA, L04 Slide 15)! No matter what s you pick (|s| ≥ 5), the adversary always finds a DFA cycle that survives EVERY i ≥ 0.',
      suggestions: p => [
        { label: `0^${p} 1^${p} 0 (try to break it!)`, value: '0'.repeat(p) + '1'.repeat(p) + '0' },
        { label: `0101010 (alternating)`, value: '0101010' },
        { label: `100001 (starts & ends in 1)`, value: '100001' }
      ],
      member(s) {
        if (!isBinary(s)) return false;
        return countSubstring(s, '01') === countSubstring(s, '10');
      },
      explainMember(s) {
        if (!isBinary(s)) return 'Contains symbols outside {0, 1}.';
        const c01 = countSubstring(s, '01');
        const c10 = countSubstring(s, '10');
        return c01 === c10
          ? `Contains ${c01} occurrences of "01" and ${c10} of "10" (equal — starts & ends with same bit!).`
          : `Contains ${c01} occurrences of "01" vs ${c10} of "10" (unequal).`;
      }
    }
  ];

  function getPreset(id) {
    return PRESETS.find(p => p.id === id) || PRESETS[0];
  }

  function validateCandidateString(langId, s, p) {
    const lang = getPreset(langId);
    if (typeof s !== 'string') return { ok: false, error: 'String must be text.' };
    if (s.length < p) {
      return { ok: false, error: `String length |s| = ${s.length} is smaller than p = ${p}. Choose a string of length ≥ ${p}.` };
    }
    if (!lang.member(s)) {
      return { ok: false, error: `String "${s}" is NOT in ${lang.name}. (${lang.explainMember(s)})` };
    }
    return { ok: true, error: null };
  }

  function pump(split, i) {
    if (!Number.isInteger(i) || i < 0) throw new Error('Pump count i must be a nonnegative integer.');
    return split.x + split.y.repeat(i) + split.z;
  }

  function enumerateValidSplits(s, p) {
    const maxXY = Math.min(p, s.length);
    const splits = [];
    for (let endXY = 1; endXY <= maxXY; endXY++) {
      for (let startY = 0; startY < endXY; startY++) {
        splits.push({
          x: s.slice(0, startY),
          y: s.slice(startY, endXY),
          z: s.slice(endXY)
        });
      }
    }
    return splits;
  }

  function adversaryPickSplit(langId, s, p) {
    const lang = getPreset(langId);
    const check = validateCandidateString(langId, s, p);
    if (!check.ok) throw new Error(check.error);

    // If the language is regular (equal-01-10) and p >= 5, pick the genuine DFA cycle!
    if (lang.id === 'equal-01-10' && p >= 5) {
      const cyc = findEqual0110DfaCycle(s, p);
      if (cyc) {
        return {
          x: cyc.x,
          y: cyc.y,
          z: cyc.z,
          unbeatable: true,
          reason: `Because this language is REGULAR (5-state DFA), the adversary reads s in the DFA, detects the repeated state ${cyc.dfaLoopState} within the first ${p} transitions, and picks its loop y = "${cyc.y}". Every pump xyⁱz stays in L!`
        };
      }
    }

    const splits = enumerateValidSplits(s, p);
    const maxCheckI = Math.max(20, s.length + 3);
    let best = null;
    let bestScore = -1;

    for (const sp of splits) {
      let survivesAll = true;
      let surviveCount = 0;
      let survives0 = false;
      let survives2 = false;
      for (let i = 0; i <= maxCheckI; i++) {
        const ok = lang.member(pump(sp, i));
        if (ok) {
          surviveCount++;
          if (i === 0) survives0 = true;
          if (i === 2) survives2 = true;
        } else {
          survivesAll = false;
        }
      }
      // Score splits so the adversary is maximally tough:
      // 1) Survives ALL sampled i (true escape!) -> huge bonus
      // 2) Otherwise maximize total surviving i, preferring splits that survive i=2 (forcing learner to think!)
      const score = (survivesAll ? 100000 : 0) + surviveCount * 100 + (survives2 ? 50 : 0) + (survives0 ? 10 : 0) - sp.y.length;
      if (score > bestScore) {
        bestScore = score;
        best = {
          x: sp.x,
          y: sp.y,
          z: sp.z,
          unbeatable: survivesAll,
          surviveCount,
          survives0,
          survives2
        };
      }
    }

    let reason;
    if (best.unbeatable) {
      reason = `Adversary found an unbeatable split! With x = "${best.x || 'ε'}", y = "${best.y}", z = "${best.z || 'ε'}", every pumped string xyⁱz stays in ${lang.name}. Your choice of s allowed the adversary to escape!`;
    } else if (best.survives2 && !best.survives0) {
      reason = `Adversary chose x = "${best.x || 'ε'}", y = "${best.y}", z = "${best.z || 'ε'}" (|xy| = ${best.x.length + best.y.length} ≤ ${p}, |y| = ${best.y.length} > 0). Hint: pumping UP with i = 2 still stays in L—try another i!`;
    } else {
      reason = `Adversary chose x = "${best.x || 'ε'}", y = "${best.y}", z = "${best.z || 'ε'}" (|xy| = ${best.x.length + best.y.length} ≤ ${p}, |y| = ${best.y.length} > 0). Pick a pump count i ≥ 0 to kick xyⁱz out of L!`;
    }

    return {
      x: best.x,
      y: best.y,
      z: best.z,
      unbeatable: best.unbeatable,
      reason
    };
  }

  function evaluatePump(langId, split, i) {
    const lang = getPreset(langId);
    const pumped = pump(split, i);
    const inLang = lang.member(pumped);
    const detail = lang.explainMember(pumped);
    if (!inLang) {
      return {
        pumped,
        inLanguage: false,
        winner: 'learner',
        explanation: `YOU WIN THIS ROUND! For i = ${i}, xy^${i}z = "${pumped || 'ε'}" ∉ L. ${detail} Because this split broke Pumping Lemma Condition 1, if you defeat EVERY legal split of s, L cannot be regular.`
      };
    }
    return {
      pumped,
      inLanguage: true,
      winner: 'adversary',
      explanation: `Adversary survives i = ${i}: xy^${i}z = "${pumped || 'ε'}" ∈ L. ${detail} ${lang.isRegular ? 'Because L IS regular, the adversary survives EVERY i ≥ 0!' : 'Try a different pump count i (remember i = 0 or a larger i), or pick a stronger string s!'}`
    };
  }

  return {
    PRESETS,
    getPreset,
    isPrime,
    validateCandidateString,
    enumerateValidSplits,
    adversaryPickSplit,
    pump,
    evaluatePump
  };
});
