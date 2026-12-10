(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_cookLevinTableau = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const BLANK = '_';
  const BOUNDARY = '#';

  const PRESETS = [
    {
      id: 'sipser-ab',
      name: 'Slide 22 NTM on "ab" (accepting & rejecting branches)',
      description: 'Sipser Fig. 7.39 / L14 Slide 22 transitions: at (q1, b), branch 0 moves Left to accept while branch 1 moves Right to reject.',
      input: 'ab',
      T: 4,
      k: 2,
      defaultChoices: [0, 0, 0],
      ntm: {
        states: ['q1', 'q2', 'q_acc', 'q_rej'],
        start: 'q1',
        accept: 'q_acc',
        reject: 'q_rej',
        tape: ['a', 'b', 'c', BLANK],
        delta: {
          'q1,a': [['q1', 'b', 'R']],
          'q1,b': [['q2', 'c', 'L'], ['q2', 'a', 'R']],
          'q1,c': [['q_rej', 'c', 'R']],
          'q1,_': [['q_rej', '_', 'R']],
          'q2,a': [['q_acc', 'a', 'R']],
          'q2,b': [['q_acc', 'b', 'R']],
          'q2,c': [['q_acc', 'c', 'R']],
          'q2,_': [['q_rej', '_', 'R']]
        }
      }
    },
    {
      id: 'sipser-aa',
      name: 'Slide 22 NTM on "aa" (no accepting branch)',
      description: 'Same NTM on input "aa": deterministically overwrites a->b, hits blank, and rejects.',
      input: 'aa',
      T: 4,
      k: 2,
      defaultChoices: [0, 0, 0],
      ntm: {
        states: ['q1', 'q2', 'q_acc', 'q_rej'],
        start: 'q1',
        accept: 'q_acc',
        reject: 'q_rej',
        tape: ['a', 'b', 'c', BLANK],
        delta: {
          'q1,a': [['q1', 'b', 'R']],
          'q1,b': [['q2', 'c', 'L'], ['q2', 'a', 'R']],
          'q1,c': [['q_rej', 'c', 'R']],
          'q1,_': [['q_rej', '_', 'R']],
          'q2,a': [['q_acc', 'a', 'R']],
          'q2,b': [['q_acc', 'b', 'R']],
          'q2,c': [['q_acc', 'c', 'R']],
          'q2,_': [['q_rej', '_', 'R']]
        }
      }
    },
    {
      id: 'find-10',
      name: 'Substring "10" NTM on "010" (nondeterministic guess)',
      description: 'At (q0, 1), NTM forks: either keep scanning (q0) or guess that the next symbol is 0 (q1).',
      input: '010',
      T: 5,
      k: 2,
      defaultChoices: [0, 1, 0, 0],
      ntm: {
        states: ['q0', 'q1', 'q_acc', 'q_rej'],
        start: 'q0',
        accept: 'q_acc',
        reject: 'q_rej',
        tape: ['0', '1', BLANK],
        delta: {
          'q0,0': [['q0', '0', 'R']],
          'q0,1': [['q0', '1', 'R'], ['q1', '1', 'R']],
          'q0,_': [['q_rej', '_', 'R']],
          'q1,0': [['q_acc', '0', 'R']],
          'q1,1': [['q_rej', '1', 'R']],
          'q1,_': [['q_rej', '_', 'R']]
        }
      }
    }
  ];

  function getPreset(id) {
    return PRESETS.find(function (p) { return p.id === id; }) || PRESETS[0];
  }

  function isState(ntm, sym) {
    return ntm.states.indexOf(sym) !== -1;
  }

  function isTape(ntm, sym) {
    return ntm.tape.indexOf(sym) !== -1;
  }

  function isHalting(ntm, st) {
    return st === ntm.accept || st === ntm.reject;
  }

  function getTransitions(ntm, state, tapeSym) {
    if (isHalting(ntm, state)) {
      return [[state, tapeSym, 'S']];
    }
    var key = state + ',' + tapeSym;
    return ntm.delta[key] || [[ntm.reject, tapeSym, 'R']];
  }

  // Step a single full configuration row (framed by # at index 0 and width-1)
  function stepRow(ntm, row, choiceIdx) {
    var width = row.length;
    var statePos = -1;
    for (var j = 1; j < width - 1; j++) {
      if (isState(ntm, row[j])) {
        statePos = j;
        break;
      }
    }
    if (statePos === -1 || statePos >= width - 2) {
      return { nextRow: row.slice(), options: [], chosen: 0 };
    }
    var st = row[statePos];
    var scanned = row[statePos + 1];
    var options = getTransitions(ntm, st, scanned);
    var chosen = (choiceIdx >= 0 && choiceIdx < options.length) ? choiceIdx : 0;
    var tr = options[chosen];
    var nextState = tr[0];
    var writeSym = tr[1];
    var dir = tr[2];

    var next = row.slice();
    if (dir === 'S') {
      // Halting padding: configuration unchanged
      return { nextRow: next, options: options, chosen: chosen };
    } else if (dir === 'R') {
      next[statePos] = writeSym;
      next[statePos + 1] = nextState;
      return { nextRow: next, options: options, chosen: chosen };
    } else {
      // Move Left: swap state with symbol at statePos - 1 (if not #)
      if (statePos > 1) {
        var leftSym = row[statePos - 1];
        next[statePos - 1] = nextState;
        next[statePos] = leftSym;
        next[statePos + 1] = writeSym;
      } else {
        // Stay at left boundary if moving left against #
        next[statePos] = nextState;
        next[statePos + 1] = writeSym;
      }
      return { nextRow: next, options: options, chosen: chosen };
    }
  }

  function makeStartRow(ntm, input, T) {
    var width = T + 3;
    var row = new Array(width);
    row[0] = BOUNDARY;
    row[1] = ntm.start;
    for (var i = 0; i < T; i++) {
      row[2 + i] = i < input.length ? input[i] : BLANK;
    }
    row[width - 1] = BOUNDARY;
    return row;
  }

  function buildTableau(presetOrNtm, input, choices, T) {
    var ntm = presetOrNtm.ntm ? presetOrNtm.ntm : presetOrNtm;
    var cleanInput = (input || '').trim();
    var rowsCount = Math.max(2, T || Math.max(4, cleanInput.length + 2));
    var width = rowsCount + 3;
    var ch = Array.isArray(choices) ? choices : [];

    var rows = [makeStartRow(ntm, cleanInput, rowsCount)];
    var stepMeta = [];
    for (var r = 0; r < rowsCount - 1; r++) {
      var res = stepRow(ntm, rows[r], ch[r] || 0);
      rows.push(res.nextRow);
      stepMeta.push({
        row: r,
        options: res.options,
        chosen: res.chosen
      });
    }

    var accepted = false;
    var rejected = false;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].indexOf(ntm.accept) !== -1) accepted = true;
      if (rows[i].indexOf(ntm.reject) !== -1) rejected = true;
    }

    return {
      ntm: ntm,
      input: cleanInput,
      n: cleanInput.length,
      T: rowsCount,
      width: width,
      rows: rows,
      stepMeta: stepMeta,
      accepted: accepted,
      rejected: rejected,
      alphabetC: ntm.states.concat(ntm.tape, [BOUNDARY])
    };
  }

  function extractWindow(rows, rowIdx, centerCol) {
    return [
      [rows[rowIdx][centerCol - 1], rows[rowIdx][centerCol], rows[rowIdx][centerCol + 1]],
      [rows[rowIdx + 1][centerCol - 1], rows[rowIdx + 1][centerCol], rows[rowIdx + 1][centerCol + 1]]
    ];
  }

  function formatForbidClause(rowIdx, centerCol, win) {
    var r1 = rowIdx + 1;
    var r2 = rowIdx + 2;
    var c0 = centerCol;
    var c1 = centerCol + 1;
    var c2 = centerCol + 2;
    return '(¬x[' + r1 + ',' + c0 + ',' + win[0][0] + '] ∨ ¬x[' + r1 + ',' + c1 + ',' + win[0][1] + '] ∨ ¬x[' + r1 + ',' + c2 + ',' + win[0][2] + '] ∨ ' +
           '¬x[' + r2 + ',' + c0 + ',' + win[1][0] + '] ∨ ¬x[' + r2 + ',' + c1 + ',' + win[1][1] + '] ∨ ¬x[' + r2 + ',' + c2 + ',' + win[1][2] + '])';
  }

  // Exact legality test: does there exist a valid 5-cell top slice [L, t0, t1, t2, R]
  // (with at most one state, valid # positions, and matching a single NTM step)
  // whose middle 3 cells yield [b0, b1, b2]?
  function checkWindowLegal(ntm, win, rowIdx, centerCol) {
    var top = win[0];
    var bot = win[1];
    var allSyms = ntm.states.concat(ntm.tape, [BOUNDARY]);

    // Quick sanity: valid symbols only
    for (var i = 0; i < 3; i++) {
      if (allSyms.indexOf(top[i]) === -1 || allSyms.indexOf(bot[i]) === -1) {
        return {
          legal: false,
          reason: 'Contains symbol outside C = Q ∪ Γ ∪ {#}.',
          matchingRule: null,
          clause: rowIdx !== undefined ? formatForbidClause(rowIdx, centerCol, win) : ''
        };
      }
    }

    // Count states in top and bottom
    var topStates = top.filter(function (s) { return isState(ntm, s); }).length;
    var botStates = bot.filter(function (s) { return isState(ntm, s); }).length;
    if (topStates > 1 || botStates > 1) {
      return {
        legal: false,
        reason: 'More than one state symbol appears in a single row of the window.',
        matchingRule: null,
        clause: rowIdx !== undefined ? formatForbidClause(rowIdx, centerCol, win) : ''
      };
    }

    // Boundary # must stay fixed at same positions and never appear strictly inside between tape cells
    for (var j = 0; j < 3; j++) {
      if ((top[j] === BOUNDARY) !== (bot[j] === BOUNDARY)) {
        return {
          legal: false,
          reason: 'Boundary marker # cannot move, appear, or disappear.',
          matchingRule: null,
          clause: rowIdx !== undefined ? formatForbidClause(rowIdx, centerCol, win) : ''
        };
      }
    }

    // Enumerate 1-cell left context L and 1-cell right context R (from C)
    // and check if the 5-cell configuration slice [L, t0, t1, t2, R] can transition
    // to a 5-cell slice whose middle 3 cells equal [b0, b1, b2].
    var padLeftSyms = allSyms;
    var padRightSyms = allSyms;

    for (var li = 0; li < padLeftSyms.length; li++) {
      var L = padLeftSyms[li];
      for (var ri = 0; ri < padRightSyms.length; ri++) {
        var R = padRightSyms[ri];
        var slice5 = [L, top[0], top[1], top[2], R];

        // Validate 5-cell top slice: at most 1 state, # only at outer boundaries (no non-# outside #)
        var sPos = -1;
        var sCount = 0;
        var hashBad = false;
        for (var k = 0; k < 5; k++) {
          if (isState(ntm, slice5[k])) {
            sPos = k;
            sCount++;
          }
        }
        if (sCount > 1) continue;
        // # cannot sit strictly between two non-# symbols
        var seenNonHash = false;
        var seenRightHash = false;
        for (var k2 = 0; k2 < 5; k2++) {
          if (slice5[k2] === BOUNDARY) {
            if (seenNonHash) seenRightHash = true;
          } else {
            if (seenRightHash) { hashBad = true; break; }
            seenNonHash = true;
          }
        }
        if (hashBad) continue;
        // If there is a state at index 4, it can't read its right neighbor inside slice5;
        // if state is at index 0, its scanned symbol is slice5[1] (which must be tape, not #)
        if (sPos === -1) {
          // No state in slice5: could a state sit at index -1 (left of L) moving right into L,
          // or at index 5 (right of R) moving left into R? Neither can touch middle cells [1,2,3]!
          // Wait: if a state sits at index -1 scanning L, it overwrites L and moves right onto index 0 (L) — still cannot touch index 1!
          // If a state sits at index 5, moving left puts it at index 4 (R) — still cannot touch index 3!
          // So if sPos === -1, middle 3 cells [1,2,3] MUST be completely unchanged!
          if (bot[0] === top[0] && bot[1] === top[1] && bot[2] === top[2]) {
            return {
              legal: true,
              reason: 'State-free region: all three cells remain unchanged.',
              matchingRule: 'identity (no head nearby)',
              clause: ''
            };
          }
          continue;
        }

        // State is at sPos in {0, 1, 2, 3, 4}
        if (sPos === 4) {
          // State is at R (index 4), scanning some tape sym x at index 5.
          // If it moves Left (q', c, L), it swaps with index 3 (top[2]) -> bot[2] = q', bot[0]=top[0], bot[1]=top[1]!
          // If it moves Right or Stays, indices 1,2,3 are unchanged.
          if (top[2] === BOUNDARY) continue;
          for (var ti = 0; ti < ntm.tape.length; ti++) {
            var xSym = ntm.tape[ti];
            var trs4 = getTransitions(ntm, slice5[4], xSym);
            for (var m4 = 0; m4 < trs4.length; m4++) {
              var tr4 = trs4[m4];
              var cand4 = [top[0], top[1], top[2]];
              if (tr4[2] === 'L') {
                cand4[2] = tr4[0];
              }
              if (cand4[0] === bot[0] && cand4[1] === bot[1] && cand4[2] === bot[2]) {
                return {
                  legal: true,
                  reason: 'Off-right head (' + slice5[4] + ') reading ' + xSym + ' applies (' + tr4.join(', ') + ').',
                  matchingRule: 'δ(' + slice5[4] + ', ' + xSym + ') ∋ (' + tr4.join(', ') + ')',
                  clause: ''
                };
              }
            }
          }
          continue;
        }

        // State at sPos in {0, 1, 2, 3}: scanned symbol is slice5[sPos + 1]
        var scannedSym = slice5[sPos + 1];
        if (!isTape(ntm, scannedSym)) continue;
        var trs = getTransitions(ntm, slice5[sPos], scannedSym);
        for (var m = 0; m < trs.length; m++) {
          var tr = trs[m];
          var next5 = slice5.slice();
          if (tr[2] === 'S') {
            // unchanged
          } else if (tr[2] === 'R') {
            next5[sPos] = tr[1];
            next5[sPos + 1] = tr[0];
          } else if (tr[2] === 'L') {
            if (sPos > 0 && slice5[sPos - 1] !== BOUNDARY) {
              next5[sPos - 1] = tr[0];
              next5[sPos] = slice5[sPos - 1];
              next5[sPos + 1] = tr[1];
            } else if (sPos > 0 && slice5[sPos - 1] === BOUNDARY) {
              // Moving left against # keeps head at sPos
              next5[sPos] = tr[0];
              next5[sPos + 1] = tr[1];
            } else {
              // sPos === 0: left neighbor is at index -1 (either # or some tape sym y)
              // If index -1 is tape sym y, next5[0] = y, next5[1] = tr[1]!
              // Check both # (keeps state at 0) and any tape sym y (puts y at 0, tr[1] at 1)
              next5[0] = tr[0];
              next5[1] = tr[1];
            }
          }
          if (next5[1] === bot[0] && next5[2] === bot[1] && next5[3] === bot[2]) {
            return {
              legal: true,
              reason: 'Matches transition δ(' + slice5[sPos] + ', ' + scannedSym + ') ∋ (' + tr.join(', ') + ').',
              matchingRule: 'δ(' + slice5[sPos] + ', ' + scannedSym + ') ∋ (' + tr.join(', ') + ')',
              clause: ''
            };
          }
        }
      }
    }

    // Specific helpful diagnostic message
    var diag = 'Illegal 2×3 transition window under δ.';
    if (topStates === 0 && top[1] !== bot[1]) {
      diag = 'No state in top row, yet center cell changed (' + top[1] + ' → ' + bot[1] + '). Violates TM locality!';
    } else if (topStates === 1) {
      diag = 'Transition around state in top row does not match any rule in δ.';
    }
    return {
      legal: false,
      reason: diag,
      matchingRule: null,
      clause: rowIdx !== undefined ? formatForbidClause(rowIdx, centerCol, win) : formatForbidClause(0, 1, win)
    };
  }

  function mutateCell(rows, r, c, sym) {
    return rows.map(function (row, idx) {
      if (idx !== r) return row.slice();
      var copy = row.slice();
      copy[c] = sym;
      return copy;
    });
  }

  function auditTableau(ntm, rows, input) {
    var T = rows.length;
    var width = rows[0].length;
    var allSyms = ntm.states.concat(ntm.tape, [BOUNDARY]);

    // phi_cell: every cell has 1 valid symbol from C
    var cellOk = true;
    for (var i = 0; i < T; i++) {
      for (var j = 0; j < width; j++) {
        if (allSyms.indexOf(rows[i][j]) === -1) cellOk = false;
      }
    }

    // phi_start: row 0 equals expected start row
    var expectedStart = makeStartRow(ntm, input, T);
    var startOk = expectedStart.every(function (s, idx) { return rows[0][idx] === s; });

    // phi_accept: q_accept appears in at least one cell
    var acceptOk = false;
    for (var i2 = 0; i2 < T; i2++) {
      if (rows[i2].indexOf(ntm.accept) !== -1) acceptOk = true;
    }

    // phi_move: all (T-1) x (width-2) 2x3 windows
    var windows = [];
    var illegalWindows = [];
    for (var r = 0; r < T - 1; r++) {
      for (var c = 1; c < width - 1; c++) {
        var win = extractWindow(rows, r, c);
        var check = checkWindowLegal(ntm, win, r, c);
        var entry = {
          row: r,
          centerCol: c,
          window: win,
          legal: check.legal,
          reason: check.reason,
          matchingRule: check.matchingRule,
          clause: check.clause
        };
        windows.push(entry);
        if (!check.legal) illegalWindows.push(entry);
      }
    }

    var moveOk = illegalWindows.length === 0;
    return {
      cellOk: cellOk,
      startOk: startOk,
      moveOk: moveOk,
      acceptOk: acceptOk,
      satisfiable: cellOk && startOk && moveOk && acceptOk,
      windows: windows,
      illegalWindows: illegalWindows
    };
  }

  // Exact clause & variable counts as functions of T = n^k and |C|
  function countClauses(n, k, numStates, numTapeSyms, TOverride) {
    var C = numStates + numTapeSyms + 1; // Q ∪ Γ ∪ {#}
    var T = TOverride || Math.max(2, Math.pow(Math.max(1, n), k));
    var cols = T + 3;
    var numCells = T * cols;
    var numVars = numCells * C;

    // phi_cell: for each cell, 1 at-least-one clause + C*(C-1)/2 at-most-one clauses
    var cellClausesPerCell = 1 + (C * (C - 1)) / 2;
    var phiCellClauses = numCells * cellClausesPerCell;

    // phi_start: T + 3 unit clauses
    var phiStartClauses = cols;

    // phi_move: (T-1)*(T+1) windows; each window has at most |C|^6 forbidding 6-literal clauses
    var numWindows = (T - 1) * (cols - 2);
    var maxWindowClausesPerWin = Math.pow(C, 6);
    var phiMoveUpperBound = numWindows * maxWindowClausesPerWin;

    // phi_accept: 1 big OR clause of length numCells
    var phiAcceptClauses = 1;

    return {
      n: n,
      k: k,
      T: T,
      cols: cols,
      alphabetSize: C,
      numCells: numCells,
      numVars: numVars,
      numWindows: numWindows,
      phiCell: {
        clauses: phiCellClauses,
        formula: 'T(T+3)·(1 + C(|C|,2)) = O(n²ᵏ)'
      },
      phiStart: {
        clauses: phiStartClauses,
        formula: 'T + 3 = O(nᵏ)'
      },
      phiMove: {
        windows: numWindows,
        clausesUpperBound: phiMoveUpperBound,
        formula: '(T−1)(T+1)·O(|C|⁶) = O(n²ᵏ)'
      },
      phiAccept: {
        clauses: phiAcceptClauses,
        literals: numCells,
        formula: '1 clause of T(T+3) literals = O(n²ᵏ)'
      },
      totalBitOrder: 'O(n²ᵏ log n)'
    };
  }

  return {
    BLANK: BLANK,
    BOUNDARY: BOUNDARY,
    PRESETS: PRESETS,
    getPreset: getPreset,
    buildTableau: buildTableau,
    extractWindow: extractWindow,
    checkWindowLegal: checkWindowLegal,
    mutateCell: mutateCell,
    auditTableau: auditTableau,
    countClauses: countClauses
  };
});
