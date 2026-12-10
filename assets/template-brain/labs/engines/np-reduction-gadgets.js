(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_npReductionGadgets = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const PRESETS = [
    {
      id: 'slide9',
      name: 'L15 Slide 9: (¬x₁ ∨ x₂ ∨ x₃) ∧ (x₁ ∨ ¬x₂ ∨ x₃) ∧ (¬x₁ ∨ x₂ ∨ x₄)',
      formulaText: '(!x1 | x2 | x3) & (x1 | !x2 | x3) & (!x1 | x2 | x4)',
      defaultAssignment: { x1: false, x2: false, x3: true, x4: false }
    },
    {
      id: 'slide29',
      name: 'L15 Slide 29 (SUBSET-SUM): (¬x₁ ∨ x₂ ∨ x₃) ∧ (x₁ ∨ ¬x₂ ∨ x₃) ∧ (¬x₁ ∨ ¬x₂ ∨ ¬x₃)',
      formulaText: '(!x1 | x2 | x3) & (x1 | !x2 | x3) & (!x1 | !x2 | !x3)',
      defaultAssignment: { x1: true, x2: false, x3: true }
    },
    {
      id: 'sipser-clique',
      name: 'Sipser Fig. 7.33: (x₁ ∨ x₁ ∨ x₂) ∧ (¬x₁ ∨ ¬x₂ ∨ ¬x₂) ∧ (¬x₁ ∨ x₂ ∨ x₂)',
      formulaText: '(x1 | x1 | x2) & (!x1 | !x2 | !x2) & (!x1 | x2 | x2)',
      defaultAssignment: { x1: false, x2: true }
    },
    {
      id: 'unsat',
      name: 'Unsatisfiable: (x₁ ∨ x₁ ∨ x₁) ∧ (¬x₁ ∨ ¬x₁ ∨ ¬x₁)',
      formulaText: '(x1 | x1 | x1) & (!x1 | !x1 | !x1)',
      defaultAssignment: { x1: true }
    }
  ];

  function getPreset(id) {
    return PRESETS.find(function (p) { return p.id === id; }) || PRESETS[0];
  }

  function litLabel(lit) {
    return (lit.neg ? '¬' : '') + lit.var;
  }

  function areContradictory(a, b) {
    return a.var === b.var && a.neg !== b.neg;
  }

  function parse3CNF(text) {
    var raw = (text || '').trim();
    if (!raw) throw new Error('Formula cannot be empty.');
    var norm = raw
      .replace(/∧/g, '&')
      .replace(/∨/g, '|')
      .replace(/¬|~/g, '!')
      .replace(/\bAND\b/gi, '&')
      .replace(/\bOR\b/gi, '|');

    var clauseStrs = norm.split('&').map(function (s) { return s.trim(); }).filter(Boolean);
    if (clauseStrs.length === 0) throw new Error('No clauses found.');

    var varSet = {};
    var clauses = clauseStrs.map(function (cs, idx) {
      var stripped = cs.replace(/^\(/, '').replace(/\)$/, '').trim();
      var litParts = stripped.split('|').map(function (s) { return s.trim(); }).filter(Boolean);
      if (litParts.length !== 3) {
        throw new Error('Clause ' + (idx + 1) + ' must have exactly 3 literals (got ' + litParts.length + ').');
      }
      return litParts.map(function (lp) {
        var neg = false;
        var v = lp;
        while (v.startsWith('!')) {
          neg = !neg;
          v = v.slice(1).trim();
        }
        if (!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(v)) {
          throw new Error('Invalid variable name "' + lp + '" in clause ' + (idx + 1) + '.');
        }
        varSet[v] = true;
        return { var: v, neg: neg };
      });
    });

    var vars = Object.keys(varSet).sort(function (a, b) {
      return a.localeCompare(b, undefined, { numeric: true });
    });
    return { vars: vars, clauses: clauses };
  }

  function evalLiteral(lit, assignment) {
    var val = Boolean(assignment[lit.var]);
    return lit.neg ? !val : val;
  }

  function evaluateFormula(formula, assignment) {
    var clauseResults = formula.clauses.map(function (cl) {
      var trueCount = 0;
      cl.forEach(function (lit) { if (evalLiteral(lit, assignment)) trueCount++; });
      return { satisfied: trueCount > 0, trueCount: trueCount };
    });
    return {
      satisfied: clauseResults.every(function (c) { return c.satisfied; }),
      clauseResults: clauseResults
    };
  }

  // ==================== 1. 3SAT <=_P CLIQUE (Sipser Theorem 7.32) ====================
  function buildCliqueGadget(formula) {
    var nodes = [];
    var edges = [];
    var k = formula.clauses.length;

    for (var r = 0; r < k; r++) {
      for (var p = 0; p < 3; p++) {
        var lit = formula.clauses[r][p];
        nodes.push({
          id: 'c' + r + '_' + p,
          clause: r,
          pos: p,
          lit: lit,
          label: litLabel(lit)
        });
      }
    }

    for (var i = 0; i < nodes.length; i++) {
      for (var j = i + 1; j < nodes.length; j++) {
        if (nodes[i].clause !== nodes[j].clause && !areContradictory(nodes[i].lit, nodes[j].lit)) {
          edges.push([nodes[i].id, nodes[j].id]);
        }
      }
    }

    return {
      type: 'clique',
      targetK: k,
      nodes: nodes,
      edges: edges
    };
  }

  function assignmentToClique(formula, gadget, assignment) {
    var ev = evaluateFormula(formula, assignment);
    var selected = [];
    for (var r = 0; r < formula.clauses.length; r++) {
      var cl = formula.clauses[r];
      for (var p = 0; p < 3; p++) {
        if (evalLiteral(cl[p], assignment)) {
          selected.push('c' + r + '_' + p);
          break;
        }
      }
    }
    var check = verifyCliqueAndExtract(formula, gadget, selected);
    return {
      valid: ev.satisfied && check.valid,
      selectedIds: selected,
      reason: ev.satisfied
        ? 'Satisfying assignment selects 1 true literal per triple → valid ' + gadget.targetK + '-clique!'
        : 'Assignment does not satisfy all clauses (only ' + selected.length + '/' + gadget.targetK + ' triples have a true literal).'
    };
  }

  function verifyCliqueAndExtract(formula, gadget, selectedIds) {
    var unique = Array.from(new Set(selectedIds));
    var nodeMap = {};
    gadget.nodes.forEach(function (n) { nodeMap[n.id] = n; });
    var edgeSet = {};
    gadget.edges.forEach(function (e) {
      edgeSet[e[0] + '|' + e[1]] = true;
      edgeSet[e[1] + '|' + e[0]] = true;
    });

    var missingEdges = [];
    for (var i = 0; i < unique.length; i++) {
      for (var j = i + 1; j < unique.length; j++) {
        if (!edgeSet[unique[i] + '|' + unique[j]]) {
          missingEdges.push([unique[i], unique[j]]);
        }
      }
    }

    var isClique = missingEdges.length === 0;
    var sizeOk = unique.length === gadget.targetK;
    var valid = isClique && sizeOk;

    var extracted = {};
    formula.vars.forEach(function (v) { extracted[v] = false; });
    if (valid) {
      unique.forEach(function (id) {
        var nd = nodeMap[id];
        if (nd) extracted[nd.lit.var] = !nd.lit.neg;
      });
    }

    var reason = '';
    if (!isClique) {
      reason = 'Not a clique: missing edge between ' + missingEdges[0][0] + ' and ' + missingEdges[0][1] + ' (same clause or contradictory literals).';
    } else if (!sizeOk) {
      reason = 'Valid clique of size ' + unique.length + ', but need size k = ' + gadget.targetK + '.';
    } else {
      reason = 'Valid ' + gadget.targetK + '-clique! Extracted satisfying assignment: ' +
        formula.vars.map(function (v) { return v + '=' + (extracted[v] ? 'T' : 'F'); }).join(', ');
    }

    return {
      valid: valid,
      isClique: isClique,
      size: unique.length,
      targetK: gadget.targetK,
      extractedAssignment: valid ? extracted : null,
      formulaSatisfied: valid ? evaluateFormula(formula, extracted).satisfied : false,
      reason: reason
    };
  }

  // ==================== 2. 3SAT <=_P VERTEX-COVER (Sipser Theorem 7.44) ====================
  function buildVertexCoverGadget(formula) {
    var nodes = [];
    var edges = [];
    var n = formula.vars.length;
    var k = formula.clauses.length;

    // Variable gadgets: pair (v_x_T, v_x_F)
    formula.vars.forEach(function (v, idx) {
      var idT = 'v_' + v + '_T';
      var idF = 'v_' + v + '_F';
      nodes.push({ id: idT, kind: 'var', var: v, neg: false, varIndex: idx, label: v });
      nodes.push({ id: idF, kind: 'var', var: v, neg: true, varIndex: idx, label: '¬' + v });
      edges.push([idT, idF]);
    });

    // Clause gadgets: triangles + links to variable gadgets
    for (var r = 0; r < k; r++) {
      var ids = [];
      for (var p = 0; p < 3; p++) {
        var lit = formula.clauses[r][p];
        var cid = 'c' + r + '_' + p;
        ids.push(cid);
        nodes.push({ id: cid, kind: 'clause', clause: r, pos: p, lit: lit, label: litLabel(lit) });
        var targetVarId = 'v_' + lit.var + (lit.neg ? '_F' : '_T');
        edges.push([cid, targetVarId]);
      }
      edges.push([ids[0], ids[1]]);
      edges.push([ids[1], ids[2]]);
      edges.push([ids[0], ids[2]]);
    }

    return {
      type: 'vertex-cover',
      targetK: n + 2 * k,
      n: n,
      k: k,
      nodes: nodes,
      edges: edges
    };
  }

  function assignmentToVertexCover(formula, gadget, assignment) {
    var ev = evaluateFormula(formula, assignment);
    var selected = [];
    formula.vars.forEach(function (v) {
      selected.push('v_' + v + (assignment[v] ? '_T' : '_F'));
    });
    for (var r = 0; r < formula.clauses.length; r++) {
      var cl = formula.clauses[r];
      var leaveOut = -1;
      for (var p = 0; p < 3; p++) {
        if (evalLiteral(cl[p], assignment)) {
          leaveOut = p;
          break;
        }
      }
      // If clause is unsatisfied, leaveOut = 0 (will leave cross-edge uncovered!)
      if (leaveOut === -1) leaveOut = 0;
      for (var p2 = 0; p2 < 3; p2++) {
        if (p2 !== leaveOut) selected.push('c' + r + '_' + p2);
      }
    }
    var check = verifyVertexCoverAndExtract(formula, gadget, selected);
    return {
      valid: ev.satisfied && check.valid,
      selectedIds: selected,
      reason: check.valid
        ? 'Satisfying assignment produces a vertex cover of size n + 2k = ' + gadget.targetK + '!'
        : 'Assignment leaves at least one clause unsatisfied → its cross-edge is uncovered!'
    };
  }

  function verifyVertexCoverAndExtract(formula, gadget, selectedIds) {
    var sel = {};
    var unique = Array.from(new Set(selectedIds));
    unique.forEach(function (id) { sel[id] = true; });

    var uncovered = [];
    gadget.edges.forEach(function (e) {
      if (!sel[e[0]] && !sel[e[1]]) uncovered.push(e);
    });

    var coversAll = uncovered.length === 0;
    var sizeOk = unique.length <= gadget.targetK;
    var valid = coversAll && sizeOk;

    var extracted = {};
    if (valid) {
      formula.vars.forEach(function (v) {
        extracted[v] = Boolean(sel['v_' + v + '_T']);
      });
    }

    var reason = '';
    if (!coversAll) {
      reason = 'Not a vertex cover: ' + uncovered.length + ' edge(s) uncovered (e.g. ' + uncovered[0][0] + '–' + uncovered[0][1] + ').';
    } else if (!sizeOk) {
      reason = 'Covers all edges, but size ' + unique.length + ' exceeds budget n + 2k = ' + gadget.targetK + '.';
    } else {
      reason = 'Valid vertex cover of size ' + unique.length + ' ≤ ' + gadget.targetK + '! Extracted assignment: ' +
        formula.vars.map(function (v) { return v + '=' + (extracted[v] ? 'T' : 'F'); }).join(', ');
    }

    return {
      valid: valid,
      coversAll: coversAll,
      uncoveredEdges: uncovered,
      size: unique.length,
      targetK: gadget.targetK,
      extractedAssignment: valid ? extracted : null,
      formulaSatisfied: valid ? evaluateFormula(formula, extracted).satisfied : false,
      reason: reason
    };
  }

  // ==================== 3. 3SAT <=_P SUBSET-SUM (L15 Slides 29-30) ====================
  function buildSubsetSumGadget(formula) {
    var n = formula.vars.length;
    var k = formula.clauses.length;
    var cols = formula.vars.concat(formula.clauses.map(function (_, j) { return 'C' + (j + 1); }));
    var rows = [];

    formula.vars.forEach(function (v, i) {
      var digT = new Array(n + k).fill(0);
      var digF = new Array(n + k).fill(0);
      digT[i] = 1;
      digF[i] = 1;
      for (var j = 0; j < k; j++) {
        var cl = formula.clauses[j];
        var hasPos = cl.some(function (lit) { return lit.var === v && !lit.neg; });
        var hasNeg = cl.some(function (lit) { return lit.var === v && lit.neg; });
        if (hasPos) digT[n + j] = 1;
        if (hasNeg) digF[n + j] = 1;
      }
      rows.push({ id: 't_' + v, kind: 'lit', var: v, neg: false, label: v, digits: digT, decimal: digT.join('') });
      rows.push({ id: 'f_' + v, kind: 'lit', var: v, neg: true, label: '¬' + v, digits: digF, decimal: digF.join('') });
    });

    for (var j = 0; j < k; j++) {
      var d1 = new Array(n + k).fill(0);
      var d2 = new Array(n + k).fill(0);
      d1[n + j] = 1;
      d2[n + j] = 2;
      rows.push({ id: 'g_' + j, kind: 'dummy', clause: j, value: 1, label: 'dummy C' + (j + 1) + ' (+1)', digits: d1, decimal: d1.join('') });
      rows.push({ id: 'h_' + j, kind: 'dummy', clause: j, value: 2, label: 'dummy C' + (j + 1) + ' (+2)', digits: d2, decimal: d2.join('') });
    }

    var targetDigits = new Array(n).fill(1).concat(new Array(k).fill(4));
    return {
      type: 'subset-sum',
      n: n,
      k: k,
      cols: cols,
      rows: rows,
      targetDigits: targetDigits,
      targetDecimal: targetDigits.join('')
    };
  }

  function assignmentToSubsetSum(formula, gadget, assignment) {
    var ev = evaluateFormula(formula, assignment);
    var selected = [];
    formula.vars.forEach(function (v) {
      selected.push((assignment[v] ? 't_' : 'f_') + v);
    });
    for (var j = 0; j < formula.clauses.length; j++) {
      // Count distinct true literals contributing 1 in column C_j
      var litContrib = 0;
      gadget.rows.forEach(function (row) {
        if (row.kind === 'lit' && selected.indexOf(row.id) !== -1) {
          litContrib += row.digits[gadget.n + j];
        }
      });
      var need = 4 - litContrib;
      if (need === 3) { selected.push('g_' + j); selected.push('h_' + j); }
      else if (need === 2) { selected.push('h_' + j); }
      else if (need === 1) { selected.push('g_' + j); }
      else if (need === 4) { selected.push('g_' + j); selected.push('h_' + j); } // can only reach 3 < 4
    }
    var check = verifySubsetSumAndExtract(formula, gadget, selected);
    return {
      valid: ev.satisfied && check.valid,
      selectedIds: selected,
      reason: check.valid
        ? 'Subset hits W = ' + gadget.targetDecimal + ' with zero carries!'
        : 'Unsatisfied clause contributes 0; dummies add at most 3 < 4 so target W cannot be reached!'
    };
  }

  function verifySubsetSumAndExtract(formula, gadget, selectedIds) {
    var sel = {};
    selectedIds.forEach(function (id) { sel[id] = true; });
    var colSums = new Array(gadget.cols.length).fill(0);
    gadget.rows.forEach(function (row) {
      if (sel[row.id]) {
        for (var c = 0; c < colSums.length; c++) colSums[c] += row.digits[c];
      }
    });

    var noCarries = colSums.every(function (s) { return s < 10; });
    var matches = colSums.every(function (s, idx) { return s === gadget.targetDigits[idx]; });
    var valid = noCarries && matches;

    var extracted = {};
    if (valid) {
      formula.vars.forEach(function (v) {
        extracted[v] = Boolean(sel['t_' + v]);
      });
    }

    var sumDecimal = colSums.map(function (s) { return String(s); }).join('');
    var reason = valid
      ? 'Exact match W = ' + gadget.targetDecimal + ' (zero carries)! Extracted assignment: ' +
        formula.vars.map(function (v) { return v + '=' + (extracted[v] ? 'T' : 'F'); }).join(', ')
      : 'Column sums [' + colSums.join(', ') + '] ≠ target [' + gadget.targetDigits.join(', ') + '].';

    return {
      valid: valid,
      noCarries: noCarries,
      colSums: colSums,
      sumDecimal: sumDecimal,
      targetDecimal: gadget.targetDecimal,
      extractedAssignment: valid ? extracted : null,
      formulaSatisfied: valid ? evaluateFormula(formula, extracted).satisfied : false,
      reason: reason
    };
  }

  return {
    PRESETS: PRESETS,
    getPreset: getPreset,
    parse3CNF: parse3CNF,
    evaluateFormula: evaluateFormula,
    buildCliqueGadget: buildCliqueGadget,
    assignmentToClique: assignmentToClique,
    verifyCliqueAndExtract: verifyCliqueAndExtract,
    buildVertexCoverGadget: buildVertexCoverGadget,
    assignmentToVertexCover: assignmentToVertexCover,
    verifyVertexCoverAndExtract: verifyVertexCoverAndExtract,
    buildSubsetSumGadget: buildSubsetSumGadget,
    assignmentToSubsetSum: assignmentToSubsetSum,
    verifySubsetSumAndExtract: verifySubsetSumAndExtract
  };
});
