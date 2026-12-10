(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_multitapeSimulation = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const BLANK = '␣';
  const DELIM = '#';

  function makeWHashW() {
    return {
      id: 'w_hash_w',
      name: '{w#w : w ∈ {0,1}*}',
      description: 'Copies w left of # onto Tape 2 (with $ marker), rewinds Tape 2, and compares in linear O(n) 2-tape time.',
      defaultInput: '01#01',
      startState: 'q_init',
      acceptState: 'q_accept',
      rejectState: 'q_reject',
      delta(state, s1, s2) {
        if (state === 'q_init') {
          return { nextState: 'q_copy', write1: s1, write2: '$', dir1: 'S', dir2: 'R', note: 'Write left-end marker $ on Tape 2.' };
        }
        if (state === 'q_copy') {
          if (s1 === '0' || s1 === '1') {
            return { nextState: 'q_copy', write1: s1, write2: s1, dir1: 'R', dir2: 'R', note: `Copy '${s1}' from Tape 1 to Tape 2.` };
          }
          if (s1 === '#') {
            return { nextState: 'q_rewind', write1: '#', write2: s2, dir1: 'R', dir2: 'L', note: 'Found # separator; begin rewinding Tape 2.' };
          }
          return { nextState: 'q_reject', write1: s1, write2: s2, dir1: 'S', dir2: 'S', note: 'No # delimiter before end of input → REJECT.' };
        }
        if (state === 'q_rewind') {
          if (s2 === '0' || s2 === '1') {
            return { nextState: 'q_rewind', write1: s1, write2: s2, dir1: 'S', dir2: 'L', note: 'Rewind Tape 2 left toward $.' };
          }
          if (s2 === '$') {
            return { nextState: 'q_cmp', write1: s1, write2: '$', dir1: 'S', dir2: 'R', note: 'Reached $ on Tape 2; start comparing second half.' };
          }
          return { nextState: 'q_reject', write1: s1, write2: s2, dir1: 'S', dir2: 'S', note: 'Unexpected Tape 2 symbol → REJECT.' };
        }
        if (state === 'q_cmp') {
          if ((s1 === '0' && s2 === '0') || (s1 === '1' && s2 === '1')) {
            return { nextState: 'q_cmp', write1: s1, write2: s2, dir1: 'R', dir2: 'R', note: `Matched '${s1}' on both tapes; advance both heads.` };
          }
          if (s1 === BLANK && s2 === BLANK) {
            return { nextState: 'q_accept', write1: BLANK, write2: BLANK, dir1: 'S', dir2: 'S', note: 'Both halves ended cleanly → ACCEPT!' };
          }
          return { nextState: 'q_reject', write1: s1, write2: s2, dir1: 'S', dir2: 'S', note: `Mismatch (${s1} vs ${s2}) → REJECT.` };
        }
        return { nextState: 'q_reject', write1: s1, write2: s2, dir1: 'S', dir2: 'S', note: 'Undefined transition → REJECT.' };
      }
    };
  }

  function make0n1n() {
    return {
      id: 'zero_n_one_n',
      name: '{0ⁿ1ⁿ : n ≥ 0}',
      description: 'Pushes 0s onto Tape 2, then matches 1s on Tape 1 against Tape 2 moving left — no zig-zagging on 2 tapes.',
      defaultInput: '0011',
      startState: 'q_init',
      acceptState: 'q_accept',
      rejectState: 'q_reject',
      delta(state, s1, s2) {
        if (state === 'q_init') {
          return { nextState: 'q_zeros', write1: s1, write2: '$', dir1: 'S', dir2: 'R', note: 'Place bottom marker $ on Tape 2.' };
        }
        if (state === 'q_zeros') {
          if (s1 === '0') {
            return { nextState: 'q_zeros', write1: '0', write2: '0', dir1: 'R', dir2: 'R', note: 'Record 0 on Tape 2.' };
          }
          if (s1 === '1') {
            return { nextState: 'q_ones', write1: '1', write2: s2, dir1: 'S', dir2: 'L', note: 'First 1 seen; step Tape 2 back to top 0.' };
          }
          if (s1 === BLANK) {
            return { nextState: 'q_check_empty', write1: BLANK, write2: s2, dir1: 'S', dir2: 'L', note: 'End of input; verify zero 0s were pushed.' };
          }
          return { nextState: 'q_reject', write1: s1, write2: s2, dir1: 'S', dir2: 'S', note: `Invalid symbol '${s1}' → REJECT.` };
        }
        if (state === 'q_check_empty') {
          if (s2 === '$') {
            return { nextState: 'q_accept', write1: s1, write2: '$', dir1: 'S', dir2: 'S', note: 'Empty string ε ∈ {0ⁿ1ⁿ} → ACCEPT!' };
          }
          return { nextState: 'q_reject', write1: s1, write2: s2, dir1: 'S', dir2: 'S', note: 'Leftover 0s without matching 1s → REJECT.' };
        }
        if (state === 'q_ones') {
          if (s1 === '1' && s2 === '0') {
            return { nextState: 'q_ones', write1: '1', write2: '0', dir1: 'R', dir2: 'L', note: 'Matched 1 on Tape 1 with 0 on Tape 2.' };
          }
          if (s1 === BLANK && s2 === '$') {
            return { nextState: 'q_accept', write1: BLANK, write2: '$', dir1: 'S', dir2: 'S', note: 'Equal number of 0s and 1s → ACCEPT!' };
          }
          return { nextState: 'q_reject', write1: s1, write2: s2, dir1: 'S', dir2: 'S', note: `Count or order mismatch (${s1}, ${s2}) → REJECT.` };
        }
        return { nextState: 'q_reject', write1: s1, write2: s2, dir1: 'S', dir2: 'S', note: 'Undefined transition → REJECT.' };
      }
    };
  }

  function makeBinaryInc() {
    return {
      id: 'binary_inc',
      name: 'Binary Copy + Increment (+1)',
      description: 'Copies a binary string from Tape 1 to Tape 2 and adds 1 with carry propagation, triggering # delimiter shifts.',
      defaultInput: '1011',
      startState: 'q_init',
      acceptState: 'q_accept',
      rejectState: 'q_reject',
      delta(state, s1, s2) {
        if (state === 'q_init') {
          return { nextState: 'q_copy', write1: s1, write2: '0', dir1: 'S', dir2: 'R', note: 'Reserve leading 0 on Tape 2 for possible carry overflow.' };
        }
        if (state === 'q_copy') {
          if (s1 === '0' || s1 === '1') {
            return { nextState: 'q_copy', write1: s1, write2: s1, dir1: 'R', dir2: 'R', note: `Copy bit '${s1}' to Tape 2.` };
          }
          if (s1 === BLANK) {
            return { nextState: 'q_add', write1: BLANK, write2: s2, dir1: 'S', dir2: 'L', note: 'Copy complete; step left to LSB to add 1.' };
          }
          return { nextState: 'q_reject', write1: s1, write2: s2, dir1: 'S', dir2: 'S', note: `Non-binary symbol '${s1}' → REJECT.` };
        }
        if (state === 'q_add') {
          if (s2 === '1') {
            return { nextState: 'q_add', write1: s1, write2: '0', dir1: 'S', dir2: 'L', note: 'Bit is 1: write 0 and carry left.' };
          }
          if (s2 === '0') {
            return { nextState: 'q_accept', write1: s1, write2: '1', dir1: 'S', dir2: 'S', note: 'Bit is 0: write 1, carry absorbed → ACCEPT!' };
          }
          return { nextState: 'q_reject', write1: s1, write2: s2, dir1: 'S', dir2: 'S', note: 'Unexpected Tape 2 symbol → REJECT.' };
        }
        return { nextState: 'q_reject', write1: s1, write2: s2, dir1: 'S', dir2: 'S', note: 'Undefined transition → REJECT.' };
      }
    };
  }

  const MACHINES = {
    w_hash_w: makeWHashW(),
    zero_n_one_n: make0n1n(),
    binary_inc: makeBinaryInc()
  };

  const PRESETS = [
    { id: 'whw_accept', label: '{w#w} on "01#01" (accepts)', machineId: 'w_hash_w', input: '01#01' },
    { id: 'whw_reject', label: '{w#w} on "01#10" (rejects)', machineId: 'w_hash_w', input: '01#10' },
    { id: '0n1n_accept', label: '{0ⁿ1ⁿ} on "0011" (accepts)', machineId: 'zero_n_one_n', input: '0011' },
    { id: 'bin_inc', label: 'Binary +1 on "1011" → "01100"', machineId: 'binary_inc', input: '1011' }
  ];

  // Build packed 1-tape array from 2 tapes and head positions.
  // Layout: [ #, ...tape1 (dot at h1), #, ...tape2 (dot at h2), # ]
  function buildPacked(tape1, head1, tape2, head2) {
    const cells = [{ sym: DELIM, dotted: false, isDelim: true, seg: 0 }];
    for (let i = 0; i < tape1.length; i++) {
      cells.push({ sym: tape1[i], dotted: i === head1, isDelim: false, seg: 1 });
    }
    cells.push({ sym: DELIM, dotted: false, isDelim: true, seg: 0 });
    for (let i = 0; i < tape2.length; i++) {
      cells.push({ sym: tape2[i], dotted: i === head2, isDelim: false, seg: 2 });
    }
    cells.push({ sym: DELIM, dotted: false, isDelim: true, seg: 0 });
    return cells;
  }

  // Decode packed 1-tape back into { tape1, head1, tape2, head2 } for invariant verification
  function unpackPacked(cells) {
    const delims = [];
    for (let i = 0; i < cells.length; i++) {
      if (cells[i].isDelim) delims.push(i);
    }
    if (delims.length !== 3) throw new Error(`Expected 3 delimiters, got ${delims.length}`);
    const tape1 = [];
    let head1 = -1;
    for (let i = delims[0] + 1; i < delims[1]; i++) {
      if (cells[i].dotted) head1 = tape1.length;
      tape1.push(cells[i].sym);
    }
    const tape2 = [];
    let head2 = -1;
    for (let i = delims[1] + 1; i < delims[2]; i++) {
      if (cells[i].dotted) head2 = tape2.length;
      tape2.push(cells[i].sym);
    }
    return { tape1, head1, tape2, head2 };
  }

  function formatCell(cell) {
    if (cell.isDelim) return DELIM;
    return cell.dotted ? cell.sym + '\u0307' : cell.sym;
  }

  function createSimulation(machineId, rawInput) {
    const machine = MACHINES[machineId];
    if (!machine) throw new Error(`Unknown machine: ${machineId}`);
    const cleanInput = (rawInput || '').trim();
    const tape1 = cleanInput.length > 0 ? cleanInput.split('') : [BLANK];
    const tape2 = [BLANK];
    const head1 = 0;
    const head2 = 0;
    const packed = buildPacked(tape1, head1, tape2, head2);

    return {
      machineId,
      input: cleanInput,
      state: machine.startState,
      halted: false,
      verdict: 'RUNNING', // 'RUNNING' | 'ACCEPT' | 'REJECT'
      tape1: tape1.slice(),
      head1,
      tape2: tape2.slice(),
      head2,
      packed,
      sHead: 0, // physical head index of single-tape simulator S
      phase: 'READY', // 'READY' | 'READ_PASS' | 'UPDATE_PASS' | 'HALTED'
      readBuf: { s1: null, s2: null },
      pendingTx: null,
      multiSteps: 0,
      singleSteps: 0,
      shiftsCount: 0,
      lastAction: `Initialized 2-tape TM in ${machine.startState}. Single-tape S packs both tapes between # delimiters with dotted heads.`,
      history: []
    };
  }

  function cloneState(sim) {
    return {
      ...sim,
      tape1: sim.tape1.slice(),
      tape2: sim.tape2.slice(),
      packed: sim.packed.map(c => ({ ...c })),
      readBuf: { ...sim.readBuf },
      pendingTx: sim.pendingTx ? { ...sim.pendingTx } : null,
      history: sim.history.slice()
    };
  }

  // Find indices of the 3 delimiters
  function findDelims(packed) {
    const d = [];
    for (let i = 0; i < packed.length; i++) {
      if (packed[i].isDelim) d.push(i);
    }
    return d;
  }

  // Advance the single-tape simulator S by ONE physical micro-step (or shift operation)
  function microStep(sim) {
    if (sim.halted) return sim;
    const next = cloneState(sim);
    const machine = MACHINES[next.machineId];

    // If READY, start READ_PASS from cell 0
    if (next.phase === 'READY') {
      next.phase = 'READ_PASS';
      next.sHead = 0;
      next.readBuf = { s1: null, s2: null };
      next.pendingTx = null;
      next.lastAction = `Step t=${next.multiSteps + 1} [READ PASS]: S starts at left # to sweep right and read both dotted symbols.`;
      return next;
    }

    if (next.phase === 'READ_PASS') {
      const lastDelim = findDelims(next.packed)[2];
      // Move S head right by 1 cell
      if (next.sHead < lastDelim) {
        next.sHead += 1;
        next.singleSteps += 1;
        const cell = next.packed[next.sHead];
        if (cell.dotted) {
          if (cell.seg === 1) {
            next.readBuf.s1 = cell.sym;
            next.lastAction = `[READ PASS] S reads dotted Tape 1 symbol '${cell.sym}' at cell ${next.sHead}.`;
          } else if (cell.seg === 2) {
            next.readBuf.s2 = cell.sym;
            next.lastAction = `[READ PASS] S reads dotted Tape 2 symbol '${cell.sym}' at cell ${next.sHead}.`;
          }
        } else if (next.sHead === lastDelim) {
          const tx = machine.delta(next.state, next.readBuf.s1, next.readBuf.s2);
          next.pendingTx = tx;
          next.phase = 'UPDATE_PASS';
          next.lastAction = `[READ PASS DONE] S collected (${next.readBuf.s1}, ${next.readBuf.s2}). δ(${next.state}, ${next.readBuf.s1}, ${next.readBuf.s2}) → (${tx.nextState}, ${tx.write1}, ${tx.write2}, ${tx.dir1}, ${tx.dir2}). Sweeping left to update!`;
        } else {
          next.lastAction = `[READ PASS] S scans past '${cell.sym}' at cell ${next.sHead}.`;
        }
        return next;
      }
    }

    if (next.phase === 'UPDATE_PASS') {
      if (next.sHead > 0) {
        next.sHead -= 1;
        next.singleSteps += 1;
        const cell = next.packed[next.sHead];
        const tx = next.pendingTx;

        // Update dotted Tape 2 cell when passing it on leftward sweep
        if (cell.dotted && cell.seg === 2 && !tx._done2) {
          tx._done2 = true;
          cell.sym = tx.write2;
          cell.dotted = false;
          const delims = findDelims(next.packed);
          let target = next.sHead;
          if (tx.dir2 === 'R') target = next.sHead + 1;
          else if (tx.dir2 === 'L') target = Math.max(delims[1] + 1, next.sHead - 1);

          let shiftMsg = '';
          if (target === delims[2]) {
            // Overflow right onto final #: shift final # right by 1, insert blank
            const cellsToShift = next.packed.length - target;
            next.packed.splice(target, 0, { sym: BLANK, dotted: true, isDelim: false, seg: 2 });
            next.singleSteps += 2 * cellsToShift; // physical shift right and return
            next.shiftsCount += 1;
            shiftMsg = ` (Tape 2 hit # → SHIFT RIGHT +${2 * cellsToShift} steps!)`;
          } else {
            next.packed[target].dotted = true;
          }
          next.lastAction = `[UPDATE PASS] Tape 2 wrote '${tx.write2}', moved ${tx.dir2}.${shiftMsg}`;
          return next;
        }

        // Update dotted Tape 1 cell when passing it on leftward sweep
        if (cell.dotted && cell.seg === 1 && !tx._done1) {
          tx._done1 = true;
          cell.sym = tx.write1;
          cell.dotted = false;
          const delims = findDelims(next.packed);
          let target = next.sHead;
          if (tx.dir1 === 'R') target = next.sHead + 1;
          else if (tx.dir1 === 'L') target = Math.max(delims[0] + 1, next.sHead - 1);

          let shiftMsg = '';
          if (target === delims[1]) {
            // Overflow right onto middle #: shift entire Tape 2 + delimiters right by 1!
            const cellsToShift = next.packed.length - target;
            next.packed.splice(target, 0, { sym: BLANK, dotted: true, isDelim: false, seg: 1 });
            next.singleSteps += 2 * cellsToShift; // scan to end, shift right, return
            next.shiftsCount += 1;
            shiftMsg = ` (Tape 1 hit middle # → SHIFT RIGHT entire Tape 2 suffix: +${2 * cellsToShift} steps!)`;
          } else {
            next.packed[target].dotted = true;
          }
          next.lastAction = `[UPDATE PASS] Tape 1 wrote '${tx.write1}', moved ${tx.dir1}.${shiftMsg}`;
          return next;
        }

        if (next.sHead === 0) {
          // Completed one full simulated 2-tape step!
          const unpacked = unpackPacked(next.packed);
          next.tape1 = unpacked.tape1;
          next.head1 = unpacked.head1;
          next.tape2 = unpacked.tape2;
          next.head2 = unpacked.head2;
          next.state = tx.nextState;
          next.multiSteps += 1;
          next.history.push({
            t: next.multiSteps,
            s: next.singleSteps,
            packedLen: next.packed.length,
            state: next.state,
            note: tx.note
          });

          if (next.state === machine.acceptState) {
            next.halted = true;
            next.verdict = 'ACCEPT';
            next.phase = 'HALTED';
            next.lastAction = `HALTED — ACCEPT after t=${next.multiSteps} 2-tape steps (${next.singleSteps} 1-tape steps, ${next.shiftsCount} # shifts). ${tx.note}`;
          } else if (next.state === machine.rejectState) {
            next.halted = true;
            next.verdict = 'REJECT';
            next.phase = 'HALTED';
            next.lastAction = `HALTED — REJECT after t=${next.multiSteps} 2-tape steps (${next.singleSteps} 1-tape steps, ${next.shiftsCount} # shifts). ${tx.note}`;
          } else {
            next.phase = 'READY';
            next.lastAction = `Completed 2-tape step t=${next.multiSteps} (total 1-tape steps s=${next.singleSteps}): ${tx.note}`;
          }
          return next;
        }

        next.lastAction = `[UPDATE PASS] S sweeps left past '${cell.sym}' at cell ${next.sHead}.`;
        return next;
      }
    }

    return next;
  }

  // Advance one complete simulated 2-tape step
  function macroStep(sim, maxMicro) {
    const limit = maxMicro || 500;
    let cur = sim;
    if (cur.halted) return cur;
    const startT = cur.multiSteps;
    let guard = 0;
    while (!cur.halted && cur.multiSteps === startT && guard < limit) {
      cur = microStep(cur);
      guard++;
    }
    return cur;
  }

  function runToCompletion(sim, maxMacro) {
    const limit = maxMacro || 200;
    let cur = sim;
    let count = 0;
    while (!cur.halted && count < limit) {
      cur = macroStep(cur);
      count++;
    }
    return cur;
  }

  return {
    BLANK,
    DELIM,
    MACHINES,
    PRESETS,
    buildPacked,
    unpackPacked,
    formatCell,
    createSimulation,
    microStep,
    macroStep,
    runToCompletion
  };
});
