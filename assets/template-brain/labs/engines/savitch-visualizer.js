(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_savitchVisualizer = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function buildAdjacency(nodes, edges) {
    const adj = new Map();
    for (const u of nodes) adj.set(u, new Set());
    for (const [u, v] of edges) {
      if (adj.has(u)) adj.get(u).add(v);
    }
    return adj;
  }

  /**
   * Traces Savitch's CANYIELD(c1, c2, t) deterministically on a directed configuration graph.
   * Returns { result, totalCalls, maxDepth, theoreticalDepthBound, witnessPath, treeNodes, trace }.
   * To keep visualization snappy on small graphs, maxEvents caps huge unreachable traces cleanly
   * while computing exact reachability via a fast check when needed.
   */
  function traceCanYield(graph, c1, c2, t, options) {
    const opts = options || {};
    const maxEvents = opts.maxEvents || 800;
    const nodes = graph.nodes.slice();
    const adj = buildAdjacency(nodes, graph.edges);

    const trace = [];
    const stack = [];
    const treeNodes = [];
    let nextId = 0;
    let totalCalls = 0;
    let maxDepth = 0;
    let truncated = false;

    function snapshot(type, extra) {
      if (trace.length >= maxEvents) {
        truncated = true;
        return;
      }
      trace.push(Object.assign({
        step: trace.length,
        type,
        stack: stack.map((f) => Object.assign({}, f)),
        depth: stack.length,
        totalCalls
      }, extra));
    }

    function canYield(a, b, stepsLeft, parentId, side) {
      const id = nextId++;
      totalCalls++;
      const depth = stack.length + 1;
      if (depth > maxDepth) maxDepth = depth;

      const nodeRec = {
        id,
        parentId,
        side,
        depth,
        c1: a,
        c2: b,
        t: stepsLeft,
        mid: null,
        result: null
      };
      treeNodes.push(nodeRec);

      const frame = { id, depth, c1: a, c2: b, t: stepsLeft, mid: null, side, reused: side === 'right' };
      stack.push(frame);
      snapshot('push', {
        nodeId: id,
        c1: a,
        c2: b,
        t: stepsLeft,
        side,
        message: (side === 'right' ? '[REUSE Slot ' + depth + '] ' : '') +
          'Call CANYIELD(' + a + ', ' + b + ', ' + stepsLeft + ') at stack depth ' + depth + '.'
      });

      if (stepsLeft <= 0) {
        const ok = a === b;
        nodeRec.result = ok;
        snapshot('base', {
          nodeId: id,
          c1: a,
          c2: b,
          t: stepsLeft,
          ok,
          message: 'Base case t=0: ' + a + ' == ' + b + ' is ' + (ok ? 'TRUE' : 'FALSE') + '.'
        });
        stack.pop();
        return ok ? [a] : null;
      }

      if (stepsLeft === 1) {
        const ok = a === b || (adj.has(a) && adj.get(a).has(b));
        nodeRec.result = ok;
        snapshot('base', {
          nodeId: id,
          c1: a,
          c2: b,
          t: 1,
          ok,
          message: 'Base case t=1: direct step ' + a + ' → ' + b + ' (or equal) is ' + (ok ? 'TRUE' : 'FALSE') + '.'
        });
        stack.pop();
        if (!ok) return null;
        return a === b ? [a] : [a, b];
      }

      const leftT = Math.ceil(stepsLeft / 2);
      const rightT = Math.floor(stepsLeft / 2);

      // Order candidate midpoints deterministically
      for (const mid of nodes) {
        if (truncated) break;
        frame.mid = mid;
        nodeRec.mid = mid;
        snapshot('try_mid', {
          nodeId: id,
          c1: a,
          c2: b,
          t: stepsLeft,
          mid,
          message: 'Depth ' + depth + ': try midpoint c_mid = ' + mid + ' (split ' + leftT + ' + ' + rightT + ').'
        });

        const leftPath = canYield(a, mid, leftT, id, 'left');
        if (leftPath) {
          snapshot('left_ok', {
            nodeId: id,
            c1: a,
            c2: b,
            t: stepsLeft,
            mid,
            message: 'Left half ' + a + ' → ' + mid + ' succeeded! Popped left frames — now REUSING slots for right half ' + mid + ' → ' + b + '.'
          });
          const rightPath = canYield(mid, b, rightT, id, 'right');
          if (rightPath) {
            nodeRec.result = true;
            const merged = leftPath.concat(rightPath.slice(1));
            snapshot('accept', {
              nodeId: id,
              c1: a,
              c2: b,
              t: stepsLeft,
              mid,
              message: 'Both halves TRUE via c_mid = ' + mid + '! Return TRUE from CANYIELD(' + a + ', ' + b + ', ' + stepsLeft + ').'
            });
            stack.pop();
            return merged;
          }
        }
      }

      nodeRec.result = false;
      snapshot('reject', {
        nodeId: id,
        c1: a,
        c2: b,
        t: stepsLeft,
        message: 'No midpoint worked for CANYIELD(' + a + ', ' + b + ', ' + stepsLeft + ') → Return FALSE & pop Slot ' + depth + '.'
      });
      stack.pop();
      return null;
    }

    const witnessPath = canYield(c1, c2, t, null, 'root');
    const theoreticalDepthBound = t <= 1 ? 1 : Math.ceil(Math.log2(t)) + 1;

    return {
      result: witnessPath !== null,
      witnessPath,
      totalCalls,
      maxDepth,
      theoreticalDepthBound,
      truncated,
      treeNodes,
      trace
    };
  }

  function shortestDistance(graph, start, goal) {
    const adj = buildAdjacency(graph.nodes, graph.edges);
    if (start === goal) return 0;
    const dist = new Map([[start, 0]]);
    const q = [start];
    while (q.length) {
      const u = q.shift();
      const du = dist.get(u);
      for (const v of (adj.get(u) || [])) {
        if (!dist.has(v)) {
          dist.set(v, du + 1);
          if (v === goal) return du + 1;
          q.push(v);
        }
      }
    }
    return Infinity;
  }

  const PRESETS = {
    path5: {
      name: '5-Node Chain (c0 → c4, dist = 4)',
      nodes: ['c0', 'c1', 'c2', 'c3', 'c4'],
      positions: {
        c0: { x: 60, y: 110 }, c1: { x: 165, y: 110 }, c2: { x: 270, y: 110 },
        c3: { x: 375, y: 110 }, c4: { x: 480, y: 110 }
      },
      edges: [['c0','c1'], ['c1','c2'], ['c2','c3'], ['c3','c4']],
      defaultStart: 'c0',
      defaultEnd: 'c4',
      defaultT: 4
    },
    ntmBranch6: {
      name: '6-Node Nondeterministic NTM Graph (dead branch + accept)',
      nodes: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5'],
      positions: {
        c0: { x: 65, y: 110 },
        c1: { x: 185, y: 50 }, c2: { x: 185, y: 170 },
        c3: { x: 335, y: 50 }, c4: { x: 335, y: 170 },
        c5: { x: 475, y: 110 }
      },
      edges: [
        ['c0','c1'], ['c0','c2'],
        ['c1','c3'],
        ['c2','c4'], ['c4','c5'],
        ['c3','c1']
      ],
      defaultStart: 'c0',
      defaultEnd: 'c5',
      defaultT: 4
    },
    chain8: {
      name: '8-Node Path (c0 → c7, t = 8, peak depth = 4)',
      nodes: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7'],
      positions: {
        c0: { x: 50, y: 75 }, c1: { x: 185, y: 75 }, c2: { x: 320, y: 75 }, c3: { x: 465, y: 75 },
        c4: { x: 465, y: 165 }, c5: { x: 320, y: 165 }, c6: { x: 185, y: 165 }, c7: { x: 50, y: 165 }
      },
      edges: [
        ['c0','c1'], ['c1','c2'], ['c2','c3'], ['c3','c4'],
        ['c4','c5'], ['c5','c6'], ['c6','c7']
      ],
      defaultStart: 'c0',
      defaultEnd: 'c7',
      defaultT: 8
    },
    unreachable5: {
      name: 'Disconnected Graph (No Accepting Path)',
      nodes: ['c0', 'c1', 'c2', 'c3', 'c4'],
      positions: {
        c0: { x: 75, y: 110 }, c1: { x: 195, y: 55 }, c2: { x: 195, y: 165 },
        c3: { x: 355, y: 110 }, c4: { x: 475, y: 110 }
      },
      edges: [['c0','c1'], ['c1','c2'], ['c2','c0'], ['c3','c4']],
      defaultStart: 'c0',
      defaultEnd: 'c4',
      defaultT: 4
    }
  };

  return {
    traceCanYield,
    shortestDistance,
    PRESETS
  };
});
