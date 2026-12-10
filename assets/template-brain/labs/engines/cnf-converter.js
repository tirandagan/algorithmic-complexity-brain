(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_cnfConverter = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const EPS_TOKENS = new Set(['eps', 'epsilon', 'ε', 'λ', '""', "''"]);

  function isEpsAlt(str) {
    const t = str.trim();
    return t === '' || EPS_TOKENS.has(t);
  }

  function tokenizeRHS(alt) {
    const trimmed = alt.trim();
    if (isEpsAlt(trimmed)) return [];
    if (/\s/.test(trimmed)) {
      const parts = trimmed.split(/\s+/).filter(Boolean);
      if (parts.length === 1 && EPS_TOKENS.has(parts[0])) return [];
      return parts.filter((p) => !EPS_TOKENS.has(p));
    }
    const tokens = [];
    let i = 0;
    while (i < trimmed.length) {
      if (trimmed[i] === '<') {
        const end = trimmed.indexOf('>', i);
        if (end !== -1) {
          tokens.push(trimmed.slice(i, end + 1));
          i = end + 1;
          continue;
        }
      }
      if (/[A-Z]/.test(trimmed[i])) {
        let j = i + 1;
        while (j < trimmed.length && /[0-9_']/.test(trimmed[j])) j++;
        tokens.push(trimmed.slice(i, j));
        i = j;
        continue;
      }
      tokens.push(trimmed[i]);
      i++;
    }
    return tokens;
  }

  function isVariableToken(tok, lhsSet) {
    if (lhsSet.has(tok)) return true;
    if (/^<.+>$/.test(tok)) return true;
    if (/^[A-Z][A-Za-z0-9_']*$/.test(tok)) return true;
    return false;
  }

  function ruleKey(lhs, rhs) {
    return lhs + ' -> ' + (rhs.length === 0 ? 'ε' : rhs.join(' '));
  }

  function dedupeRules(rules) {
    const seen = new Set();
    const out = [];
    for (const r of rules) {
      const k = ruleKey(r.lhs, r.rhs);
      if (!seen.has(k)) {
        seen.add(k);
        out.push({ lhs: r.lhs, rhs: r.rhs.slice() });
      }
    }
    return out;
  }

  function rebuildMeta(start, rules, extraVars) {
    const lhsSet = new Set([start]);
    for (const r of rules) lhsSet.add(r.lhs);
    if (extraVars) for (const v of extraVars) lhsSet.add(v);

    const variables = [];
    const varSet = new Set();
    const terminals = [];
    const termSet = new Set();

    function addVar(v) {
      if (!varSet.has(v)) {
        varSet.add(v);
        variables.push(v);
      }
    }
    function addTerm(t) {
      if (!termSet.has(t)) {
        termSet.add(t);
        terminals.push(t);
      }
    }

    addVar(start);
    for (const r of rules) {
      addVar(r.lhs);
      for (const sym of r.rhs) {
        if (isVariableToken(sym, lhsSet)) addVar(sym);
        else addTerm(sym);
      }
    }
    return {
      start,
      variables,
      terminals,
      rules: dedupeRules(rules),
    };
  }

  function parseCFG(text) {
    const lines = String(text || '')
      .split(/\r?\n/)
      .map((l) => l.replace(/\/\/.*$/, '').trim())
      .filter((l) => l.length > 0 && !l.startsWith('#'));

    if (lines.length === 0) {
      throw new Error('Grammar is empty. Enter at least one rule like S -> a S b | eps');
    }

    let start = null;
    const rawRules = [];
    const lhsSet = new Set();

    for (const line of lines) {
      const match = line.match(/^(.+?)\s*(?:->|→|::=)\s*(.*)$/);
      if (!match) {
        throw new Error('Could not parse rule line: "' + line + '" (expected A -> rhs)');
      }
      const lhs = match[1].trim();
      if (!lhs || /\s/.test(lhs)) {
        throw new Error('Left-hand side must be a single non-terminal variable: "' + lhs + '"');
      }
      if (start === null) start = lhs;
      lhsSet.add(lhs);
      const rhsPart = match[2];
      const alts = rhsPart.split('|');
      for (const alt of alts) {
        const tokens = tokenizeRHS(alt);
        rawRules.push({ lhs, rhs: tokens });
      }
    }

    return rebuildMeta(start, rawRules, lhsSet);
  }

  function formatCFG(cfg) {
    const byLhs = new Map();
    for (const v of cfg.variables) byLhs.set(v, []);
    for (const r of cfg.rules) {
      if (!byLhs.has(r.lhs)) byLhs.set(r.lhs, []);
      byLhs.get(r.lhs).push(r.rhs.length === 0 ? 'ε' : r.rhs.join(' '));
    }
    const lines = [];
    for (const [lhs, alts] of byLhs.entries()) {
      if (alts.length > 0) {
        lines.push(lhs + ' -> ' + alts.join(' | '));
      }
    }
    return lines.join('\n');
  }

  function validateCNF(cfg) {
    const varSet = new Set(cfg.variables);
    const violations = [];
    for (const r of cfg.rules) {
      const { lhs, rhs } = r;
      if (rhs.length === 0) {
        if (lhs !== cfg.start) {
          violations.push({
            lhs,
            rhs,
            kind: 'epsilon-rule',
            message: `Non-start variable ${lhs} has an ε-rule (${lhs} → ε).`,
          });
        }
      } else if (rhs.length === 1) {
        if (varSet.has(rhs[0])) {
          violations.push({
            lhs,
            rhs,
            kind: 'unit-rule',
            message: `Unit rule ${lhs} → ${rhs[0]} maps one variable to one variable.`,
          });
        }
      } else if (rhs.length === 2) {
        const [b, c] = rhs;
        if (!varSet.has(b) || !varSet.has(c)) {
          violations.push({
            lhs,
            rhs,
            kind: 'mixed-terminal',
            message: `Rule ${lhs} → ${b} ${c} mixes terminal(s) in a length-2 RHS.`,
          });
        } else if (b === cfg.start || c === cfg.start) {
          violations.push({
            lhs,
            rhs,
            kind: 'start-on-rhs',
            message: `Start variable ${cfg.start} appears on RHS of rule ${lhs} → ${b} ${c}.`,
          });
        }
      } else {
        violations.push({
          lhs,
          rhs,
          kind: 'long-rule',
          message: `Rule ${lhs} → ${rhs.join(' ')} has RHS length ${rhs.length} (> 2).`,
        });
      }
    }
    return {
      isCNF: violations.length === 0,
      violations,
    };
  }

  function freshVar(base, usedSet) {
    if (!usedSet.has(base)) {
      usedSet.add(base);
      return base;
    }
    let idx = 1;
    while (usedSet.has(base + idx)) idx++;
    const name = base + idx;
    usedSet.add(name);
    return name;
  }

  function computeNullable(cfg) {
    const nullable = new Set();
    let changed = true;
    while (changed) {
      changed = false;
      for (const r of cfg.rules) {
        if (!nullable.has(r.lhs)) {
          if (r.rhs.length === 0 || r.rhs.every((sym) => nullable.has(sym))) {
            nullable.add(r.lhs);
            changed = true;
          }
        }
      }
    }
    return nullable;
  }

  function convertToCNF(inputCfg) {
    const cfg0 = typeof inputCfg === 'string' ? parseCFG(inputCfg) : inputCfg;
    const steps = [];

    // Step 0: Original
    steps.push({
      step: 0,
      id: 'original',
      title: 'Original Grammar',
      summary: 'Inspect the input CFG and highlight every rule that violates Chomsky Normal Form.',
      cfg: cfg0,
      validation: validateCNF(cfg0),
    });

    const usedVars = new Set(cfg0.variables);

    // Step 1: New Start Variable
    const newStart = freshVar('S0', usedVars);
    const rules1 = [{ lhs: newStart, rhs: [cfg0.start] }, ...cfg0.rules.map((r) => ({ lhs: r.lhs, rhs: r.rhs.slice() }))];
    const cfg1 = rebuildMeta(newStart, rules1, usedVars);
    steps.push({
      step: 1,
      id: 'start',
      title: 'Step 1: Add New Start Variable',
      summary: `Introduce fresh start variable ${newStart} with rule ${newStart} → ${cfg0.start} so the start variable never appears on any RHS.`,
      cfg: cfg1,
      validation: validateCNF(cfg1),
      addedStart: newStart,
    });

    // Step 2: Remove epsilon-rules (except S0 -> eps if original start is nullable)
    const nullable = computeNullable(cfg1);
    const rules2 = [];
    for (const r of cfg1.rules) {
      if (r.rhs.length === 0) continue; // strip all explicit eps rules first
      const nullPositions = [];
      for (let i = 0; i < r.rhs.length; i++) {
        if (nullable.has(r.rhs[i])) nullPositions.push(i);
      }
      if (nullPositions.length > 10) {
        throw new Error(`Rule ${ruleKey(r.lhs, r.rhs)} has too many nullable positions (${nullPositions.length}) for direct subset expansion.`);
      }
      const totalMasks = 1 << nullPositions.length;
      for (let mask = 0; mask < totalMasks; mask++) {
        const omit = new Set();
        for (let b = 0; b < nullPositions.length; b++) {
          if (mask & (1 << b)) omit.add(nullPositions[b]);
        }
        const nextRhs = [];
        for (let i = 0; i < r.rhs.length; i++) {
          if (!omit.has(i)) nextRhs.push(r.rhs[i]);
        }
        if (nextRhs.length === 0) {
          if (r.lhs === newStart) rules2.push({ lhs: newStart, rhs: [] });
        } else if (!(nextRhs.length === 1 && nextRhs[0] === r.lhs)) {
          rules2.push({ lhs: r.lhs, rhs: nextRhs });
        }
      }
    }
    if (nullable.has(newStart)) {
      rules2.push({ lhs: newStart, rhs: [] });
    }
    const cfg2 = rebuildMeta(newStart, rules2, usedVars);
    const nullList = Array.from(nullable).filter((v) => v !== newStart);
    steps.push({
      step: 2,
      id: 'epsilon',
      title: 'Step 2: Eliminate ε-Rules',
      summary:
        nullList.length > 0
          ? `Nullable variables: {${nullList.join(', ')}}. Removed all non-start ε-rules and added combinations omitting nullable occurrences` +
            (nullable.has(newStart) ? ` (kept ${newStart} → ε).` : '.')
          : 'No nullable variables found; no ε-rules needed elimination.',
      cfg: cfg2,
      validation: validateCNF(cfg2),
      nullable: Array.from(nullable),
    });

    // Step 3: Remove unit rules A -> B
    const varSet2 = new Set(cfg2.variables);
    const unitReach = new Map();
    for (const v of cfg2.variables) unitReach.set(v, new Set([v]));
    let changed = true;
    while (changed) {
      changed = false;
      for (const r of cfg2.rules) {
        if (r.rhs.length === 1 && varSet2.has(r.rhs[0])) {
          const from = r.lhs;
          const to = r.rhs[0];
          const reachFrom = unitReach.get(from);
          const reachTo = unitReach.get(to);
          for (const target of reachTo) {
            if (!reachFrom.has(target)) {
              reachFrom.add(target);
              changed = true;
            }
          }
        }
      }
    }
    const nonUnitByLhs = new Map();
    for (const v of cfg2.variables) nonUnitByLhs.set(v, []);
    for (const r of cfg2.rules) {
      const isUnit = r.rhs.length === 1 && varSet2.has(r.rhs[0]);
      if (!isUnit) nonUnitByLhs.get(r.lhs).push(r.rhs);
    }
    const rules3 = [];
    for (const a of cfg2.variables) {
      for (const b of unitReach.get(a)) {
        for (const rhs of nonUnitByLhs.get(b) || []) {
          // Never copy S0 -> eps to another variable (S0 is never reachable from non-S0 anyway)
          if (rhs.length === 0 && a !== newStart) continue;
          rules3.push({ lhs: a, rhs: rhs.slice() });
        }
      }
    }
    const cfg3 = rebuildMeta(newStart, rules3, usedVars);
    steps.push({
      step: 3,
      id: 'unit',
      title: 'Step 3: Eliminate Unit Rules',
      summary: 'Replaced every unit derivation chain A ⇒* B ⇒ u with direct rules A → u and removed all unit rules A → B.',
      cfg: cfg3,
      validation: validateCNF(cfg3),
    });

    // Step 4: Split long rules (length >= 3) into binary chains
    const rules4 = [];
    const tailMemo = new Map();
    let splitCount = 0;

    function binarize(lhs, rhs) {
      if (rhs.length <= 2) {
        rules4.push({ lhs, rhs: rhs.slice() });
        return;
      }
      splitCount++;
      let currLhs = lhs;
      for (let i = 0; i < rhs.length - 2; i++) {
        const tail = rhs.slice(i + 1);
        const tailKey = tail.join('\u0001');
        let nextVar = tailMemo.get(tailKey);
        if (!nextVar) {
          nextVar = freshVar('C', usedVars);
          tailMemo.set(tailKey, nextVar);
          rules4.push({ lhs: currLhs, rhs: [rhs[i], nextVar] });
          currLhs = nextVar;
        } else {
          rules4.push({ lhs: currLhs, rhs: [rhs[i], nextVar] });
          return;
        }
      }
      rules4.push({ lhs: currLhs, rhs: [rhs[rhs.length - 2], rhs[rhs.length - 1]] });
    }

    for (const r of cfg3.rules) {
      binarize(r.lhs, r.rhs);
    }
    const cfg4 = rebuildMeta(newStart, rules4, usedVars);
    steps.push({
      step: 4,
      id: 'split',
      title: 'Step 4: Split Long Rules (RHS Length ≥ 3)',
      summary:
        splitCount > 0
          ? `Split ${splitCount} rule(s) of length ≥ 3 into binary rules using fresh helper variables.`
          : 'All rules already had RHS length ≤ 2; no splitting needed.',
      cfg: cfg4,
      validation: validateCNF(cfg4),
    });

    // Step 5: Replace terminals in length-2 rules
    const varSet4 = new Set(cfg4.variables);
    const termVarMap = new Map();
    const rules5 = [];
    const termRules = [];

    function getTermVar(t) {
      if (termVarMap.has(t)) return termVarMap.get(t);
      const cleanBase = /^[a-z0-9]$/.test(t) ? 'U_' + t : 'U';
      const v = freshVar(cleanBase, usedVars);
      termVarMap.set(t, v);
      termRules.push({ lhs: v, rhs: [t] });
      return v;
    }

    for (const r of cfg4.rules) {
      if (r.rhs.length === 2) {
        const b = varSet4.has(r.rhs[0]) ? r.rhs[0] : getTermVar(r.rhs[0]);
        const c = varSet4.has(r.rhs[1]) ? r.rhs[1] : getTermVar(r.rhs[1]);
        rules5.push({ lhs: r.lhs, rhs: [b, c] });
      } else {
        rules5.push({ lhs: r.lhs, rhs: r.rhs.slice() });
      }
    }
    for (const tr of termRules) rules5.push(tr);

    const cfg5 = rebuildMeta(newStart, rules5, usedVars);
    const finalValidation = validateCNF(cfg5);
    steps.push({
      step: 5,
      id: 'terminals',
      title: 'Step 5: Isolate Terminals in Binary Rules',
      summary:
        termRules.length > 0
          ? `Introduced ${termRules.length} terminal wrapper variable(s) (${termRules.map((r) => r.lhs + ' → ' + r.rhs[0]).join(', ')}). Grammar is now in strict CNF!`
          : 'No terminals appeared in binary rules. Grammar is now in strict CNF!',
      cfg: cfg5,
      validation: finalValidation,
    });

    return {
      steps,
      finalCNF: cfg5,
      isCNF: finalValidation.isCNF,
    };
  }

  // CYK Parser for strict CNF grammars
  function cykParse(cnfCfg, inputStr) {
    const tokens = Array.isArray(inputStr) ? inputStr : String(inputStr).split('');
    const n = tokens.length;

    if (n === 0) {
      const hasEps = cnfCfg.rules.some((r) => r.lhs === cnfCfg.start && r.rhs.length === 0);
      return {
        accepted: hasEps,
        tokens: [],
        table: [],
        tree: hasEps ? { sym: cnfCfg.start, children: [{ sym: 'ε', children: [] }] } : null,
      };
    }

    const termMap = new Map();
    const binRules = [];
    for (const r of cnfCfg.rules) {
      if (r.rhs.length === 1) {
        const t = r.rhs[0];
        if (!termMap.has(t)) termMap.set(t, []);
        termMap.get(t).push(r.lhs);
      } else if (r.rhs.length === 2) {
        binRules.push(r);
      }
    }

    // table[i][j] stores Map<Var, backpointer> for 0 <= i <= j < n
    const table = Array.from({ length: n }, () => Array.from({ length: n }, () => new Map()));

    for (let i = 0; i < n; i++) {
      const lhsList = termMap.get(tokens[i]) || [];
      for (const v of lhsList) {
        if (!table[i][i].has(v)) {
          table[i][i].set(v, { type: 'term', tok: tokens[i] });
        }
      }
    }

    for (let len = 2; len <= n; len++) {
      for (let i = 0; i <= n - len; i++) {
        const j = i + len - 1;
        const cell = table[i][j];
        for (let k = i; k < j; k++) {
          const left = table[i][k];
          const right = table[k + 1][j];
          if (left.size === 0 || right.size === 0) continue;
          for (const r of binRules) {
            if (left.has(r.rhs[0]) && right.has(r.rhs[1])) {
              if (!cell.has(r.lhs)) {
                cell.set(r.lhs, { type: 'bin', k, left: r.rhs[0], right: r.rhs[1] });
              }
            }
          }
        }
      }
    }

    const accepted = table[0][n - 1].has(cnfCfg.start);

    function buildTree(i, j, sym) {
      const bp = table[i][j].get(sym);
      if (!bp) return null;
      if (bp.type === 'term') {
        return { sym, children: [{ sym: bp.tok, children: [] }] };
      }
      return {
        sym,
        children: [buildTree(i, bp.k, bp.left), buildTree(bp.k + 1, j, bp.right)],
      };
    }

    const plainTable = table.map((row) => row.map((cell) => Array.from(cell.keys())));
    return {
      accepted,
      tokens,
      table: plainTable,
      tree: accepted ? buildTree(0, n - 1, cnfCfg.start) : null,
    };
  }

  // Independent Earley recognizer for arbitrary CFGs (handles left recursion, eps-rules, unit cycles)
  function earleyRecognize(cfg, inputStr) {
    const tokens = Array.isArray(inputStr) ? inputStr : String(inputStr).split('');
    const n = tokens.length;
    const varSet = new Set(cfg.variables);
    const rulesByLhs = new Map();
    for (const v of cfg.variables) rulesByLhs.set(v, []);
    for (const r of cfg.rules) {
      if (!rulesByLhs.has(r.lhs)) rulesByLhs.set(r.lhs, []);
      rulesByLhs.get(r.lhs).push(r);
    }

    const nullable = computeNullable(cfg);
    const START_AUG = '__START__';
    const augRule = { lhs: START_AUG, rhs: [cfg.start] };

    const charts = Array.from({ length: n + 1 }, () => []);
    const chartSets = Array.from({ length: n + 1 }, () => new Set());

    function addItem(pos, ruleIdx, rule, dot, origin) {
      const key = `${rule.lhs}|${rule.rhs.join(',')}|${dot}|${origin}`;
      if (!chartSets[pos].has(key)) {
        chartSets[pos].add(key);
        charts[pos].push({ rule, dot, origin });
      }
    }

    addItem(0, -1, augRule, 0, 0);

    for (let i = 0; i <= n; i++) {
      for (let idx = 0; idx < charts[i].length; idx++) {
        const item = charts[i][idx];
        const { rule, dot, origin } = item;
        if (dot < rule.rhs.length) {
          const nextSym = rule.rhs[dot];
          if (varSet.has(nextSym)) {
            // Predictor
            const prods = rulesByLhs.get(nextSym) || [];
            for (const p of prods) {
              addItem(i, 0, p, 0, i);
            }
            // Aycock-Horspool nullable advancement so eps-rules never miss completions
            if (nullable.has(nextSym)) {
              addItem(i, 0, rule, dot + 1, origin);
            }
          } else if (i < n && nextSym === tokens[i]) {
            // Scanner
            addItem(i + 1, 0, rule, dot + 1, origin);
          }
        } else {
          // Completer
          const lhs = rule.lhs;
          for (let j = 0; j < charts[origin].length; j++) {
            const prev = charts[origin][j];
            if (prev.dot < prev.rule.rhs.length && prev.rule.rhs[prev.dot] === lhs) {
              addItem(i, 0, prev.rule, prev.dot + 1, prev.origin);
            }
          }
        }
      }
    }

    return charts[n].some((it) => it.rule.lhs === START_AUG && it.dot === 1 && it.origin === 0);
  }

  function generateShortStrings(alphabet, maxLen, maxCount) {
    const limit = maxCount || 256;
    const out = [''];
    if (alphabet.length === 0) return out;
    let frontier = [''];
    for (let len = 1; len <= maxLen && out.length < limit; len++) {
      const next = [];
      for (const s of frontier) {
        for (const a of alphabet) {
          const cand = s + a;
          out.push(cand);
          next.push(cand);
          if (out.length >= limit) break;
        }
        if (out.length >= limit) break;
      }
      frontier = next;
    }
    return out;
  }

  function verifyLanguageEquivalence(origCfg, cnfCfg, maxLen) {
    const alphabet = origCfg.terminals.slice();
    const limitLen = typeof maxLen === 'number' ? maxLen : alphabet.length <= 2 ? 5 : 4;
    const strings = generateShortStrings(alphabet, limitLen, 160);
    const results = [];
    let mismatches = 0;
    const acceptedStrings = [];

    for (const s of strings) {
      const origAcc = earleyRecognize(origCfg, s);
      const cykRes = cykParse(cnfCfg, s);
      const match = origAcc === cykRes.accepted;
      if (!match) mismatches++;
      if (cykRes.accepted) acceptedStrings.push(s === '' ? 'ε' : s);
      results.push({
        string: s,
        origAccepted: origAcc,
        cnfAccepted: cykRes.accepted,
        match,
      });
    }

    return {
      equivalent: mismatches === 0,
      testedCount: strings.length,
      maxLen: limitLen,
      mismatches,
      acceptedStrings,
      results,
    };
  }

  const PRESETS = [
    {
      id: 'bhatt-l5',
      name: 'Lecture 5 (Slides 27–30): Even 0s',
      description: 'Bhatt’s worked CNF conversion example with two nullable variables.',
      grammar: 'X -> Y X Y | Y | eps\nY -> 0 0 | eps',
      sampleString: '0000',
    },
    {
      id: 'sipser-ex214',
      name: 'Sipser Ex. 2.10 / 2.14: S → ASA | aB',
      description: 'Classic textbook conversion with cascading ε-rules and unit rules.',
      grammar: 'S -> A S A | a B\nA -> B | S\nB -> b | eps',
      sampleString: 'baba',
    },
    {
      id: 'anbn',
      name: 'Balanced aⁿbⁿ (n ≥ 0)',
      description: 'Classic non-regular CFL with start variable on RHS and ε-rule.',
      grammar: 'S -> a S b | eps',
      sampleString: 'aabb',
    },
    {
      id: 'palindromes',
      name: 'Binary Palindromes (L7 Slides 13–43)',
      description: 'All strings w = wᴿ over {0, 1}, showcasing terminal isolation and ε-preservation.',
      grammar: 'S -> 0 S 0 | 1 S 1 | 0 | 1 | eps',
      sampleString: '0110',
    },
  ];

  return {
    parseCFG,
    formatCFG,
    validateCNF,
    computeNullable,
    convertToCNF,
    cykParse,
    earleyRecognize,
    verifyLanguageEquivalence,
    PRESETS,
  };
});
