(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_quineBuilder = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function escapeStr(s) {
    return JSON.stringify(String(s));
  }

  /**
   * Lemma 6.1 computable function q(w) = <P_w>
   * Returns canonical encoding of a TM that ignores input, prints w, and halts.
   */
  function q(w) {
    return 'P[' + escapeStr(w) + ']';
  }

  /**
   * Input-preserving variant q'(w) = <P'_w> used in R = ABT.
   * Returns canonical encoding of a TM that preserves input x and appends w.
   */
  function qPrime(w) {
    return "P'[" + escapeStr(w) + ']';
  }

  /**
   * Canonical machine composition <M1 M2> = "<M1> ; <M2>"
   */
  function combine(m1, m2) {
    return m1 + ' ; ' + m2;
  }

  /**
   * Dependency graph cycle detector for compile-time definitions.
   * edges: { nodeName: [dep1, dep2, ...], ... }
   * Returns { acyclic: boolean, order?: string[], cycle?: string[] }
   */
  function checkDependencyGraph(edges) {
    const color = {}; // 0 = unvisited, 1 = visiting, 2 = visited
    const parent = {};
    const order = [];
    let foundCycle = null;

    function dfs(u) {
      color[u] = 1;
      const deps = edges[u] || [];
      for (let i = 0; i < deps.length; i++) {
        const v = deps[i];
        if (color[v] === 1) {
          const cyc = [v, u];
          let cur = u;
          while (parent[cur] && parent[cur] !== v) {
            cur = parent[cur];
            cyc.push(cur);
          }
          cyc.push(v);
          cyc.reverse();
          foundCycle = cyc;
          return true;
        }
        if (!color[v]) {
          parent[v] = u;
          if (dfs(v)) return true;
        }
      }
      color[u] = 2;
      order.push(u);
      return false;
    }

    const nodes = Object.keys(edges);
    for (let i = 0; i < nodes.length; i++) {
      if (!color[nodes[i]]) {
        if (dfs(nodes[i])) {
          return { acyclic: false, cycle: foundCycle };
        }
      }
    }
    return { acyclic: true, order: order };
  }

  /**
   * Build and trace SELF = AB for a customizable Stage B.
   * Changing bLabel or bMode immediately changes <B>, which changes A = P_<B>,
   * yet SELF = AB STILL outputs its own exact description!
   */
  function buildSelf(options) {
    const opts = options || {};
    const bLabel = (opts.bLabel || 'standard').trim() || 'standard';
    const mode = opts.mode || 'quine'; // 'quine' | 'double' | 'circular'
    const input = opts.input !== undefined ? String(opts.input) : '';

    if (mode === 'circular') {
      const deps = checkDependencyGraph({ A: ['B'], B: ['A'], SELF: ['A', 'B'] });
      return {
        ok: false,
        mode: 'circular',
        deps: deps,
        error: 'Circular dependency detected (' + deps.cycle.join(' -> ') + '): A requires <B> and B requires <A>. Neither has a finite encoding.',
        aCode: 'P[<B>]  (undefined!)',
        bCode: 'P[<A>]  (undefined!)',
        selfCode: '<AB>  (cannot compile)',
        steps: [
          {
            id: 0,
            stage: 'COMPILE_ERROR',
            tape: '(cannot build)',
            caption: 'Compile-time failure: A = P_<B> and B = P_<A> form a cycle (A -> B -> A). |<A>| > |<B>| > |<A>| is impossible.'
          }
        ],
        output: null,
        isExactQuine: false
      };
    }

    const bCode = mode === 'double'
      ? 'B[' + bLabel + ']: read m; a=q(m); s=combine(a,m); print s+"#"+s'
      : 'B[' + bLabel + ']: read m; a=q(m); print combine(a,m)';
    const aCode = q(bCode);
    const selfCode = combine(aCode, bCode);
    const deps = checkDependencyGraph({ B: [], A: ['B'], SELF: ['A', 'B'] });

    const computedA = q(bCode);
    const reconstructed = combine(computedA, bCode);
    const finalOutput = mode === 'double' ? reconstructed + '#' + reconstructed : reconstructed;

    const steps = [
      {
        id: 0,
        stage: 'INIT',
        active: 'NONE',
        tape: input === '' ? '(blank tape)' : input,
        note: 'Definition order (DAG): ' + deps.order.join(' -> '),
        caption: 'Step 1/4 (Init): SELF = AB starts on input ' + escapeStr(input) + '. Notice B was defined first; A = q(<B>) depends only on <B>.'
      },
      {
        id: 1,
        stage: 'RUN_A',
        active: 'A',
        tape: bCode,
        note: 'A ignores input and prints hardcoded string <B>',
        caption: 'Step 2/4 (Stage A): A = P_<B> erases input, prints passive data <B> onto the tape, and transfers control to B.'
      },
      {
        id: 2,
        stage: 'RUN_B_Q',
        active: 'B',
        tape: 'm = ' + bCode + '  |  q(m) = ' + computedA,
        note: 'Lemma 6.1 computes q(<B>) = <A> dynamically at runtime',
        caption: 'Step 3/4 (Stage B computes q): B reads <B> from the tape and runs Lemma 6.1 q(<B>), recovering exact <A> without ever hardcoding <A>!'
      },
      {
        id: 3,
        stage: 'HALT',
        active: 'B',
        tape: finalOutput,
        note: mode === 'double' ? 'Output equals <SELF2> # <SELF2>' : 'Output === <SELF> verbatim!',
        caption: mode === 'double'
          ? 'Step 4/4 (Halt): B combines <A> and <B> into <SELF2> and prints two copies <SELF2>#<SELF2>.'
          : 'Step 4/4 (Halt): B combines <A> + <B> = <AB> = <SELF> and halts. Output matches source bit-for-bit!'
      }
    ];

    return {
      ok: true,
      mode: mode,
      bLabel: bLabel,
      deps: deps,
      aCode: aCode,
      bCode: bCode,
      selfCode: selfCode,
      computedA: computedA,
      output: finalOutput,
      isExactQuine: finalOutput === selfCode,
      isDoubleQuine: finalOutput === selfCode + '#' + selfCode,
      steps: steps
    };
  }

  /**
   * Check whether w is in {0^n 1^n | n >= 0}
   */
  function is0n1n(w) {
    if (typeof w !== 'string') return false;
    let i = 0;
    while (i < w.length && w[i] === '0') i++;
    const zeros = i;
    while (i < w.length && w[i] === '1') i++;
    const ones = i - zeros;
    return i === w.length && zeros === ones;
  }

  /**
   * General Recursion Theorem builder: R = ABT computing r(w) = t(<R>, w).
   * Presets for T:
   *  - 'self-print':       t(s, w) = s
   *  - 'length-and-input': t(s, w) = "len(<R>)=" + s.length + " | w=" + w
   *  - 'fixed-point':      f(s) = s + " ; NOOP_PAD", simulates f(<R>) on w
   *  - 'regular-sabotage': queries mock oracle H(<R>) in {'ACCEPT','REJECT'}
   */
  function buildRecursionMachine(options) {
    const opts = options || {};
    const preset = opts.preset || 'length-and-input';
    const w = opts.w !== undefined ? String(opts.w) : '0011';
    const bLabel = (opts.bLabel || 'wrapper').trim() || 'wrapper';
    const oracleVerdict = opts.oracleVerdict === 'REJECT' ? 'REJECT' : 'ACCEPT';

    const tCodeMap = {
      'self-print': 'T(s,w): erase w; print s',
      'length-and-input': 'T(s,w): print "len=" + |s| + ", w=" + w',
      'fixed-point': 'T(s,w): compute f(s)=pad(s); simulate f(s) on w',
      'regular-sabotage': 'T(s,w): if H(s)=ACCEPT then accept(w in 0^n1^n) else ACCEPT'
    };

    const tCode = tCodeMap[preset] || tCodeMap['length-and-input'];
    const bCode = 'B[' + bLabel + ']: read (w,m); a=q\'(m); R=combine(a,m); hand (R,w) to T';
    const btCode = combine(bCode, tCode);
    const aCode = qPrime(btCode);
    const rCode = combine(aCode, btCode);
    const deps = checkDependencyGraph({ T: [], B: [], BT: ['B', 'T'], A: ['BT'], R: ['A', 'BT'] });

    function evalT(desc, inputStr) {
      if (preset === 'self-print') {
        return { output: desc, detail: 'Prints its own description <R>.' };
      }
      if (preset === 'length-and-input') {
        return {
          output: 'len(<R>)=' + desc.length + ', w=' + escapeStr(inputStr),
          detail: 'Uses both own encoding length (' + desc.length + ' chars) and input w.'
        };
      }
      if (preset === 'fixed-point') {
        const transformed = desc + ' ; NOOP_PAD';
        const accepts = inputStr.length % 2 === 0;
        return {
          output: 'f(<R>)=' + transformed.length + ' chars (syntactically != <R>); behavior on w: ' + (accepts ? 'ACCEPT' : 'REJECT'),
          detail: 'Semantic fixed point: L(R) = L(f(<R>)) even though <R> != f(<R>) (|<R>|=' + desc.length + ' < |f(<R>)|=' + transformed.length + ').',
          transformedCode: transformed
        };
      }
      if (preset === 'regular-sabotage') {
        if (oracleVerdict === 'ACCEPT') {
          const acc = is0n1n(inputStr);
          return {
            output: acc ? 'ACCEPT' : 'REJECT',
            detail: 'CONTRADICTION: H(<D>) claims L(D) is regular, so D switches to {0^n 1^n} (NONREGULAR!). On w=' + escapeStr(inputStr) + ', D outputs ' + (acc ? 'ACCEPT' : 'REJECT') + '.',
            claimedRegular: true,
            actualLanguage: '{0^n 1^n | n >= 0} (nonregular)',
            contradiction: true
          };
        }
        return {
          output: 'ACCEPT',
          detail: 'CONTRADICTION: H(<D>) claims L(D) is nonregular, so D accepts every string: L(D) = Sigma* (REGULAR!). On w=' + escapeStr(inputStr) + ', D outputs ACCEPT.',
          claimedRegular: false,
          actualLanguage: 'Sigma* (regular)',
          contradiction: true
        };
      }
      return { output: desc, detail: '' };
    }

    const runtimeEval = evalT(rCode, w);
    const externalEval = evalT(rCode, w);
    const computedA = qPrime(btCode);
    const assembledR = combine(computedA, btCode);

    const steps = [
      {
        id: 0,
        stage: 'INIT',
        active: 'NONE',
        tape: 'w = ' + escapeStr(w),
        caption: 'Step 1/5 (Init): R = ABT receives ONLY input w = ' + escapeStr(w) + '. Its own code <R> is NOT on the tape.'
      },
      {
        id: 1,
        stage: 'RUN_A',
        active: 'A',
        tape: 'w = ' + escapeStr(w) + '  #  <BT> (' + btCode.length + ' chars)',
        caption: 'Step 2/5 (Stage A): A = P\'_<BT> preserves w on the tape, appends stored string <BT>, and jumps to B.'
      },
      {
        id: 2,
        stage: 'RUN_B_Q',
        active: 'B',
        tape: "q'(<BT>) = <A> (" + computedA.length + ' chars)',
        caption: 'Step 3/5 (Stage B computes q\'): B reads <BT> and computes q\'(<BT>) = <A> dynamically.'
      },
      {
        id: 3,
        stage: 'RUN_B_JOIN',
        active: 'B',
        tape: '<R> = <A>+<BT> (' + assembledR.length + ' chars)  #  w = ' + escapeStr(w),
        caption: 'Step 4/5 (Stage B assembles <R>): B combines <A> and <BT> into <R> = <ABT> and places (<R>, w) on the tape for T.'
      },
      {
        id: 4,
        stage: 'RUN_T',
        active: 'T',
        tape: runtimeEval.output,
        caption: 'Step 5/5 (Stage T halts): T computes t(<R>, w) = ' + runtimeEval.output + '. ' + runtimeEval.detail
      }
    ];

    return {
      ok: true,
      preset: preset,
      w: w,
      deps: deps,
      aCode: aCode,
      bCode: bCode,
      tCode: tCode,
      btCode: btCode,
      rCode: rCode,
      assembledR: assembledR,
      rMatchesAssembled: assembledR === rCode,
      output: runtimeEval.output,
      externalTOutput: externalEval.output,
      matchesExternalT: runtimeEval.output === externalEval.output,
      detail: runtimeEval.detail,
      extra: runtimeEval,
      steps: steps
    };
  }

  /**
   * Verified JavaScript quines that run in both Node and browser without DOM.
   */
  const JS_QUINES = [
    {
      id: 'kleene-data-code',
      name: 'Kleene Code+Data Quine (JSON.stringify = q)',
      description: 'Pure code/data split mirroring SELF = AB: does NOT use Function.prototype.toString().',
      source: '((d)=>"("+d+")("+JSON.stringify(d)+")")("(d)=>\\"(\\"+d+\\")(\\"+JSON.stringify(d)+\\")\\"")'
    },
    {
      id: 'fn-tostring',
      name: 'Short Self-Introspecting JS Quine',
      description: 'Compact expression using JS Function serialization.',
      source: '(function f(){return "("+f+")()"})()'
    }
  ];

  function getWorkingJsQuines() {
    return JS_QUINES.map(function (qItem) {
      return Object.assign({}, qItem);
    });
  }

  /**
   * Safely evaluate a JavaScript expression string and test whether output === source.
   */
  function verifyJsQuine(source) {
    const src = String(source).trim();
    if (!src) {
      return { ok: false, isQuine: false, source: src, output: '', error: 'Empty source string.' };
    }
    try {
      const fn = new Function('"use strict"; return (' + src + ');');
      const result = fn();
      const output = String(result);
      return {
        ok: true,
        isQuine: output === src,
        source: src,
        output: output,
        length: src.length
      };
    } catch (err) {
      return {
        ok: false,
        isQuine: false,
        source: src,
        output: '',
        error: err && err.message ? err.message : String(err)
      };
    }
  }

  return {
    q: q,
    qPrime: qPrime,
    combine: combine,
    checkDependencyGraph: checkDependencyGraph,
    buildSelf: buildSelf,
    buildRecursionMachine: buildRecursionMachine,
    is0n1n: is0n1n,
    getWorkingJsQuines: getWorkingJsQuines,
    verifyJsQuine: verifyJsQuine
  };
});
