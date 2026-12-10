(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_nlInductiveCounting = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /*
   * Pure logic for the L20 lab: PATH in NL by guessing, and NL = coNL by
   * Immerman-Szelepcsenyi inductive counting (Sipser Theorem 8.27).
   *
   * A graph is { n, edges: [[u, v], ...], labels: [...], s, t, positions? }
   * with nodes 0 .. n-1. Notation follows the L20 slides: R_d is the set of
   * nodes reachable from s by a path of length <= d, c_d = |R_d|, k is the
   * counter of verified nodes, and m = n is the number of nodes.
   */

  // ---------- graph helpers ----------

  function adjacency(g) {
    const out = [];
    for (let i = 0; i < g.n; i++) out.push([]);
    for (const [u, v] of g.edges) {
      if (u >= 0 && u < g.n && v >= 0 && v < g.n && out[u].indexOf(v) < 0) out[u].push(v);
    }
    for (const a of out) a.sort((x, y) => x - y);
    return out;
  }

  function hasEdge(g, u, v) {
    for (const [a, b] of g.edges) if (a === u && b === v) return true;
    return false;
  }

  function label(g, u) {
    return g.labels && g.labels[u] !== undefined ? String(g.labels[u]) : String(u);
  }

  /** BFS distances from s (Infinity if unreachable) and parent pointers. */
  function bfs(g, s) {
    const adj = adjacency(g);
    const dist = new Array(g.n).fill(Infinity);
    const parent = new Array(g.n).fill(-1);
    dist[s] = 0;
    const q = [s];
    while (q.length) {
      const u = q.shift();
      for (const v of adj[u]) {
        if (dist[v] === Infinity) { dist[v] = dist[u] + 1; parent[v] = u; q.push(v); }
      }
    }
    return { dist, parent };
  }

  /** A shortest path s -> u as an array of nodes, or null. */
  function shortestPath(g, s, u) {
    const { dist, parent } = bfs(g, s);
    if (dist[u] === Infinity) return null;
    const p = [u];
    while (p[0] !== s) p.unshift(parent[p[0]]);
    return p;
  }

  /**
   * The layers R_0 ⊆ R_1 ⊆ ... ⊆ R_m and counts c_0 .. c_m (m = n).
   * stableAt = least d with c_d = c_{d+1} (the eccentricity of s).
   */
  function layers(g, s) {
    const { dist } = bfs(g, s);
    const m = g.n;
    const R = [];
    const c = [];
    for (let d = 0; d <= m; d++) {
      const Rd = [];
      for (let u = 0; u < g.n; u++) if (dist[u] <= d) Rd.push(u);
      R.push(Rd);
      c.push(Rd.length);
    }
    let stableAt = m;
    for (let d = 0; d < m; d++) if (c[d] === c[d + 1]) { stableAt = d; break; }
    return { m, R, c, dist, stableAt, reachable: R[m] };
  }

  /** Bits needed for one register that holds a node name or a count in 0..n. */
  function bitsPerRegister(n) {
    return Math.max(1, Math.ceil(Math.log2(n + 1)));
  }

  // ---------- Part 1: PATH in NL by guessing ----------

  /** Work tape for the PATH guesser: current node and a step counter. */
  function pathGuessInit(g, s, t) {
    const st = { current: s, steps: 0, budget: g.n, history: [s], status: 'running', message: '' };
    if (s === t) {
      st.status = 'accept';
      st.message = 'current = t already (path of length 0): accept.';
    } else {
      st.message = 'Work tape holds current = ' + label(g, s) + ', steps = 0. Guess the next node.';
    }
    return st;
  }

  /**
   * One nondeterministic step: the guesser proposes `next`. The machine scans
   * the input for the edge (current, next); if it is absent this branch rejects.
   */
  function pathGuessStep(g, state, t, next) {
    if (state.status !== 'running') return state;
    const st = Object.assign({}, state, { history: state.history.slice() });
    if (!hasEdge(g, st.current, next)) {
      st.status = 'reject';
      st.message = 'No edge ' + label(g, st.current) + ' → ' + label(g, next) +
        ' on the input tape: this branch rejects (other branches may still accept).';
      return st;
    }
    st.current = next;
    st.steps += 1;
    st.history.push(next);
    if (next === t) {
      st.status = 'accept';
      st.message = 'Reached t after ' + st.steps + ' step(s): this branch accepts, so ⟨G, s, t⟩ ∈ PATH.';
    } else if (st.steps >= st.budget) {
      st.status = 'reject';
      st.message = 'Step counter hit m = ' + st.budget + ' without reaching t: this branch rejects.';
    } else {
      st.message = 'Edge found. Overwrite: current = ' + label(g, next) + ', steps = ' + st.steps + '.';
    }
    return st;
  }

  /** The lucky branch: follow a shortest path. Returns the list of states. */
  function luckyBranch(g, s, t) {
    const p = shortestPath(g, s, t);
    let st = pathGuessInit(g, s, t);
    const states = [st];
    if (!p) return { path: null, states };
    for (let i = 1; i < p.length; i++) { st = pathGuessStep(g, st, t, p[i]); states.push(st); }
    return { path: p, states };
  }

  // ---------- Part 2: inductive counting (Immerman-Szelepcsenyi) ----------

  function findLie(lies, stage, node, kind) {
    for (const l of lies) if (l.stage === stage && l.node === node && l.kind === kind) return l;
    return null;
  }

  /**
   * Runs ONE branch of the NL machine for the complement of PATH.
   * The honest guesser chooses (p) "verify u" exactly when u ∈ R_d.
   * opts.lies: array of { kind: 'skip' | 'claim', stage: d | 'final', node: u }.
   *   skip  = choose (n) for a node that IS in R_d (hide a reachable node)
   *   claim = choose (p) for a node that is NOT in R_d (pretend it is reachable)
   * Returns { events, verdict: 'accept' | 'reject', reason, counts, trueCounts }.
   * verdict 'accept' means: this branch certifies that t is NOT reachable.
   */
  function inductiveCount(g, s, t, opts) {
    const o = opts || {};
    const lies = o.lies || [];
    const maxEvents = o.maxEvents || 20000;
    const L = layers(g, s);
    const m = L.m;
    const dist = L.dist;
    const counts = [1];
    const events = [];
    let lieUsed = false;

    function emit(ev) {
      if (events.length < maxEvents) {
        ev.counts = counts.slice();
        ev.index = events.length;
        events.push(ev);
      }
    }
    function finish(verdict, reason, ev) {
      ev.type = verdict;
      ev.verdict = verdict;
      ev.message = reason;
      emit(ev);
      return { events, verdict, reason, counts: counts.slice(), trueCounts: L.c.slice(), m, lieUsed };
    }

    emit({ type: 'init', d: 0, cd: 1, message: 'Stage 1: c_0 = 1, because R_0 = {' + label(g, s) + '}. The machine stores counts, never the sets R_d.' });

    for (let d = 0; d < m; d++) {
      const cd = counts[d];
      let cnext = 1; // s ∈ R_{d+1}
      emit({ type: 'layer-start', d, cd, cnext, message: 'Compute c_' + (d + 1) + ' from c_' + d + ' = ' + cd + '. Start c_' + (d + 1) + ' = 1 (s itself), then test every v ≠ s.' });
      for (let v = 0; v < g.n; v++) {
        if (v === s) continue;
        let k = 0;
        let found = false;
        for (let u = 0; u < g.n; u++) {
          const inRd = dist[u] <= d;
          let choice = inRd ? 'p' : 'n';
          let lying = false;
          if (inRd && findLie(lies, d, u, 'skip')) { choice = 'n'; lying = true; }
          if (!inRd && findLie(lies, d, u, 'claim')) { choice = 'p'; lying = true; }
          if (lying) lieUsed = true;
          if (choice === 'n') {
            emit({ type: 'skip', d, cd, cnext, v, u, k, choice, lying,
              message: (lying ? 'LIE: ' : '') + 'v = ' + label(g, v) + ': guess (n), skip u = ' + label(g, u) + (lying ? ' although u ∈ R_' + d + '.' : ' (u ∉ R_' + d + ').') });
            continue;
          }
          if (!inRd) {
            return finish('reject', 'Guessed (p) for u = ' + label(g, u) + ', but no path of length ≤ ' + d + ' from s exists, so the path guess fails: this branch rejects. A guesser cannot invent reachability.',
              { d, cd, cnext, v, u, k, choice, lying, reason: 'path-fail' });
          }
          k += 1;
          const path = shortestPath(g, s, u);
          const edge = hasEdge(g, u, v);
          emit({ type: 'verify', d, cd, cnext, v, u, k, choice, path,
            message: 'v = ' + label(g, v) + ': guess (p), verify u = ' + label(g, u) + ' ∈ R_' + d + ' by the path ' + path.map((x) => label(g, x)).join('→') + '; k = ' + k + '.' + (edge ? ' Edge ' + label(g, u) + '→' + label(g, v) + ' exists!' : '') });
          if (edge) {
            cnext += 1;
            found = true;
            emit({ type: 'edge-found', d, cd, cnext, v, u, k,
              message: 'v = ' + label(g, v) + ' ∈ R_' + (d + 1) + ' (edge from u = ' + label(g, u) + '). c_' + (d + 1) + ' := ' + cnext + '. Next v.' });
            break;
          }
        }
        if (!found) {
          if (k !== cd) {
            return finish('reject', 'Check for v = ' + label(g, v) + ': k = ' + k + ' but c_' + d + ' = ' + cd + '. The guesser skipped a node of R_' + d + ', so "v has no in-edge from R_' + d + '" is unproven: reject if k ≠ c_d.',
              { d, cd, cnext, v, k, reason: 'count-mismatch' });
          }
          emit({ type: 'check-ok', d, cd, cnext, v, k,
            message: 'Check for v = ' + label(g, v) + ': k = ' + k + ' = c_' + d + ', all of R_' + d + ' was seen and none has an edge to v, so v ∉ R_' + (d + 1) + '.' });
        }
      }
      counts.push(cnext);
      emit({ type: 'layer-done', d, cd, cnext,
        message: 'c_' + (d + 1) + ' = ' + cnext + '. Erase everything except d and c_' + (d + 1) + '.' + (cnext === cd ? ' (Same as c_' + d + ': the layers have stopped growing, but the machine does not know R_' + d + ', so it simply keeps going to c_m.)' : '') });
    }

    // Final stage: certify t ∉ R_m using c_m.
    const cm = counts[m];
    let k = 0;
    emit({ type: 'final-start', d: m, cd: cm, message: 'Final stage: c_m = c_' + m + ' = ' + cm + '. Re-find all ' + cm + ' reachable nodes; if t is never among them, t is unreachable.' });
    for (let u = 0; u < g.n; u++) {
      const inR = dist[u] <= m;
      let choice = inR ? 'p' : 'n';
      let lying = false;
      if (inR && findLie(lies, 'final', u, 'skip')) { choice = 'n'; lying = true; }
      if (!inR && findLie(lies, 'final', u, 'claim')) { choice = 'p'; lying = true; }
      if (lying) lieUsed = true;
      if (choice === 'n') {
        emit({ type: 'final-skip', d: m, cd: cm, u, k, choice, lying,
          message: (lying ? 'LIE: ' : '') + 'guess (n), skip u = ' + label(g, u) + (lying ? ' although u is reachable.' : ' (unreachable).') });
        continue;
      }
      if (!inR) {
        return finish('reject', 'Guessed (p) for u = ' + label(g, u) + ', but no path from s exists: the path guess fails and this branch rejects.',
          { d: m, cd: cm, u, k, choice, lying, reason: 'path-fail' });
      }
      k += 1;
      const path = shortestPath(g, s, u);
      if (u === t) {
        return finish('reject', 'Verified t = ' + label(g, t) + ' by the path ' + path.map((x) => label(g, x)).join('→') + '. t IS reachable, so this branch rejects. (Every branch rejects: honest ones find t, liars fail a count.)',
          { d: m, cd: cm, u, k, choice, path, reason: 't-reachable' });
      }
      emit({ type: 'final-verify', d: m, cd: cm, u, k, choice, path,
        message: 'Verify u = ' + label(g, u) + ' by the path ' + path.map((x) => label(g, x)).join('→') + '; u ≠ t; k = ' + k + '.' });
    }
    if (k !== cm) {
      return finish('reject', 'Final check: k = ' + k + ' but c_m = ' + cm + '. Some reachable node was hidden, so "t was not found" proves nothing: reject.',
        { d: m, cd: cm, k, reason: 'count-mismatch' });
    }
    return finish('accept', 'Final check: k = ' + k + ' = c_m and t was never found. This branch ACCEPTS: ⟨G, s, t⟩ ∈ PATH-complement (no path from s to t).',
      { d: m, cd: cm, k, reason: 'certified' });
  }

  /** Work-tape registers shown in the UI and their size in bits. */
  function workTape(g, ev) {
    const b = bitsPerRegister(g.n);
    const regs = [
      ['d', ev.d], ['c_d', ev.cd], ['c_{d+1}', ev.cnext], ['v', ev.v], ['u', ev.u], ['k', ev.k]
    ];
    return {
      registers: regs.map(([name, val]) => ({ name, value: val === undefined ? '-' : (name === 'v' || name === 'u') ? label(g, val) : String(val) })),
      bitsEach: b,
      pathRegisters: 2, // current node + step counter while guessing a path
      totalBits: (regs.length + 2) * b
    };
  }

  // ---------- graphs ----------

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function circlePositions(n, w, h) {
    const W = w || 540, H = h || 300;
    const cx = W / 2, cy = H / 2, r = Math.min(W, H) / 2 - 34;
    const pos = [];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      pos.push({ x: Math.round(cx + r * Math.cos(a)), y: Math.round(cy + r * Math.sin(a)) });
    }
    return pos;
  }

  /** Random digraph on n nodes; each ordered pair (u ≠ v) is an edge with probability p. */
  function randomGraph(n, p, seed) {
    const rnd = mulberry32(seed || 1);
    const edges = [];
    for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) if (u !== v && rnd() < p) edges.push([u, v]);
    const labels = [];
    for (let i = 0; i < n; i++) labels.push(i === 0 ? 's' : i === n - 1 ? 't' : String(i));
    return { name: 'Random (seed ' + seed + ')', n, edges, labels, s: 0, t: n - 1, positions: circlePositions(n) };
  }

  /** Parse "s>a a>b 2>3" (labels or numbers) into edges. Returns { edges, errors }. */
  function parseEdges(text, labels) {
    const idx = (tok) => {
      const i = labels.indexOf(tok);
      if (i >= 0) return i;
      if (/^\d+$/.test(tok)) { const k = Number(tok); if (k < labels.length) return k; }
      return -1;
    };
    const edges = [];
    const errors = [];
    for (const raw of String(text).split(/[\s,;]+/)) {
      if (!raw) continue;
      const m = raw.match(/^([^>]+)>([^>]+)$/);
      if (!m) { errors.push('cannot read "' + raw + '" (use u>v)'); continue; }
      const u = idx(m[1]), v = idx(m[2]);
      if (u < 0 || v < 0) { errors.push('unknown node in "' + raw + '"'); continue; }
      if (u === v) { errors.push('self-loop "' + raw + '" ignored'); continue; }
      if (!edges.some(([a, b]) => a === u && b === v)) edges.push([u, v]);
    }
    return { edges, errors };
  }

  const PRESETS = {
    anim7: {
      name: 'Animation graph: t walled off (7 nodes, t unreachable)',
      n: 7,
      labels: ['s', 'a', 'b', 'c', 'd', 't', 'e'],
      edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [4, 1], [5, 3], [6, 5], [5, 6]],
      s: 0, t: 5,
      positions: [{ x: 60, y: 150 }, { x: 170, y: 70 }, { x: 170, y: 230 }, { x: 290, y: 70 }, { x: 290, y: 230 },
        { x: 440, y: 70 }, { x: 440, y: 230 }]
    },
    reach6: {
      name: 'Reachable t at distance 3 (6 nodes)',
      n: 6,
      labels: ['s', 'a', 'b', 'c', 't', 'x'],
      edges: [[0, 1], [1, 2], [2, 4], [0, 3], [3, 1], [5, 0], [4, 5]],
      s: 0, t: 4,
      positions: [{ x: 60, y: 150 }, { x: 200, y: 70 }, { x: 340, y: 70 }, { x: 200, y: 230 }, { x: 480, y: 150 }, { x: 340, y: 230 }]
    },
    chain6: {
      name: 'Slow growth: a chain, t points in but is never reached',
      n: 6,
      labels: ['s', 'a', 'b', 'c', 'd', 't'],
      edges: [[0, 1], [1, 2], [2, 3], [3, 4], [5, 0], [5, 3]],
      s: 0, t: 5,
      positions: [{ x: 50, y: 110 }, { x: 150, y: 110 }, { x: 250, y: 110 }, { x: 350, y: 110 }, { x: 450, y: 110 }, { x: 250, y: 240 }]
    },
    detour8: {
      name: 'Long detour: t reachable only at distance 6 (8 nodes)',
      n: 8,
      labels: ['s', 'a', 'b', 'c', 'd', 'e', 'f', 't'],
      edges: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [4, 2], [4, 5], [5, 1], [5, 6], [6, 7], [7, 0]],
      s: 0, t: 7,
      positions: [{ x: 50, y: 150 }, { x: 150, y: 60 }, { x: 150, y: 240 }, { x: 260, y: 150 }, { x: 360, y: 240 },
        { x: 360, y: 60 }, { x: 460, y: 60 }, { x: 490, y: 220 }]
    }
  };

  function preset(key) {
    const p = PRESETS[key];
    return { name: p.name, n: p.n, labels: p.labels.slice(), edges: p.edges.map((e) => e.slice()), s: p.s, t: p.t, positions: p.positions.map((q) => Object.assign({}, q)) };
  }

  return {
    adjacency, hasEdge, label, bfs, shortestPath, layers, bitsPerRegister,
    pathGuessInit, pathGuessStep, luckyBranch,
    inductiveCount, workTape,
    mulberry32, circlePositions, randomGraph, parseEdges,
    PRESETS, preset
  };
});
