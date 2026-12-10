(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_gnfaElimination = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const EMPTY = '∅';
  const EPS = 'ε';

  const PRESETS = [
    {
      id: 'sipser-3state',
      name: 'Sipser 3-state DFA (L04 Slides 6–9)',
      description: '3-state DFA over {a, b} with accept states {2, 3}. Different elimination orders give very different regex lengths!',
      alphabet: ['a', 'b'],
      states: ['1', '2', '3'],
      start: '1',
      accept: ['2', '3'],
      transitions: {
        '1': { a: '2', b: '3' },
        '2': { a: '1', b: '2' },
        '3': { a: '2', b: '1' }
      },
      positions: {
        s: { x: 80, y: 210 },
        '1': { x: 240, y: 120 },
        '2': { x: 460, y: 120 },
        '3': { x: 350, y: 310 },
        a: { x: 640, y: 210 }
      }
    },
    {
      id: 'l04-practice-41',
      name: 'L04 Practice 4.1 (3-state loop DFA)',
      description: '3-state DFA over {0, 1} with accept state {q1}. Eliminating q2 first (degree 1x1) keeps the regex compact.',
      alphabet: ['0', '1'],
      states: ['q0', 'q1', 'q2'],
      start: 'q0',
      accept: ['q1'],
      transitions: {
        q0: { '0': 'q0', '1': 'q1' },
        q1: { '0': 'q2', '1': 'q1' },
        q2: { '0': 'q0', '1': 'q2' }
      },
      positions: {
        s: { x: 80, y: 200 },
        q0: { x: 240, y: 130 },
        q1: { x: 460, y: 130 },
        q2: { x: 350, y: 310 },
        a: { x: 640, y: 200 }
      }
    },
    {
      id: 'l03-ends-with-b',
      name: '2-state Contains-b DFA (L03 Slide 27)',
      description: 'Classic 2-state DFA over {a, b} recognizing strings containing at least one b: a*b(a∪b)*.',
      alphabet: ['a', 'b'],
      states: ['1', '2'],
      start: '1',
      accept: ['2'],
      transitions: {
        '1': { a: '1', b: '2' },
        '2': { a: '2', b: '2' }
      },
      positions: {
        s: { x: 90, y: 200 },
        '1': { x: 260, y: 200 },
        '2': { x: 460, y: 200 },
        a: { x: 630, y: 200 }
      }
    },
    {
      id: 'even-a-odd-b',
      name: '4-state Parity Grid (even a, odd b)',
      description: '4-state DFA over {a, b} with 24 elimination orders! Watch how order choice drastically affects regex size.',
      alphabet: ['a', 'b'],
      states: ['EE', 'OE', 'EO', 'OO'],
      start: 'EE',
      accept: ['EO'],
      transitions: {
        EE: { a: 'OE', b: 'EO' },
        OE: { a: 'EE', b: 'OO' },
        EO: { a: 'OO', b: 'EE' },
        OO: { a: 'EO', b: 'OE' }
      },
      positions: {
        s: { x: 75, y: 130 },
        EE: { x: 230, y: 115 },
        OE: { x: 460, y: 115 },
        EO: { x: 230, y: 300 },
        OO: { x: 460, y: 300 },
        a: { x: 640, y: 300 }
      }
    }
  ];

  // --- Algebraic regex helpers ---
  function stripOuterParens(expr) {
    let s = expr;
    while (s.length >= 2 && s[0] === '(' && s[s.length - 1] === ')') {
      let depth = 0;
      let wrapsAll = true;
      for (let i = 0; i < s.length - 1; i++) {
        if (s[i] === '(') depth++;
        else if (s[i] === ')') depth--;
        if (depth === 0) {
          wrapsAll = false;
          break;
        }
      }
      if (wrapsAll) s = s.slice(1, -1);
      else break;
    }
    return s;
  }

  function splitTopLevelUnion(expr) {
    const parts = [];
    let depth = 0;
    let start = 0;
    for (let i = 0; i < expr.length; i++) {
      const ch = expr[i];
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (ch === '∪' && depth === 0) {
        parts.push(expr.slice(start, i));
        start = i + 1;
      }
    }
    parts.push(expr.slice(start));
    return parts;
  }

  function hasTopLevelUnion(expr) {
    return splitTopLevelUnion(expr).length > 1;
  }

  function isSingleAtom(expr) {
    const s = stripOuterParens(expr);
    if (s.length === 1) return true;
    // Check if the entire expression is wrapped in parens (possibly followed by *)
    if (expr.endsWith('*') && expr.length > 1) {
      const base = expr.slice(0, -1);
      if (base.length === 1) return true;
      if (base[0] === '(' && base[base.length - 1] === ')' && stripOuterParens(base) !== base) {
        return true;
      }
    }
    return false;
  }

  function wrapForConcat(expr) {
    const s = stripOuterParens(expr);
    return hasTopLevelUnion(s) ? '(' + s + ')' : s;
  }

  function wrapForStar(expr) {
    const s = stripOuterParens(expr);
    if (s.length === 1) return s;
    if (s.endsWith('*') && isSingleAtom(s)) return s;
    return '(' + s + ')';
  }

  function simplifyUnion(a, b) {
    if (a === EMPTY) return b;
    if (b === EMPTY) return a;
    if (a === b) return a;
    const raw = splitTopLevelUnion(stripOuterParens(a)).concat(
      splitTopLevelUnion(stripOuterParens(b))
    );
    const seen = [];
    for (const part of raw) {
      const p = stripOuterParens(part);
      if (p === EMPTY) continue;
      if (!seen.includes(p)) seen.push(p);
    }
    if (seen.length === 0) return EMPTY;
    return seen.join('∪');
  }

  function simplifyConcat(a, b) {
    if (a === EMPTY || b === EMPTY) return EMPTY;
    if (a === EPS) return stripOuterParens(b);
    if (b === EPS) return stripOuterParens(a);
    return wrapForConcat(a) + wrapForConcat(b);
  }

  function simplifyStar(a) {
    const s = stripOuterParens(a);
    if (s === EMPTY || s === EPS) return EPS;
    if (s.endsWith('*') && isSingleAtom(s)) return s;
    return wrapForStar(s) + '*';
  }

  function regexLength(expr) {
    if (!expr) return 0;
    return expr.replace(/\s+/g, '').length;
  }

  function cloneDelta(delta) {
    const out = {};
    for (const from of Object.keys(delta)) {
      out[from] = Object.assign({}, delta[from]);
    }
    return out;
  }

  // --- DFA -> Normalized GNFA ---
  function dfaToGnfa(preset) {
    const states = ['s'].concat(preset.states.slice(), ['a']);
    const delta = {};
    for (const q of states) {
      if (q === 'a') continue;
      delta[q] = {};
      for (const r of states) {
        if (r === 's') continue;
        delta[q][r] = EMPTY;
      }
    }
    // New start -> old start
    delta['s'][preset.start] = EPS;
    // Old accepts -> new accept
    for (const f of preset.accept) {
      delta[f]['a'] = EPS;
    }
    // Original DFA transitions (combine parallel symbols with union)
    for (const q of preset.states) {
      for (const sym of preset.alphabet) {
        const target = preset.transitions[q][sym];
        delta[q][target] = simplifyUnion(delta[q][target], sym);
      }
    }
    return {
      presetId: preset.id,
      alphabet: preset.alphabet.slice(),
      states,
      interior: preset.states.slice(),
      start: 's',
      accept: 'a',
      delta
    };
  }

  // --- Single State Elimination Step ---
  function eliminateState(gnfa, qRip) {
    if (!gnfa.interior.includes(qRip)) {
      throw new Error('Cannot eliminate state: ' + qRip);
    }
    const remainingStates = gnfa.states.filter(s => s !== qRip);
    const remainingInterior = gnfa.interior.filter(s => s !== qRip);
    const nextDelta = {};
    const updates = [];

    const r2 = gnfa.delta[qRip][qRip];
    const r2Star = simplifyStar(r2);

    for (const qi of remainingStates) {
      if (qi === gnfa.accept) continue;
      nextDelta[qi] = {};
      const r1 = gnfa.delta[qi][qRip];
      for (const qj of remainingStates) {
        if (qj === gnfa.start) continue;
        const r3 = gnfa.delta[qRip][qj];
        const r4 = gnfa.delta[qi][qj];
        const bypass = simplifyConcat(simplifyConcat(r1, r2Star), r3);
        const nextLabel = simplifyUnion(r4, bypass);
        nextDelta[qi][qj] = nextLabel;
        if (bypass !== EMPTY) {
          updates.push({
            from: qi,
            to: qj,
            r1,
            r2,
            r2Star,
            r3,
            r4,
            bypass,
            nextLabel,
            changed: nextLabel !== r4
          });
        }
      }
    }

    const nextGnfa = {
      presetId: gnfa.presetId,
      alphabet: gnfa.alphabet.slice(),
      states: remainingStates,
      interior: remainingInterior,
      start: gnfa.start,
      accept: gnfa.accept,
      delta: nextDelta
    };

    return {
      removedState: qRip,
      r2,
      r2Star,
      updates,
      nextGnfa,
      finalRegex: remainingInterior.length === 0 ? nextDelta['s']['a'] : null
    };
  }

  function runEliminationOrder(preset, order) {
    const initial = dfaToGnfa(preset);
    if (order.length !== preset.states.length) {
      throw new Error('Elimination order must include every interior state exactly once.');
    }
    const steps = [];
    let current = initial;
    for (const qRip of order) {
      const res = eliminateState(current, qRip);
      steps.push(res);
      current = res.nextGnfa;
    }
    const finalRegex = current.delta['s']['a'];
    return {
      initial,
      order: order.slice(),
      steps,
      finalRegex,
      length: regexLength(finalRegex)
    };
  }

  function permutations(arr) {
    if (arr.length <= 1) return [arr.slice()];
    const out = [];
    for (let i = 0; i < arr.length; i++) {
      const rest = arr.slice(0, i).concat(arr.slice(i + 1));
      for (const p of permutations(rest)) {
        out.push([arr[i]].concat(p));
      }
    }
    return out;
  }

  function findAllOrderStats(preset) {
    const orders = permutations(preset.states);
    const allResults = orders.map(order => {
      const run = runEliminationOrder(preset, order);
      return { order, regex: run.finalRegex, length: run.length };
    });
    allResults.sort((x, y) => x.length - y.length);
    const bestLength = allResults[0].length;
    const bestOrders = allResults.filter(r => r.length === bestLength).map(r => r.order);
    return {
      bestOrder: allResults[0].order,
      bestOrders,
      bestRegex: allResults[0].regex,
      bestLength,
      worstOrder: allResults[allResults.length - 1].order,
      worstRegex: allResults[allResults.length - 1].regex,
      worstLength: allResults[allResults.length - 1].length,
      allResults
    };
  }

  // --- DFA Runner ---
  function dfaAccepts(preset, input) {
    let state = preset.start;
    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      if (!preset.alphabet.includes(ch)) return false;
      state = preset.transitions[state][ch];
    }
    return preset.accept.includes(state);
  }

  // --- Pure-JS Regex Parser & Thompson NFA Matcher (for equivalence verification) ---
  function parseRegex(expr) {
    const s = expr.replace(/\s+/g, '');
    let pos = 0;

    function parseUnion() {
      let node = parseConcat();
      while (pos < s.length && (s[pos] === '∪' || s[pos] === '|')) {
        pos++;
        const right = parseConcat();
        node = { type: 'union', left: node, right };
      }
      return node;
    }

    function parseConcat() {
      const nodes = [];
      while (pos < s.length && s[pos] !== ')' && s[pos] !== '∪' && s[pos] !== '|') {
        nodes.push(parseStar());
      }
      if (nodes.length === 0) return { type: 'eps' };
      return nodes.reduce((acc, cur) => ({ type: 'concat', left: acc, right: cur }));
    }

    function parseStar() {
      let node = parseAtom();
      while (pos < s.length && s[pos] === '*') {
        pos++;
        node = { type: 'star', child: node };
      }
      return node;
    }

    function parseAtom() {
      const ch = s[pos];
      if (ch === '(') {
        pos++;
        const inner = parseUnion();
        if (s[pos] !== ')') throw new Error('Unclosed parenthesis in regex: ' + expr);
        pos++;
        return inner;
      }
      pos++;
      if (ch === EMPTY) return { type: 'empty' };
      if (ch === EPS) return { type: 'eps' };
      return { type: 'char', value: ch };
    }

    const ast = parseUnion();
    if (pos !== s.length) throw new Error('Unexpected token at ' + pos + ' in regex: ' + expr);
    return ast;
  }

  function compileAstToNfa(ast) {
    let nextId = 0;
    const transitions = []; // { from, sym (null for eps), to }

    function newState() { return nextId++; }
    function addEdge(from, sym, to) { transitions.push({ from, sym, to }); }

    function build(node) {
      if (node.type === 'empty') {
        const st = newState();
        const ac = newState();
        return { start: st, accept: ac };
      }
      if (node.type === 'eps') {
        const st = newState();
        const ac = newState();
        addEdge(st, null, ac);
        return { start: st, accept: ac };
      }
      if (node.type === 'char') {
        const st = newState();
        const ac = newState();
        addEdge(st, node.value, ac);
        return { start: st, accept: ac };
      }
      if (node.type === 'concat') {
        const a = build(node.left);
        const b = build(node.right);
        addEdge(a.accept, null, b.start);
        return { start: a.start, accept: b.accept };
      }
      if (node.type === 'union') {
        const st = newState();
        const ac = newState();
        const a = build(node.left);
        const b = build(node.right);
        addEdge(st, null, a.start);
        addEdge(st, null, b.start);
        addEdge(a.accept, null, ac);
        addEdge(b.accept, null, ac);
        return { start: st, accept: ac };
      }
      if (node.type === 'star') {
        const st = newState();
        const ac = newState();
        const inner = build(node.child);
        addEdge(st, null, ac);
        addEdge(st, null, inner.start);
        addEdge(inner.accept, null, inner.start);
        addEdge(inner.accept, null, ac);
        return { start: st, accept: ac };
      }
      throw new Error('Unknown AST node: ' + node.type);
    }

    const frag = build(ast);
    const epsAdj = Array.from({ length: nextId }, () => []);
    const symAdj = Array.from({ length: nextId }, () => ({}));
    for (const e of transitions) {
      if (e.sym === null) epsAdj[e.from].push(e.to);
      else {
        if (!symAdj[e.from][e.sym]) symAdj[e.from][e.sym] = [];
        symAdj[e.from][e.sym].push(e.to);
      }
    }
    return { start: frag.start, accept: frag.accept, epsAdj, symAdj };
  }

  function epsClosure(nfa, stateSet) {
    const visited = new Set(stateSet);
    const stack = Array.from(stateSet);
    while (stack.length > 0) {
      const cur = stack.pop();
      for (const nxt of nfa.epsAdj[cur]) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          stack.push(nxt);
        }
      }
    }
    return visited;
  }

  function regexMatches(expr, input) {
    const ast = parseRegex(expr);
    const nfa = compileAstToNfa(ast);
    let active = epsClosure(nfa, [nfa.start]);
    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      const next = new Set();
      for (const st of active) {
        const targets = nfa.symAdj[st][ch];
        if (targets) {
          for (const t of targets) next.add(t);
        }
      }
      active = epsClosure(nfa, next);
      if (active.size === 0) return false;
    }
    return active.has(nfa.accept);
  }

  function verifyEquivalence(preset, regex, maxLen) {
    const limit = typeof maxLen === 'number' ? maxLen : 5;
    const ast = parseRegex(regex);
    const nfa = compileAstToNfa(ast);

    function testStr(s) {
      let active = epsClosure(nfa, [nfa.start]);
      for (let i = 0; i < s.length; i++) {
        const next = new Set();
        for (const st of active) {
          const targets = nfa.symAdj[st][s[i]];
          if (targets) for (const t of targets) next.add(t);
        }
        active = epsClosure(nfa, next);
      }
      const reAcc = active.has(nfa.accept);
      const dfaAcc = dfaAccepts(preset, s);
      return reAcc === dfaAcc;
    }

    let tested = 0;
    const queue = [''];
    while (queue.length > 0) {
      const cur = queue.shift();
      tested++;
      if (!testStr(cur)) return { equivalent: false, counterexample: cur, tested };
      if (cur.length < limit) {
        for (const sym of preset.alphabet) queue.push(cur + sym);
      }
    }
    return { equivalent: true, counterexample: null, tested };
  }

  function getPreset(id) {
    return PRESETS.find(p => p.id === id) || PRESETS[0];
  }

  return {
    EMPTY,
    EPS,
    PRESETS,
    getPreset,
    simplifyUnion,
    simplifyConcat,
    simplifyStar,
    regexLength,
    dfaToGnfa,
    eliminateState,
    runEliminationOrder,
    findAllOrderStats,
    dfaAccepts,
    regexMatches,
    verifyEquivalence
  };
});
