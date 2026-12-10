(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_computationHistoryPcp = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const PRESETS = {
    'one-step': {
      id: 'one-step',
      name: '1. Single Right Move (q0,0 -> q_acc,1,R)',
      description: 'Minimal 1-step accepting TM on w = 0. Shows start domino, right move, Pac-Man absorption, and closer in 6 tiles.',
      states: ['q0', 'q_acc', 'q_rej'],
      startState: 'q0',
      acceptState: 'q_acc',
      rejectState: 'q_rej',
      tapeAlphabet: ['0', '1', '_'],
      blank: '_',
      input: '0',
      transitions: [
        { state: 'q0', read: '0', nextState: 'q_acc', write: '1', dir: 'R' }
      ]
    },
    'two-step-right': {
      id: 'two-step-right',
      name: '2. Two Right Moves (w = ab)',
      description: 'Rewrites "ab" to "ba" across 2 transitions, showing copy tiles [b/b], [a/a] and 2 Pac-Man rounds.',
      states: ['q0', 'q1', 'q_acc', 'q_rej'],
      startState: 'q0',
      acceptState: 'q_acc',
      rejectState: 'q_rej',
      tapeAlphabet: ['a', 'b', '_'],
      blank: '_',
      input: 'ab',
      transitions: [
        { state: 'q0', read: 'a', nextState: 'q1', write: 'b', dir: 'R' },
        { state: 'q1', read: 'b', nextState: 'q_acc', write: 'a', dir: 'R' }
      ]
    },
    'left-move': {
      id: 'left-move',
      name: '3. Right then Left Move (Sipser Part 3 cqa/rcb)',
      description: 'Steps right then moves LEFT on w = 01, activating a 3-token left-move domino [1 q1 1 / q_acc 1 0] and right-side Pac-Man.',
      states: ['q0', 'q1', 'q_acc', 'q_rej'],
      startState: 'q0',
      acceptState: 'q_acc',
      rejectState: 'q_rej',
      tapeAlphabet: ['0', '1', '_'],
      blank: '_',
      input: '01',
      transitions: [
        { state: 'q0', read: '0', nextState: 'q1', write: '1', dir: 'R' },
        { state: 'q1', read: '1', nextState: 'q_acc', write: '0', dir: 'L' }
      ]
    },
    'blank-expand': {
      id: 'blank-expand',
      name: '4. Right-End Blank Expansion (Sipser Part 4 #/_#)',
      description: 'Steps off the right end of w = 0 onto a blank cell, triggering the tape-extension domino [# / _ #] before accepting.',
      states: ['q0', 'q1', 'q_acc', 'q_rej'],
      startState: 'q0',
      acceptState: 'q_acc',
      rejectState: 'q_rej',
      tapeAlphabet: ['0', '1', '_'],
      blank: '_',
      input: '0',
      transitions: [
        { state: 'q0', read: '0', nextState: 'q1', write: '1', dir: 'R' },
        { state: 'q1', read: '_', nextState: 'q_acc', write: '1', dir: 'R' }
      ]
    }
  };

  function getPresets() {
    return Object.keys(PRESETS).map(function (k) {
      return PRESETS[k];
    });
  }

  function getPreset(id) {
    return PRESETS[id] || PRESETS['one-step'];
  }

  /**
   * Simulate a deterministic 1-tape TM and return configuration token arrays.
   * Each configuration is an array of tokens [left..., state, right...].
   */
  function simulateTM(tm, inputStr, maxSteps) {
    const limit = maxSteps || 40;
    const blank = tm.blank || '_';
    const raw = String(inputStr !== undefined ? inputStr : tm.input);
    const tape = raw.length > 0 ? raw.split('') : [blank];
    let head = 0;
    let state = tm.startState;

    function snapshot() {
      const arr = [];
      for (let i = 0; i < tape.length; i++) {
        if (i === head) arr.push(state);
        arr.push(tape[i]);
      }
      if (head === tape.length) arr.push(state);
      return arr;
    }

    const configs = [snapshot()];
    let steps = 0;

    while (state !== tm.acceptState && state !== tm.rejectState && steps < limit) {
      if (head === tape.length) {
        tape.push(blank);
        // Update the previous snapshot to include the newly materialized blank so MPCP aligns cleanly
        configs[configs.length - 1].push(blank);
      }
      const sym = tape[head];
      let rule = null;
      for (let i = 0; i < tm.transitions.length; i++) {
        const t = tm.transitions[i];
        if (t.state === state && t.read === sym) {
          rule = t;
          break;
        }
      }
      if (!rule) {
        state = tm.rejectState;
        configs.push(snapshot());
        steps++;
        break;
      }
      tape[head] = rule.write;
      state = rule.nextState;
      if (rule.dir === 'R') {
        head += 1;
      } else if (rule.dir === 'L') {
        head = Math.max(0, head - 1);
      }
      configs.push(snapshot());
      steps++;
    }

    return {
      accepted: state === tm.acceptState,
      halted: state === tm.acceptState || state === tm.rejectState,
      finalState: state,
      steps: steps,
      configs: configs
    };
  }

  /**
   * Build Sipser's 6-part MPCP dominoes for (tm, inputStr).
   */
  function buildMpcpDominoes(tm, inputStr) {
    const blank = tm.blank || '_';
    const raw = String(inputStr !== undefined ? inputStr : tm.input);
    const wTokens = raw.length > 0 ? raw.split('') : [blank];
    const dominoes = [];
    let nextId = 1;

    function add(part, role, top, bot) {
      dominoes.push({
        id: nextId++,
        part: part,
        role: role,
        top: top.slice(),
        bot: bot.slice()
      });
    }

    // Part 1: Starting domino [# / # q0 w1 ... wn #]
    add(1, 'Start (forced 1st in MPCP)', ['#'], ['#', tm.startState].concat(wTokens).concat(['#']));

    // Part 2: Right-moving transitions [q a / b r]
    for (let i = 0; i < tm.transitions.length; i++) {
      const tr = tm.transitions[i];
      if (tr.state === tm.rejectState) continue;
      if (tr.dir === 'R') {
        add(2, 'Right move: delta(' + tr.state + ',' + tr.read + ')=(' + tr.nextState + ',' + tr.write + ',R)',
          [tr.state, tr.read], [tr.write, tr.nextState]);
      }
    }

    // Part 3: Left-moving transitions [c q a / r c b] for every c in Gamma
    for (let i = 0; i < tm.transitions.length; i++) {
      const tr = tm.transitions[i];
      if (tr.state === tm.rejectState) continue;
      if (tr.dir === 'L') {
        for (let j = 0; j < tm.tapeAlphabet.length; j++) {
          const c = tm.tapeAlphabet[j];
          add(3, 'Left move (c=' + c + '): delta(' + tr.state + ',' + tr.read + ')=(' + tr.nextState + ',' + tr.write + ',L)',
            [c, tr.state, tr.read], [tr.nextState, c, tr.write]);
        }
      }
    }

    // Part 4: Copy tiles [a / a], delimiter [# / #], and blank expansion [# / _ #]
    for (let j = 0; j < tm.tapeAlphabet.length; j++) {
      const a = tm.tapeAlphabet[j];
      add(4, 'Copy tape symbol ' + a, [a], [a]);
    }
    add(4, 'Delimiter copy', ['#'], ['#']);
    add(4, 'Right-end blank expansion', ['#'], [blank, '#']);

    // Part 5: Pac-Man accepting-state absorption tiles
    for (let j = 0; j < tm.tapeAlphabet.length; j++) {
      const a = tm.tapeAlphabet[j];
      add(5, 'Pac-Man eat left ' + a, [a, tm.acceptState], [tm.acceptState]);
      add(5, 'Pac-Man eat right ' + a, [tm.acceptState, a], [tm.acceptState]);
    }

    // Part 6: Closing domino [q_accept # # / #]
    add(6, 'Closing domino (seals match)', [tm.acceptState, '#', '#'], ['#']);

    return dominoes;
  }

  /**
   * Sipser Part 7 "Star Trick": convert MPCP dominoes into standard PCP dominoes
   * where ONLY domino 1 starts with the same first token (*) on both top and bottom.
   */
  function applyPart7StarTrick(mpcpDominoes) {
    function starLeft(tokens) {
      const out = [];
      for (let i = 0; i < tokens.length; i++) {
        out.push('*');
        out.push(tokens[i]);
      }
      return out;
    }
    function starRight(tokens) {
      const out = [];
      for (let i = 0; i < tokens.length; i++) {
        out.push(tokens[i]);
        out.push('*');
      }
      return out;
    }
    function starBoth(tokens) {
      const out = ['*'];
      for (let i = 0; i < tokens.length; i++) {
        out.push(tokens[i]);
        out.push('*');
      }
      return out;
    }

    const pcp = [];
    let nextId = 1;
    // Special starting tile [*t1 / *b1*]
    const d1 = mpcpDominoes[0];
    pcp.push({
      id: nextId++,
      part: 7,
      sourceMpcpId: d1.id,
      role: 'Part 7 forced start (*t1 / *b1*) — ONLY tile matching on 1st token "*"',
      top: starLeft(d1.top),
      bot: starBoth(d1.bot)
    });

    // Regular tiles [*ti / bi*] for all i = 1..k
    for (let i = 0; i < mpcpDominoes.length; i++) {
      const d = mpcpDominoes[i];
      pcp.push({
        id: nextId++,
        part: d.part,
        sourceMpcpId: d.id,
        role: 'Star-padded: ' + d.role,
        top: starLeft(d.top),
        bot: starRight(d.bot)
      });
    }

    // Special end tile [*<> / <>]
    pcp.push({
      id: nextId++,
      part: 7,
      sourceMpcpId: null,
      role: 'Part 7 end tile (*<> / <>) — cancels trailing "*" to close match',
      top: ['*', '<>'],
      bot: ['<>']
    });

    return pcp;
  }

  function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }

  function findDominoId(dominoes, top, bot) {
    for (let i = 0; i < dominoes.length; i++) {
      if (arraysEqual(dominoes[i].top, top) && arraysEqual(dominoes[i].bot, bot)) {
        return dominoes[i].id;
      }
    }
    return -1;
  }

  /**
   * Construct the exact MPCP domino sequence (1-based domino IDs) that spells
   * the accepting computation history + Pac-Man clean-up + closing tile.
   */
  function buildAcceptingMatchSequence(tm, inputStr) {
    const blank = tm.blank || '_';
    const raw = String(inputStr !== undefined ? inputStr : tm.input);
    const sim = simulateTM(tm, raw, 30);
    const dominoes = buildMpcpDominoes(tm, raw);

    if (!sim.accepted) {
      return { ok: false, error: 'TM does not accept input within step limit; no MPCP match exists.', dominoes: dominoes, sequence: [] };
    }

    // Track current bottom configuration (starts with C1 from domino 1)
    const seq = [1]; // Part 1 starting domino
    let cur = [tm.startState].concat(raw.length > 0 ? raw.split('') : [blank]);

    const stateSet = new Set(tm.states);

    // Phase A: simulate transitions until acceptState appears in cur
    let safety = 0;
    while (cur.indexOf(tm.acceptState) === -1 && safety < 30) {
      safety++;
      const qIdx = cur.findIndex(function (tok) { return stateSet.has(tok); });
      const q = cur[qIdx];

      // If head is at very end of cur, we should have expanded blank on previous delimiter!
      // Instead, we check ahead after each step whether the NEXT state is at end of nextCfg.
      const readSym = cur[qIdx + 1];
      const rule = tm.transitions.find(function (t) { return t.state === q && t.read === readSym; });
      if (!rule) {
        return { ok: false, error: 'Missing transition during MPCP match generation.', dominoes: dominoes, sequence: seq };
      }

      const nextCfg = [];
      let i = 0;
      while (i < cur.length) {
        if (rule.dir === 'R' && i === qIdx) {
          const id = findDominoId(dominoes, [q, readSym], [rule.write, rule.nextState]);
          seq.push(id);
          nextCfg.push(rule.write, rule.nextState);
          i += 2;
        } else if (rule.dir === 'L' && i === qIdx - 1) {
          const leftSym = cur[qIdx - 1];
          const id = findDominoId(dominoes, [leftSym, q, readSym], [rule.nextState, leftSym, rule.write]);
          seq.push(id);
          nextCfg.push(rule.nextState, leftSym, rule.write);
          i += 3;
        } else {
          const sym = cur[i];
          const id = findDominoId(dominoes, [sym], [sym]);
          seq.push(id);
          nextCfg.push(sym);
          i += 1;
        }
      }

      // Check if nextCfg has a non-accepting state at its very last position (needs blank expansion!)
      const nextQIdx = nextCfg.findIndex(function (tok) { return stateSet.has(tok); });
      if (nextCfg[nextQIdx] !== tm.acceptState && nextQIdx === nextCfg.length - 1) {
        const expId = findDominoId(dominoes, ['#'], [blank, '#']);
        seq.push(expId);
        nextCfg.push(blank);
      } else {
        const hashId = findDominoId(dominoes, ['#'], ['#']);
        seq.push(hashId);
      }
      cur = nextCfg;
    }

    // Phase B: Pac-Man rounds until cur === [q_accept]
    while (cur.length > 1 && safety < 60) {
      safety++;
      const qIdx = cur.indexOf(tm.acceptState);
      const nextCfg = [];
      let ate = false;
      let i = 0;
      while (i < cur.length) {
        if (!ate && qIdx > 0 && i === qIdx - 1) {
          const id = findDominoId(dominoes, [cur[i], tm.acceptState], [tm.acceptState]);
          seq.push(id);
          nextCfg.push(tm.acceptState);
          ate = true;
          i += 2;
        } else if (!ate && qIdx === 0 && i === 0 && cur.length > 1) {
          const id = findDominoId(dominoes, [tm.acceptState, cur[1]], [tm.acceptState]);
          seq.push(id);
          nextCfg.push(tm.acceptState);
          ate = true;
          i += 2;
        } else {
          const id = findDominoId(dominoes, [cur[i]], [cur[i]]);
          seq.push(id);
          nextCfg.push(cur[i]);
          i += 1;
        }
      }
      seq.push(findDominoId(dominoes, ['#'], ['#']));
      cur = nextCfg;
    }

    // Phase C: Closing domino [q_accept # # / #]
    const closeId = findDominoId(dominoes, [tm.acceptState, '#', '#'], ['#']);
    seq.push(closeId);

    return {
      ok: true,
      dominoes: dominoes,
      sequence: seq,
      simulation: sim
    };
  }

  /**
   * Evaluate a sequence of 1-based domino IDs step by step.
   */
  function evaluateDominoSequence(dominoes, idSequence, requireStartFirst) {
    const byId = {};
    for (let i = 0; i < dominoes.length; i++) {
      byId[dominoes[i].id] = dominoes[i];
    }

    const top = [];
    const bot = [];
    const frames = [];
    let prefixOk = true;
    let error = null;

    for (let step = 0; step < idSequence.length; step++) {
      const id = idSequence[step];
      const d = byId[id];
      if (!d) {
        prefixOk = false;
        error = 'Unknown domino id ' + id + ' at step ' + (step + 1);
        break;
      }
      if (requireStartFirst && step === 0 && id !== 1) {
        prefixOk = false;
        error = 'MPCP requires the match to start with domino #1.';
      }

      const topStart = top.length;
      const botStart = bot.length;
      for (let k = 0; k < d.top.length; k++) top.push(d.top[k]);
      for (let k = 0; k < d.bot.length; k++) bot.push(d.bot[k]);

      if (prefixOk) {
        const minLen = Math.min(top.length, bot.length);
        for (let idx = 0; idx < minLen; idx++) {
          if (top[idx] !== bot[idx]) {
            prefixOk = false;
            error = 'Mismatch at token index ' + idx + ': top has "' + top[idx] + '" vs bottom "' + bot[idx] + '".';
            break;
          }
        }
      }

      const lag = bot.length >= top.length
        ? bot.slice(top.length)
        : top.slice(bot.length);
      const leader = bot.length > top.length ? 'bottom' : (top.length > bot.length ? 'top' : 'tied');
      const isMatch = prefixOk && top.length > 0 && top.length === bot.length;

      frames.push({
        step: step + 1,
        domino: d,
        topStart: topStart,
        topEnd: top.length,
        botStart: botStart,
        botEnd: bot.length,
        top: top.slice(),
        bot: bot.slice(),
        lag: lag,
        leader: leader,
        prefixOk: prefixOk,
        isMatch: isMatch,
        error: error
      });

      if (!prefixOk) break;
    }

    const last = frames.length > 0 ? frames[frames.length - 1] : {
      top: [], bot: [], lag: [], leader: 'tied', prefixOk: true, isMatch: false, error: null
    };

    return {
      ok: prefixOk,
      isMatch: last.isMatch,
      top: last.top,
      bot: last.bot,
      lag: last.lag,
      leader: last.leader,
      error: last.error,
      frames: frames
    };
  }

  /**
   * Exact LBA configuration counter: N = q * n * g^n (Sipser Lemma 5.8).
   * Uses BigInt so arbitrarily large values remain exact.
   */
  function countLbaConfigurations(q, n, g) {
    const qInt = Math.max(1, Math.floor(Number(q) || 1));
    const nInt = Math.max(0, Math.floor(Number(n) || 0));
    const gInt = Math.max(1, Math.floor(Number(g) || 1));
    const effN = nInt === 0 ? 1 : nInt;

    const qB = BigInt(qInt);
    const nB = BigInt(effN);
    const gB = BigInt(gInt);

    // Guard exponent against browser freeze while supporting generous range
    const clampedN = Math.min(effN, 500);
    const gPow = gB ** BigInt(clampedN);
    const total = qB * BigInt(clampedN) * gPow;
    const exactStr = total.toString();
    const digits = exactStr.length;

    let sciStr = exactStr;
    if (digits > 12) {
      sciStr = exactStr[0] + '.' + exactStr.slice(1, 5) + ' × 10^' + (digits - 1);
    }

    let comparison = 'Easily simulated on a laptop in milliseconds.';
    if (digits > 80) {
      comparison = 'Exceeds the ~10^80 atoms in the observable universe — still strictly FINITE, so A_LBA is decidable!';
    } else if (digits > 15) {
      comparison = 'Too large to brute-force in practice, yet finite — Pigeonhole Principle guarantees termination!';
    } else if (digits > 6) {
      comparison = 'Millions to trillions of configurations — finite loop bound for Theorem 5.9.';
    }

    return {
      q: qInt,
      n: nInt,
      effectiveN: clampedN,
      g: gInt,
      clamped: effN > 500,
      exactBigInt: total,
      exactString: exactStr,
      scientific: sciStr,
      digits: digits,
      formula: qInt + ' × ' + clampedN + ' × ' + gInt + '^' + clampedN,
      comparison: comparison
    };
  }

  return {
    getPresets: getPresets,
    getPreset: getPreset,
    simulateTM: simulateTM,
    buildMpcpDominoes: buildMpcpDominoes,
    applyPart7StarTrick: applyPart7StarTrick,
    buildAcceptingMatchSequence: buildAcceptingMatchSequence,
    evaluateDominoSequence: evaluateDominoSequence,
    countLbaConfigurations: countLbaConfigurations
  };
});
