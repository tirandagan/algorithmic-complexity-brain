(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_approximationLab = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* =========================================================
     1. VERTEX COVER: Maximal Matching (2-approx) vs Exact OPT
     ========================================================= */

  function isVertexCover(vertices, edges, coverSet) {
    const s = coverSet instanceof Set ? coverSet : new Set(coverSet);
    for (const [u, v] of edges) {
      if (!s.has(u) && !s.has(v)) return false;
    }
    return true;
  }

  function solveOptimalVertexCover(vertices, edges) {
    const n = vertices.length;
    if (n > 20) throw new Error('Exact VC solver supports up to 20 vertices');
    const idx = new Map(vertices.map((v, i) => [v, i]));
    const edgeIdx = edges.map(([u, v]) => [idx.get(u), idx.get(v)]);
    let bestMask = (1 << n) - 1;
    let bestSize = n + 1;

    function popcount(x) {
      let c = 0;
      while (x) { x &= x - 1; c++; }
      return c;
    }

    const limit = 1 << n;
    for (let mask = 0; mask < limit; mask++) {
      const sz = popcount(mask);
      if (sz >= bestSize) continue;
      let ok = true;
      for (let i = 0; i < edgeIdx.length; i++) {
        const [a, b] = edgeIdx[i];
        if (((mask >> a) & 1) === 0 && ((mask >> b) & 1) === 0) {
          ok = false;
          break;
        }
      }
      if (ok) {
        bestSize = sz;
        bestMask = mask;
      }
    }
    const cover = [];
    for (let i = 0; i < n; i++) {
      if ((bestMask >> i) & 1) cover.push(vertices[i]);
    }
    return { cover, size: bestSize };
  }

  function runMaximalMatchingVC(vertices, edges, edgeOrder) {
    const ordered = edgeOrder ? edgeOrder.slice() : edges.slice();
    const cover = new Set();
    const matching = [];
    const steps = [];
    let remaining = ordered.slice();

    steps.push({
      action: 'init',
      pickedEdge: null,
      matching: [],
      cover: [],
      remaining: remaining.slice(),
      message: 'Start with empty matching A and cover C. All ' + remaining.length + ' edges are uncovered.'
    });

    while (remaining.length > 0) {
      const e = remaining[0];
      const [u, v] = e;
      matching.push([u, v]);
      cover.add(u);
      cover.add(v);
      const removed = [];
      const nextRem = [];
      for (const edge of remaining) {
        if (edge[0] === u || edge[1] === u || edge[0] === v || edge[1] === v) {
          removed.push(edge);
        } else {
          nextRem.push(edge);
        }
      }
      remaining = nextRem;
      steps.push({
        action: 'pick',
        pickedEdge: [u, v],
        removedEdges: removed,
        matching: matching.slice(),
        cover: Array.from(cover),
        remaining: remaining.slice(),
        message: 'Pick edge (' + u + ', ' + v + '), add {' + u + ', ' + v + '} to C, remove ' + removed.length + ' incident edge(s).'
      });
    }

    const opt = solveOptimalVertexCover(vertices, edges);
    const ratio = opt.size === 0 ? 1 : cover.size / opt.size;
    return {
      matching,
      cover: Array.from(cover),
      size: cover.size,
      opt,
      ratio,
      bound: 2,
      valid: isVertexCover(vertices, edges, cover),
      steps
    };
  }

  /* =========================================================
     2. SET COVER: Greedy (H_n-approx) vs Exact OPT
     ========================================================= */

  function harmonicNumber(n) {
    let h = 0;
    for (let i = 1; i <= n; i++) h += 1 / i;
    return h;
  }

  function solveOptimalSetCover(universe, sets) {
    const m = sets.length;
    if (m > 20) throw new Error('Exact Set Cover solver supports up to 20 sets');
    const uIndex = new Map(universe.map((e, i) => [e, i]));
    const fullMask = universe.length === 0 ? 0 : (1 << universe.length) - 1;
    const setMasks = sets.map((s) => {
      let mask = 0;
      for (const el of s.elements) {
        if (uIndex.has(el)) mask |= 1 << uIndex.get(el);
      }
      return mask;
    });

    let bestCost = Infinity;
    let bestIds = [];
    const limit = 1 << m;
    for (let mask = 1; mask < limit; mask++) {
      let cov = 0;
      let cost = 0;
      for (let i = 0; i < m; i++) {
        if ((mask >> i) & 1) {
          cov |= setMasks[i];
          cost += sets[i].cost;
        }
      }
      if (cov === fullMask && cost < bestCost) {
        bestCost = cost;
        bestIds = [];
        for (let i = 0; i < m; i++) {
          if ((mask >> i) & 1) bestIds.push(sets[i].id);
        }
      }
    }
    return {
      feasible: bestCost < Infinity,
      chosenIds: bestIds,
      cost: bestCost < Infinity ? bestCost : null
    };
  }

  function runGreedySetCover(universe, sets) {
    const uncovered = new Set(universe);
    const chosen = [];
    const chosenSet = new Set();
    const prices = {};
    const steps = [];
    let totalCost = 0;

    steps.push({
      action: 'init',
      picked: null,
      newlyCovered: [],
      coveredCount: 0,
      totalCost: 0,
      uncovered: Array.from(uncovered),
      chosen: [],
      message: 'Universe has n = ' + universe.length + ' elements. Proven greedy bound H_' + universe.length + ' = ' + harmonicNumber(universe.length).toFixed(3) + '.'
    });

    while (uncovered.size > 0) {
      let bestSet = null;
      let bestRatio = Infinity;
      let bestNew = [];

      for (const s of sets) {
        if (chosenSet.has(s.id)) continue;
        const newly = s.elements.filter((el) => uncovered.has(el));
        if (newly.length === 0) continue;
        const ratio = s.cost / newly.length;
        if (ratio < bestRatio - 1e-12 || (Math.abs(ratio - bestRatio) <= 1e-12 && bestSet && newly.length > bestNew.length)) {
          bestRatio = ratio;
          bestSet = s;
          bestNew = newly;
        }
      }

      if (!bestSet) break;
      chosenSet.add(bestSet.id);
      chosen.push(bestSet.id);
      totalCost += bestSet.cost;
      for (const el of bestNew) {
        prices[el] = bestRatio;
        uncovered.delete(el);
      }

      steps.push({
        action: 'pick',
        picked: bestSet.id,
        cost: bestSet.cost,
        pricePerElement: bestRatio,
        newlyCovered: bestNew.slice(),
        coveredCount: universe.length - uncovered.size,
        totalCost,
        uncovered: Array.from(uncovered),
        chosen: chosen.slice(),
        message: 'Pick ' + bestSet.id + ' (cost ' + bestSet.cost + ', ' + bestNew.length + ' new => price ' + bestRatio.toFixed(2) + '/elem).'
      });
    }

    const opt = solveOptimalSetCover(universe, sets);
    const feasible = uncovered.size === 0;
    const hBound = harmonicNumber(universe.length);
    const ratio = feasible && opt.feasible && opt.cost > 0 ? totalCost / opt.cost : null;

    return {
      feasible,
      chosen,
      totalCost,
      prices,
      opt,
      ratio,
      bound: hBound,
      steps
    };
  }

  /* =========================================================
     3. METRIC TSP: Double-Tree (2-approx) vs Exact OPT (n <= 8)
     ========================================================= */

  function dist(p, q) {
    const dx = p.x - q.x;
    const dy = p.y - q.y;
    return Math.hypot(dx, dy);
  }

  function tourCost(points, tour) {
    if (!tour || tour.length < 2) return 0;
    let total = 0;
    for (let i = 0; i < tour.length - 1; i++) {
      total += dist(points[tour[i]], points[tour[i + 1]]);
    }
    return total;
  }

  function computePrimMST(points) {
    const n = points.length;
    if (n <= 1) return { edges: [], cost: 0 };
    const inTree = new Array(n).fill(false);
    const minDist = new Array(n).fill(Infinity);
    const parent = new Array(n).fill(-1);
    minDist[0] = 0;
    const edges = [];
    let cost = 0;

    for (let iter = 0; iter < n; iter++) {
      let u = -1;
      for (let i = 0; i < n; i++) {
        if (!inTree[i] && (u === -1 || minDist[i] < minDist[u])) u = i;
      }
      inTree[u] = true;
      if (parent[u] !== -1) {
        const w = dist(points[parent[u]], points[u]);
        edges.push([parent[u], u, w]);
        cost += w;
      }
      for (let v = 0; v < n; v++) {
        if (!inTree[v]) {
          const w = dist(points[u], points[v]);
          if (w < minDist[v]) {
            minDist[v] = w;
            parent[v] = u;
          }
        }
      }
    }
    return { edges, cost };
  }

  function solveOptimalTSP(points) {
    const n = points.length;
    if (n > 10) throw new Error('Exact TSP solver supports up to 10 points');
    if (n === 0) return { tour: [], cost: 0 };
    if (n === 1) return { tour: [0, 0], cost: 0 };
    if (n === 2) return { tour: [0, 1, 0], cost: 2 * dist(points[0], points[1]) };

    const d = Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (_, j) => dist(points[i], points[j]))
    );

    // Held-Karp DP starting at vertex 0
    const full = 1 << n;
    const dp = Array.from({ length: full }, () => new Array(n).fill(Infinity));
    const parent = Array.from({ length: full }, () => new Array(n).fill(-1));
    dp[1][0] = 0;

    for (let mask = 1; mask < full; mask += 2) {
      for (let u = 0; u < n; u++) {
        if (!((mask >> u) & 1) || dp[mask][u] === Infinity) continue;
        for (let v = 1; v < n; v++) {
          if ((mask >> v) & 1) continue;
          const nmask = mask | (1 << v);
          const cand = dp[mask][u] + d[u][v];
          if (cand < dp[nmask][v]) {
            dp[nmask][v] = cand;
            parent[nmask][v] = u;
          }
        }
      }
    }

    const allMask = full - 1;
    let bestCost = Infinity;
    let last = -1;
    for (let u = 1; u < n; u++) {
      const cand = dp[allMask][u] + d[u][0];
      if (cand < bestCost) {
        bestCost = cand;
        last = u;
      }
    }

    const rev = [0];
    let cur = last;
    let mask = allMask;
    while (cur !== -1) {
      rev.push(cur);
      const prev = parent[mask][cur];
      mask ^= 1 << cur;
      cur = prev;
    }
    rev.reverse();
    return { tour: rev, cost: bestCost };
  }

  function runDoubleTreeTSP(points) {
    const n = points.length;
    if (n < 2) {
      return {
        mst: { edges: [], cost: 0 },
        eulerWalk: n === 1 ? [0] : [],
        eulerCost: 0,
        tour: n === 1 ? [0, 0] : [],
        cost: 0,
        opt: { tour: n === 1 ? [0, 0] : [], cost: 0 },
        ratio: 1,
        bound: 2,
        steps: []
      };
    }

    const mst = computePrimMST(points);
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of mst.edges) {
      adj[u].push(v);
      adj[v].push(u);
    }

    // Build Euler walk of doubled MST via DFS traversal
    const eulerWalk = [];
    const visited = new Array(n).fill(false);
    function dfs(u) {
      visited[u] = true;
      eulerWalk.push(u);
      for (const v of adj[u]) {
        if (!visited[v]) {
          dfs(v);
          eulerWalk.push(u);
        }
      }
    }
    dfs(0);
    const eulerCost = tourCost(points, eulerWalk);

    // Shortcut repeated vertices
    const seen = new Set();
    const tour = [];
    for (const v of eulerWalk) {
      if (!seen.has(v)) {
        seen.add(v);
        tour.push(v);
      }
    }
    tour.push(tour[0]);
    const approxCost = tourCost(points, tour);
    const opt = solveOptimalTSP(points);
    const ratio = opt.cost > 0 ? approxCost / opt.cost : 1;

    const steps = [
      {
        phase: 'points',
        message: 'Input: ' + n + ' Euclidean points (triangle inequality holds).'
      },
      {
        phase: 'mst',
        message: 'Step 1 (Prim MST): MST cost = ' + mst.cost.toFixed(1) + ' (lower bound <= OPT = ' + opt.cost.toFixed(1) + ').'
      },
      {
        phase: 'double',
        message: 'Step 2 & 3 (Double + Euler walk): ' + (eulerWalk.length - 1) + ' edges, cost = 2*MST = ' + eulerCost.toFixed(1) + ' <= 2*OPT.'
      },
      {
        phase: 'shortcut',
        message: 'Step 4 (Shortcut): tour cost = ' + approxCost.toFixed(1) + ' vs OPT = ' + opt.cost.toFixed(1) + ' (ratio ' + ratio.toFixed(3) + ' <= 2.000).'
      }
    ];

    return {
      mst,
      eulerWalk,
      eulerCost,
      tour,
      cost: approxCost,
      opt,
      ratio,
      bound: 2,
      steps
    };
  }

  /* =========================================================
     PRESETS
     ========================================================= */

  const VC_PRESETS = {
    slide7: {
      name: 'L16 Slide Graph (7 nodes, ratio 2.0)',
      vertices: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
      positions: {
        a: { x: 90, y: 230 }, b: { x: 90, y: 90 }, c: { x: 220, y: 90 },
        d: { x: 360, y: 90 }, e: { x: 220, y: 230 }, f: { x: 360, y: 230 }, g: { x: 480, y: 230 }
      },
      edges: [['b','c'], ['e','f'], ['d','g'], ['a','b'], ['c','e'], ['c','d'], ['e','d'], ['d','f']]
    },
    star: {
      name: 'Star K_{1,5} (worst-case ratio 2.0)',
      vertices: ['v0', 'v1', 'v2', 'v3', 'v4', 'v5'],
      positions: {
        v0: { x: 280, y: 165 }, v1: { x: 280, y: 50 }, v2: { x: 400, y: 120 },
        v3: { x: 360, y: 270 }, v4: { x: 200, y: 270 }, v5: { x: 160, y: 120 }
      },
      edges: [['v0','v1'], ['v0','v2'], ['v0','v3'], ['v0','v4'], ['v0','v5']]
    },
    triangle: {
      name: 'Two Triangles Sharing an Edge (ratio 2.0)',
      vertices: ['u1', 'u2', 'u3', 'u4'],
      positions: {
        u1: { x: 150, y: 165 }, u2: { x: 280, y: 80 }, u3: { x: 280, y: 250 }, u4: { x: 430, y: 165 }
      },
      edges: [['u1','u2'], ['u2','u3'], ['u1','u3'], ['u2','u4'], ['u3','u4']]
    }
  };

  const SC_PRESETS = {
    harmonic: {
      name: 'Harmonic Worst-Case (n=6, OPT=1)',
      universe: [1, 2, 3, 4, 5, 6],
      sets: [
        { id: 'S_opt', cost: 1.01, elements: [1, 2, 3, 4, 5, 6] },
        { id: 'S1', cost: 1 / 6, elements: [1] },
        { id: 'S2', cost: 1 / 5, elements: [2] },
        { id: 'S3', cost: 1 / 4, elements: [3] },
        { id: 'S4', cost: 1 / 3, elements: [4] },
        { id: 'S5', cost: 1 / 2, elements: [5] },
        { id: 'S6', cost: 1.0, elements: [6] }
      ]
    },
    slideVC: {
      name: 'L16 Slide Vertex-Cover -> Set Cover (n=7)',
      universe: [1, 2, 3, 4, 5, 6, 7],
      sets: [
        { id: 'Sa', cost: 1, elements: [3, 7] },
        { id: 'Sb', cost: 1, elements: [2, 4] },
        { id: 'Sc', cost: 1, elements: [3, 4, 5, 6] },
        { id: 'Sd', cost: 1, elements: [5] },
        { id: 'Se', cost: 1, elements: [1] },
        { id: 'Sf', cost: 1, elements: [1, 2, 6, 7] }
      ]
    },
    weighted: {
      name: 'Weighted Software Capabilities (n=6)',
      universe: [1, 2, 3, 4, 5, 6],
      sets: [
        { id: 'SuiteA', cost: 6, elements: [1, 2, 3, 4] },
        { id: 'SuiteB', cost: 6, elements: [3, 4, 5, 6] },
        { id: 'ToolX', cost: 4, elements: [1, 2, 5] },
        { id: 'ToolY', cost: 5, elements: [2, 3, 6] },
        { id: 'Patch', cost: 2, elements: [4] }
      ]
    }
  };

  const TSP_PRESETS = {
    cluster7: {
      name: '7-Point Euclidean Cloud',
      points: [
        { id: 0, label: 'P1', x: 110, y: 240 },
        { id: 1, label: 'P2', x: 220, y: 255 },
        { id: 2, label: 'P3', x: 255, y: 165 },
        { id: 3, label: 'P4', x: 390, y: 120 },
        { id: 4, label: 'P5', x: 435, y: 250 },
        { id: 5, label: 'P6', x: 195, y: 95 },
        { id: 6, label: 'P7', x: 80, y: 145 }
      ]
    },
    square6: {
      name: '6-Point Ring + Hub (bad shortcuts)',
      points: [
        { id: 0, label: 'H', x: 280, y: 165 },
        { id: 1, label: 'A', x: 280, y: 55 },
        { id: 2, label: 'B', x: 395, y: 110 },
        { id: 3, label: 'C', x: 395, y: 225 },
        { id: 4, label: 'D', x: 280, y: 275 },
        { id: 5, label: 'E', x: 165, y: 165 }
      ]
    },
    zigzag8: {
      name: '8-Point Parallel Strips',
      points: [
        { id: 0, label: 'A', x: 90, y: 95 },
        { id: 1, label: 'B', x: 210, y: 95 },
        { id: 2, label: 'C', x: 330, y: 95 },
        { id: 3, label: 'D', x: 450, y: 95 },
        { id: 4, label: 'E', x: 450, y: 235 },
        { id: 5, label: 'F', x: 330, y: 235 },
        { id: 6, label: 'G', x: 210, y: 235 },
        { id: 7, label: 'H', x: 90, y: 235 }
      ]
    }
  };

  return {
    isVertexCover,
    solveOptimalVertexCover,
    runMaximalMatchingVC,
    harmonicNumber,
    solveOptimalSetCover,
    runGreedySetCover,
    dist,
    tourCost,
    computePrimMST,
    solveOptimalTSP,
    runDoubleTreeTSP,
    VC_PRESETS,
    SC_PRESETS,
    TSP_PRESETS
  };
});
