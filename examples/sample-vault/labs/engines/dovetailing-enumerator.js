(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_dovetailingEnumerator = api;
})(typeof self !== 'undefined' ? self : this, function () {
  function shortlexStrings(count) {
    const out = [''];
    let idx = 0;
    while (out.length < count) {
      const base = out[idx++];
      out.push(base + '0');
      if (out.length < count) out.push(base + '1');
    }
    return out;
  }

  function displayStr(s) {
    return s === '' ? 'ε' : s;
  }

  function isPalindrome(s) {
    for (let i = 0, j = s.length - 1; i < j; i++, j--) {
      if (s[i] !== s[j]) return false;
    }
    return true;
  }

  // Each recognizer maps (str, stepNum >= 1) -> 'RUNNING' | 'ACCEPT' | 'REJECT'
  // and declares expected behavior for clear UI inspection.
  const RECOGNIZERS = {
    even_loop_odd: {
      id: 'even_loop_odd',
      label: 'Even-length strings (loops forever on odd lengths)',
      languageDesc: 'L = { w ∈ {0,1}* : |w| is even }',
      behaviorDesc: 'Accepts even-length w at step |w|+2; loops forever on every odd-length string (0, 1, 000, ...).',
      classify(str) {
        if (str.length % 2 === 0) return { outcome: 'ACCEPT', haltStep: str.length + 2 };
        return { outcome: 'LOOP', haltStep: Infinity };
      }
    },
    has_11_loop_zeros: {
      id: 'has_11_loop_zeros',
      label: 'Contains "11" (loops on 0*, rejects others)',
      languageDesc: 'L = { w ∈ {0,1}* : w contains substring 11 }',
      behaviorDesc: 'Accepts strings containing "11"; loops forever on ε and 0+; rejects all other strings — showing all 3 TM outcomes!',
      classify(str) {
        const pos = str.indexOf('11');
        if (pos !== -1) return { outcome: 'ACCEPT', haltStep: pos + 3 };
        if (/^0*$/.test(str)) return { outcome: 'LOOP', haltStep: Infinity };
        return { outcome: 'REJECT', haltStep: str.length + 2 };
      }
    },
    palindromes_loop_rest: {
      id: 'palindromes_loop_rest',
      label: 'Binary palindromes (loops on non-palindromes)',
      languageDesc: 'L = { w ∈ {0,1}* : w = wᴿ }',
      behaviorDesc: 'Accepts palindromes at step |w|+2; loops forever on non-palindromes (01, 10, 001, ...).',
      classify(str) {
        if (isPalindrome(str)) return { outcome: 'ACCEPT', haltStep: str.length + 2 };
        return { outcome: 'LOOP', haltStep: Infinity };
      }
    },
    finite_loop_rest: {
      id: 'finite_loop_rest',
      label: 'Finite L = {"1", "01"} (loops everywhere else)',
      languageDesc: 'L = { "1", "01" }',
      behaviorDesc: 'Prints "1" (at t=3) and "01" (at t=4), then keeps searching forever because all other strings loop.',
      classify(str) {
        if (str === '1') return { outcome: 'ACCEPT', haltStep: 3 };
        if (str === '01') return { outcome: 'ACCEPT', haltStep: 4 };
        return { outcome: 'LOOP', haltStep: Infinity };
      }
    }
  };

  function evalAtStep(recognizerId, str, stepNum) {
    const rec = RECOGNIZERS[recognizerId];
    if (!rec) throw new Error(`Unknown recognizer: ${recognizerId}`);
    const info = rec.classify(str);
    if (info.outcome === 'LOOP' || stepNum < info.haltStep) return 'RUNNING';
    return info.outcome; // 'ACCEPT' or 'REJECT'
  }

  function createEnumerator(recognizerId, mode, numCols) {
    if (!RECOGNIZERS[recognizerId]) throw new Error(`Unknown recognizer: ${recognizerId}`);
    const cols = numCols || 10;
    const strings = shortlexStrings(cols);
    return {
      recognizerId,
      mode: mode === 'naive' ? 'naive' : 'dovetail', // 'dovetail' | 'naive'
      numCols: cols,
      strings,
      // Triangle schedule cursor (1-based): diagonal d >= 1, col j in 1..d, step t = d - j + 1
      diagonal: 1,
      colInDiag: 1,
      // Naive sequential cursor (1-based): col j, step t
      naiveCol: 1,
      naiveStep: 1,
      // Per-column state: stepsRun, status ('IDLE'|'RUNNING'|'ACCEPT'|'REJECT'), haltStep
      colStates: strings.map((s, idx) => ({
        index: idx + 1,
        str: s,
        stepsRun: 0,
        status: 'IDLE',
        haltStep: null
      })),
      // Visited grid cells: key `${j},${t}` -> status
      visited: {},
      lastCell: null,
      totalTicks: 0,
      printed: [], // array of { str, index, diagonal, step }
      lastMessage: mode === 'naive'
        ? 'Naive sequential mode ready: runs M(s₁) to completion before ever starting M(s₂).'
        : 'Triangle dovetailing ready: Stage d runs (s₁, d), (s₂, d-1), ..., (s_d, 1).'
    };
  }

  function cloneEnum(st) {
    return {
      ...st,
      strings: st.strings.slice(),
      colStates: st.colStates.map(c => ({ ...c })),
      visited: { ...st.visited },
      lastCell: st.lastCell ? { ...st.lastCell } : null,
      printed: st.printed.map(p => ({ ...p }))
    };
  }

  function stepOne(st) {
    const next = cloneEnum(st);

    if (next.mode === 'naive') {
      const j = next.naiveCol;
      const t = next.naiveStep;
      if (j > next.numCols) {
        next.lastMessage = `Reached displayed column limit (${next.numCols}).`;
        return next;
      }
      const col = next.colStates[j - 1];
      const res = evalAtStep(next.recognizerId, col.str, t);
      next.totalTicks += 1;
      col.stepsRun = t;
      col.status = res;
      next.visited[`${j},${t}`] = res;
      next.lastCell = { j, t, status: res, diagonal: null };

      if (res === 'ACCEPT') {
        col.haltStep = t;
        next.printed.push({ str: col.str, index: j, diagonal: null, step: t });
        next.naiveCol += 1;
        next.naiveStep = 1;
        next.lastMessage = `[NAIVE] M(s_${j}="${displayStr(col.str)}") ACCEPTED at step ${t} → PRINT "${displayStr(col.str)}". Moving to s_${j + 1}.`;
      } else if (res === 'REJECT') {
        col.haltStep = t;
        next.naiveCol += 1;
        next.naiveStep = 1;
        next.lastMessage = `[NAIVE] M(s_${j}="${displayStr(col.str)}") REJECTED at step ${t}. Moving to s_${j + 1}.`;
      } else {
        next.naiveStep += 1;
        const info = RECOGNIZERS[next.recognizerId].classify(col.str);
        const trapNote = info.outcome === 'LOOP' && t >= 4
          ? ` ⚠️ TRAPPED! M(s_${j}) loops forever, so s_${j + 1}, s_${j + 2}, ... will NEVER be visited!`
          : '';
        next.lastMessage = `[NAIVE] M(s_${j}="${displayStr(col.str)}") running step t=${t}...${trapNote}`;
      }
      return next;
    }

    // Dovetail triangle schedule: diagonal d, j = 1..min(d, numCols), t = d - j + 1
    // Advance cursor until we find a cell within numCols
    while (next.colInDiag > next.diagonal || next.colInDiag > next.numCols) {
      next.diagonal += 1;
      next.colInDiag = 1;
    }

    const d = next.diagonal;
    const j = next.colInDiag;
    const t = d - j + 1;
    const col = next.colStates[j - 1];

    next.totalTicks += 1;

    if (col.status === 'ACCEPT' || col.status === 'REJECT') {
      next.lastCell = { j, t, status: 'SKIPPED', diagonal: d };
      next.lastMessage = `[Stage d=${d}] (s_${j}="${displayStr(col.str)}", t=${t}): already halted (${col.status} at t=${col.haltStep}); skipped.`;
    } else {
      const res = evalAtStep(next.recognizerId, col.str, t);
      col.stepsRun = t;
      col.status = res;
      next.visited[`${j},${t}`] = res;
      next.lastCell = { j, t, status: res, diagonal: d };

      if (res === 'ACCEPT') {
        col.haltStep = t;
        next.printed.push({ str: col.str, index: j, diagonal: d, step: t });
        next.lastMessage = `[Stage d=${d}] M(s_${j}="${displayStr(col.str)}") ACCEPTED at step t=${t} → PRINT "${displayStr(col.str)}"! (Caught at diagonal j+t-1 = ${d})`;
      } else if (res === 'REJECT') {
        col.haltStep = t;
        next.lastMessage = `[Stage d=${d}] M(s_${j}="${displayStr(col.str)}") REJECTED at step t=${t}.`;
      } else {
        next.lastMessage = `[Stage d=${d}] Ran M(s_${j}="${displayStr(col.str)}") step t=${t} (still running; moving along diagonal).`;
      }
    }

    // Advance triangle cursor
    next.colInDiag += 1;
    if (next.colInDiag > next.diagonal || next.colInDiag > next.numCols) {
      next.diagonal += 1;
      next.colInDiag = 1;
    }

    return next;
  }

  // Run one full diagonal stage d (or 5 ticks in naive mode)
  function stepStage(st) {
    let cur = st;
    if (cur.mode === 'naive') {
      for (let k = 0; k < 5; k++) cur = stepOne(cur);
      return cur;
    }
    const targetDiag = cur.diagonal;
    let guard = 0;
    while (cur.diagonal === targetDiag && guard < cur.numCols + 5) {
      cur = stepOne(cur);
      guard++;
    }
    return cur;
  }

  // Mini Mapping-Reduction Direction Trainer (6 statements)
  const REDUCTION_ITEMS = [
    {
      id: 'r1',
      statement: 'If A_TM ≤_m B, then B is undecidable.',
      answer: true,
      theoremRef: 'Sipser Corollary 5.23',
      explanation: 'TRUE. By Corollary 5.23, if B were decidable then A_TM would be decidable via the mapping reduction. Reducing a known-undecidable language TO B proves B is undecidable.'
    },
    {
      id: 'r2',
      statement: 'If B ≤_m A_TM, then B is undecidable.',
      answer: false,
      theoremRef: 'Direction Trap (L10)',
      explanation: 'FALSE! This reverses the reduction arrow. Every decidable language B satisfies B ≤_m A_TM (map yes-instances to a fixed accepted pair and no-instances to a rejected pair). Reducing TO A_TM only proves B is Turing-recognizable, never undecidable.'
    },
    {
      id: 'r3',
      statement: 'If co-A_TM ≤_m B, then B is NOT Turing-recognizable.',
      answer: true,
      theoremRef: 'Sipser Corollary 5.29',
      explanation: 'TRUE. Mapping reductions preserve Turing-recognizability (Theorem 5.28). If B were recognizable, then co-A_TM would also be recognizable — contradicting Corollary 4.23.'
    },
    {
      id: 'r4',
      statement: 'Because A_TM ≤ E_TM (L10 Slide 17), it follows that A_TM ≤_m E_TM.',
      answer: false,
      theoremRef: '≤ vs. ≤_m Polarity Trap',
      explanation: 'FALSE! The L10 reduction A_TM ≤ E_TM flipped R’s answer (ACCEPT ↔ REJECT), which Turing reducibility allows but mapping reducibility forbids. In fact A_TM ≤_m E_TM is IMPOSSIBLE: it would imply co-A_TM ≤_m co-E_TM, yet co-E_TM IS recognizable while co-A_TM is not!'
    },
    {
      id: 'r5',
      statement: 'If A ≤_m B and B is decidable, then A is decidable.',
      answer: true,
      theoremRef: 'Sipser Theorem 5.22',
      explanation: 'TRUE. To decide A on input w, compute f(w) (always halts) and run B’s decider on f(w). Since w ∈ A ⇔ f(w) ∈ B, this halts with the exact right verdict.'
    },
    {
      id: 'r6',
      statement: 'If A ≤_m B and B is Turing-recognizable, then co-A is Turing-recognizable.',
      answer: false,
      theoremRef: 'Sipser Theorem 5.28',
      explanation: 'FALSE! Theorem 5.28 guarantees A is Turing-recognizable, NOT its complement co-A. Counterexample: A_TM ≤_m A_TM via f(x)=x, where A_TM is recognizable but co-A_TM is not.'
    }
  ];

  function gradeReductionChoice(itemId, userChoiceBool) {
    const item = REDUCTION_ITEMS.find(x => x.id === itemId);
    if (!item) throw new Error(`Unknown reduction item: ${itemId}`);
    const correct = Boolean(userChoiceBool) === item.answer;
    return {
      id: item.id,
      correct,
      expected: item.answer,
      theoremRef: item.theoremRef,
      explanation: item.explanation
    };
  }

  function scoreTrainer(answersMap) {
    let answered = 0;
    let correct = 0;
    for (const item of REDUCTION_ITEMS) {
      if (Object.prototype.hasOwnProperty.call(answersMap, item.id) && answersMap[item.id] !== null) {
        answered++;
        if (Boolean(answersMap[item.id]) === item.answer) correct++;
      }
    }
    return { answered, correct, total: REDUCTION_ITEMS.length };
  }

  return {
    shortlexStrings,
    displayStr,
    RECOGNIZERS,
    evalAtStep,
    createEnumerator,
    stepOne,
    stepStage,
    REDUCTION_ITEMS,
    gradeReductionChoice,
    scoreTrainer
  };
});
