(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Lab_pumpingGameCfl = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function isAnBnCn(s) {
    const m = s.match(/^(a*)(b*)(c*)$/);
    if (!m) return false;
    return m[1].length === m[2].length && m[2].length === m[3].length;
  }

  function isWW(s) {
    if (!/^[01]*$/.test(s)) return false;
    if (s.length % 2 !== 0) return false;
    const half = s.length / 2;
    return s.slice(0, half) === s.slice(half);
  }

  function isAN2(s) {
    if (!/^a*$/.test(s)) return false;
    const n = s.length;
    const r = Math.round(Math.sqrt(n));
    return r * r === n;
  }

  function isL3(s) {
    if (!/^[1234]*$/.test(s)) return false;
    let c1 = 0, c2 = 0, c3 = 0, c4 = 0;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '1') c1++;
      else if (ch === '2') c2++;
      else if (ch === '3') c3++;
      else if (ch === '4') c4++;
    }
    return c1 === c2 && c3 === c4;
  }

  function isAnBn(s) {
    const m = s.match(/^(a*)(b*)$/);
    if (!m) return false;
    return m[1].length === m[2].length;
  }

  const PRESETS = [
    {
      id: 'anbncn',
      name: 'aⁿbⁿcⁿ (Non-CFL)',
      formula: '{ aⁿbⁿcⁿ : n ≥ 0 }',
      isCFL: false,
      minP: 2,
      alphabet: ['a', 'b', 'c'],
      description: 'The canonical non-context-free language (Lecture 6, Example 1). Any window of length ≤ p touches at most two symbol types.',
      defaultTemplate: 'a^p b^p c^p',
      trapTemplate: null,
      membership: isAnBnCn,
    },
    {
      id: 'ww',
      name: 'ww over {0, 1} (Non-CFL)',
      formula: '{ w w : w ∈ {0, 1}* }',
      isCFL: false,
      minP: 2,
      alphabet: ['0', '1'],
      description: 'Duplication language (unlike palindromes wwᴿ, a LIFO stack cannot match the first half in forward order). Beware trivial witnesses like 0²ᵖ!',
      defaultTemplate: '0^p 1^p 0^p 1^p',
      trapTemplate: '0^(2p)',
      membership: isWW,
    },
    {
      id: 'an2',
      name: 'aⁿ² (Non-CFL)',
      formula: '{ aⁿ² : n ≥ 0 }',
      isCFL: false,
      minP: 2,
      alphabet: ['a'],
      description: 'Unary square-length language. Pumping adds 1 ≤ |vy| ≤ p to p², landing strictly between p² and (p+1)²!',
      defaultTemplate: 'a^(p^2)',
      trapTemplate: null,
      membership: isAN2,
    },
    {
      id: 'l3',
      name: '#1=#2 and #3=#4 (Lecture 6 Ex. 3, Non-CFL)',
      formula: '{ w ∈ {1,2,3,4}* : #1=#2 and #3=#4 }',
      isCFL: false,
      minP: 2,
      alphabet: ['1', '2', '3', '4'],
      description: 'Compare the trap witness 1ᵖ2ᵖ3ᵖ4ᵖ (adversary survives!) with the interleaved witness 1ᵖ3ᵖ2ᵖ4ᵖ (beats all splits).',
      defaultTemplate: '1^p 3^p 2^p 4^p',
      trapTemplate: '1^p 2^p 3^p 4^p',
      membership: isL3,
    },
    {
      id: 'anbn',
      name: 'aⁿbⁿ (Context-Free — Unbeatable!)',
      formula: '{ aⁿbⁿ : n ≥ 0 }',
      isCFL: true,
      minP: 2,
      alphabet: ['a', 'b'],
      description: 'This language IS context-free (pumping length p = 2). No matter what string s ∈ L with |s| ≥ p you pick, the adversary always has a legal uvxyz split that pumps forever!',
      defaultTemplate: 'a^p b^p',
      trapTemplate: 'a^p b^p',
      membership: isAnBn,
    },
  ];

  const PRESET_MAP = new Map(PRESETS.map((pr) => [pr.id, pr]));

  function getPreset(id) {
    const p = PRESET_MAP.get(id);
    if (!p) throw new Error('Unknown preset id: ' + id);
    return p;
  }

  function evalExponent(expr, p) {
    const clean = expr.replace(/\s+/g, '');
    if (/^\d+$/.test(clean)) return parseInt(clean, 10);
    if (clean === 'p') return p;
    let m;
    if ((m = clean.match(/^(\d+)\*?p$/))) return parseInt(m[1], 10) * p;
    if ((m = clean.match(/^p\^(\d+)$/))) return Math.pow(p, parseInt(m[1], 10));
    if ((m = clean.match(/^p\+(\d+)$/))) return p + parseInt(m[1], 10);
    if ((m = clean.match(/^p-(\d+)$/))) return Math.max(0, p - parseInt(m[1], 10));
    throw new Error('Unsupported exponent expression: "' + expr + '" (try p, 2p, p^2, p+1, or an integer)');
  }

  function parseWitnessTemplate(template, p) {
    const raw = String(template || '').trim();
    if (!raw || raw === 'ε' || raw === 'eps') return '';
    // Support expressions like "a^p b^p c^p", "0^(2p)", "a^(p^2)", "1^p 3^p 2^p 4^p", or literal strings
    let out = '';
    let i = 0;
    while (i < raw.length) {
      if (/\s/.test(raw[i])) {
        i++;
        continue;
      }
      const ch = raw[i];
      if (i + 1 < raw.length && raw[i + 1] === '^') {
        i += 2;
        let expStr = '';
        if (raw[i] === '(') {
          const close = raw.indexOf(')', i);
          if (close === -1) throw new Error('Unclosed parenthesis in witness template.');
          expStr = raw.slice(i + 1, close);
          i = close + 1;
        } else if (raw[i] === 'p') {
          expStr = 'p';
          i++;
        } else {
          let j = i;
          while (j < raw.length && /[0-9]/.test(raw[j])) j++;
          if (j < raw.length && raw[j] === 'p') j++;
          expStr = raw.slice(i, j);
          i = j;
        }
        const count = evalExponent(expStr, p);
        if (count < 0 || count > 200) throw new Error('Expanded witness too long (max 200 chars).');
        out += ch.repeat(count);
      } else {
        out += ch;
        i++;
      }
    }
    return out;
  }

  function pumpString(split, i) {
    if (!Number.isInteger(i) || i < 0) throw new Error('Pumping exponent i must be a non-negative integer.');
    return split.u + split.v.repeat(i) + split.x + split.y.repeat(i) + split.z;
  }

  function validateSplit(s, split, p) {
    const errors = [];
    const joined = split.u + split.v + split.x + split.y + split.z;
    if (joined !== s) errors.push('Concatenation u + v + x + y + z does not equal witness s.');
    if (split.v.length + split.y.length <= 0) errors.push('Condition 2 violated: must have |vy| > 0.');
    if (split.v.length + split.x.length + split.y.length > p) {
      errors.push(`Condition 3 violated: |vxy| = ${split.v.length + split.x.length + split.y.length} > p (${p}).`);
    }
    return { valid: errors.length === 0, errors };
  }

  function enumerateSplits(s, p) {
    const n = s.length;
    const splits = [];
    for (let a = 0; a < n; a++) {
      const maxD = Math.min(n, a + p);
      for (let d = a + 1; d <= maxD; d++) {
        for (let b = a; b <= d; b++) {
          for (let c = b; c <= d; c++) {
            const vyLen = (b - a) + (d - c);
            if (vyLen === 0) continue;
            splits.push({
              u: s.slice(0, a),
              v: s.slice(a, b),
              x: s.slice(b, c),
              y: s.slice(c, d),
              z: s.slice(d),
              a,
              b,
              c,
              d,
            });
          }
        }
      }
    }
    return splits;
  }

  function testLearnerMove(presetId, split, i) {
    const preset = getPreset(presetId);
    const pumped = pumpString(split, i);
    const inLanguage = preset.membership(pumped);
    return {
      pumped,
      inLanguage,
      learnerRefutedSplit: !inLanguage,
    };
  }

  function evaluateWitness(presetId, s, p, maxPumpI) {
    const preset = getPreset(presetId);
    const maxI = typeof maxPumpI === 'number' ? maxPumpI : 4;

    if (!preset.membership(s)) {
      return {
        validWitness: false,
        error: `String "${s || 'ε'}" is NOT in ${preset.formula}. Choose a witness s ∈ L.`,
      };
    }
    if (s.length < p) {
      return {
        validWitness: false,
        error: `String length |s| = ${s.length} is less than pumping length p = ${p}. Choose |s| ≥ p.`,
      };
    }

    const splits = enumerateSplits(s, p);
    const testExponents = [0];
    for (let k = 2; k <= maxI; k++) testExponents.push(k);

    let survivingSplit = null;
    let survivingCount = 0;
    const killedSamples = [];
    const seenSignature = new Set();

    for (const sp of splits) {
      let killerI = null;
      let killerStr = null;
      for (const k of testExponents) {
        const pumped = pumpString(sp, k);
        if (!preset.membership(pumped)) {
          killerI = k;
          killerStr = pumped;
          break;
        }
      }
      if (killerI === null) {
        survivingCount++;
        if (!survivingSplit) {
          // Prefer a neat minimal surviving split (e.g., shortest vxy, balanced v and y)
          survivingSplit = sp;
        } else {
          const curScore = sp.v.length + sp.x.length + sp.y.length + (sp.x.length > 0 ? 1 : 0);
          const bestScore = survivingSplit.v.length + survivingSplit.x.length + survivingSplit.y.length + (survivingSplit.x.length > 0 ? 1 : 0);
          if (curScore < bestScore) survivingSplit = sp;
        }
      } else {
        // Group representative killed splits by distinct (v-chars, y-chars, region) so UI stepping is concise
        const vSet = Array.from(new Set(sp.v.split(''))).sort().join('');
        const ySet = Array.from(new Set(sp.y.split(''))).sort().join('');
        const region = Math.floor((sp.a * 4) / Math.max(1, s.length));
        const sig = `${region}|${vSet}|${ySet}|${killerI}`;
        if (!seenSignature.has(sig) && killedSamples.length < 12) {
          seenSignature.add(sig);
          killedSamples.push({
            split: sp,
            killerI,
            pumped: killerStr,
          });
        }
      }
    }

    return {
      validWitness: true,
      witness: s,
      p,
      presetId,
      learnerWins: survivingCount === 0,
      totalSplits: splits.length,
      survivingCount,
      killedCount: splits.length - survivingCount,
      survivingSplit,
      killedSamples,
    };
  }

  return {
    PRESETS,
    getPreset,
    parseWitnessTemplate,
    pumpString,
    validateSplit,
    enumerateSplits,
    testLearnerMove,
    evaluateWitness,
  };
});
