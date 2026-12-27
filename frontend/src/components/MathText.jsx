import { Fragment, useEffect, useState } from 'react';

const MATH_ENVS = new Set([
  'matrix',
  'pmatrix',
  'bmatrix',
  'Bmatrix',
  'vmatrix',
  'Vmatrix',
  'smallmatrix',
  'array',
  'cases',
  'dcases',
  'rcases',
  'align',
  'align*',
  'aligned',
  'alignedat',
  'gather',
  'gathered',
  'equation',
  'equation*',
  'split',
  'eqnarray',
  'eqnarray*',
]);

// Arity of bare LaTeX commands that take {...} arguments (outside explicit $...$)
const LATEX_ARG_COMMANDS = {
  frac: 2,
  dfrac: 2,
  tfrac: 2,
  cfrac: 2,
  binom: 2,
  dbinom: 2,
  tbinom: 2,
  sqrt: 1,
  overline: 1,
  underline: 1,
  bar: 1,
  hat: 1,
  tilde: 1,
  vec: 1,
  dot: 1,
  ddot: 1,
  text: 1,
  textbf: 1,
  textit: 1,
  textrm: 1,
  mathrm: 1,
  mathbf: 1,
  mathit: 1,
  mathcal: 1,
  mathbb: 1,
  mathsf: 1,
  mathtt: 1,
  operatorname: 1,
  pmod: 1,
  overset: 2,
  underset: 2,
  stackrel: 2,
  xrightarrow: 1,
  xleftarrow: 1,
  textcolor: 2,
  color: 2,
  phantom: 1,
};

const LATEX_SYMBOLS = {
  // Greek lowercase
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ϵ',
  varepsilon: 'ε',
  zeta: 'ζ',
  eta: 'η',
  theta: 'θ',
  vartheta: 'ϑ',
  iota: 'ι',
  kappa: 'κ',
  lambda: 'λ',
  mu: 'μ',
  nu: 'ν',
  xi: 'ξ',
  pi: 'π',
  varpi: 'ϖ',
  rho: 'ρ',
  varrho: 'ϱ',
  sigma: 'σ',
  varsigma: 'ς',
  tau: 'τ',
  upsilon: 'υ',
  phi: 'ϕ',
  varphi: 'φ',
  chi: 'χ',
  psi: 'ψ',
  omega: 'ω',

  // Greek uppercase
  Gamma: 'Γ',
  Delta: 'Δ',
  Theta: 'Θ',
  Lambda: 'Λ',
  Xi: 'Ξ',
  Pi: 'Π',
  Sigma: 'Σ',
  Upsilon: 'Υ',
  Phi: 'Φ',
  Psi: 'Ψ',
  Omega: 'Ω',

  // Operators & relations
  times: '×',
  cdot: '·',
  div: '÷',
  pm: '±',
  mp: '∓',
  ast: '∗',
  star: '⋆',
  circ: '∘',
  bullet: '•',
  oplus: '⊕',
  otimes: '⊗',
  odot: '⊙',
  le: '≤',
  leq: '≤',
  ge: '≥',
  geq: '≥',
  ne: '≠',
  neq: '≠',
  approx: '≈',
  equiv: '≡',
  cong: '≅',
  simeq: '≃',
  sim: '∼',
  propto: '∝',
  ll: '≪',
  gg: '≫',
  prec: '≺',
  succ: '≻',
  preceq: '⪯',
  succeq: '⪰',
  mid: '|',

  // Sets & logic
  in: '∈',
  notin: '∉',
  ni: '∋',
  subset: '⊂',
  subseteq: '⊆',
  subsetneq: '⊊',
  supset: '⊃',
  supseteq: '⊇',
  cup: '∪',
  cap: '∩',
  bigcup: '⋃',
  bigcap: '⋂',
  setminus: '∖',
  emptyset: '∅',
  varnothing: '∅',
  forall: '∀',
  exists: '∃',
  nexists: '∄',
  neg: '¬',
  lnot: '¬',
  land: '∧',
  wedge: '∧',
  lor: '∨',
  vee: '∨',
  implies: '⟹',
  iff: '⟺',
  therefore: '∴',
  because: '∵',
  top: '⊤',
  bot: '⊥',
  vdash: '⊢',
  models: '⊨',
  perp: '⊥',
  parallel: '∥',

  // Arrows
  to: '→',
  rightarrow: '→',
  longrightarrow: '⟶',
  leftarrow: '←',
  longleftarrow: '⟵',
  gets: '←',
  leftrightarrow: '↔',
  longleftrightarrow: '⟷',
  Rightarrow: '⇒',
  Longrightarrow: '⟹',
  Leftarrow: '⇐',
  Longleftarrow: '⟸',
  Leftrightarrow: '⇔',
  Longleftrightarrow: '⟺',
  mapsto: '↦',
  uparrow: '↑',
  downarrow: '↓',
  Uparrow: '⇑',
  Downarrow: '⇓',

  // Big operators & named functions
  sum: '∑',
  prod: '∏',
  coprod: '∐',
  int: '∫',
  iint: '∬',
  oint: '∮',
  lim: 'lim',
  limsup: 'lim sup',
  liminf: 'lim inf',
  sup: 'sup',
  inf: 'inf',
  max: 'max',
  min: 'min',
  arg: 'arg',
  det: 'det',
  gcd: 'gcd',
  log: 'log',
  ln: 'ln',
  lg: 'lg',
  exp: 'exp',
  sin: 'sin',
  cos: 'cos',
  tan: 'tan',
  cot: 'cot',
  sec: 'sec',
  csc: 'csc',
  arcsin: 'arcsin',
  arccos: 'arccos',
  arctan: 'arctan',
  bmod: ' mod ',
  mod: ' mod ',

  // Delimiters & misc
  infty: '∞',
  partial: '∂',
  nabla: '∇',
  ell: 'ℓ',
  hbar: 'ℏ',
  aleph: 'ℵ',
  Re: 'Re',
  Im: 'Im',
  angle: '∠',
  degree: '°',
  prime: '′',
  ldots: '…',
  cdots: '⋯',
  vdots: '⋮',
  ddots: '⋱',
  dots: '…',
  lfloor: '⌊',
  rfloor: '⌋',
  lceil: '⌈',
  rceil: '⌉',
  langle: '⟨',
  rangle: '⟩',
  lvert: '|',
  rvert: '|',
  lVert: '‖',
  rVert: '‖',
  quad: '  ',
  qquad: '    ',
};

const DOUBLE_ESCAPED_CMD_PATTERN = new RegExp(
  '(^|[^\\\\])\\\\\\\\(?=(?:' +
    [...Object.keys(LATEX_ARG_COMMANDS), ...Object.keys(LATEX_SYMBOLS), 'left', 'right', 'begin', 'end'].join('|') +
    ')\\b)',
  'g'
);

const BASE_CHAR_RE = /[A-Za-z0-9)\]}α-ωΑ-ΩλθΘΩΣ∞ℕℝℤ∫∑∏ϵϑϕφ]/;
const EXP_SINGLE_CHAR_RE = /[A-Za-z*+∞ℕℝℤα-ωΑ-Ωεϵθλμσϕφ]/;

function useKatex() {
  const [katex, setKatex] = useState(() =>
    typeof window !== 'undefined' ? window.katex || null : null
  );

  useEffect(() => {
    if (katex) return;
    const sync = () => {
      if (window.katex) setKatex(window.katex);
    };
    sync();
    window.addEventListener('katex:ready', sync);
    window.addEventListener('load', sync);
    return () => {
      window.removeEventListener('katex:ready', sync);
      window.removeEventListener('load', sync);
    };
  }, [katex]);

  return katex;
}

function normalizeMathLatex(expr) {
  return expr.replace(DOUBLE_ESCAPED_CMD_PATTERN, '$1\\');
}

function readBalancedGroup(str, start, openChar, closeChar) {
  if (str[start] !== openChar) return null;
  let depth = 0;
  for (let i = start; i < str.length; i++) {
    if (str[i] === '\\') {
      i++;
      continue;
    }
    if (str[i] === openChar) depth++;
    else if (str[i] === closeChar) {
      depth--;
      if (depth === 0) {
        return {
          raw: str.slice(start, i + 1),
          inner: str.slice(start + 1, i),
          end: i + 1,
        };
      }
    }
  }
  return null;
}

function findClosingDoubleDollar(str, start) {
  for (let i = start; i < str.length - 1; i++) {
    if (str[i] === '\\') {
      i++;
      continue;
    }
    if (str[i] === '$' && str[i + 1] === '$') {
      return i;
    }
  }
  return -1;
}

function findClosingDelim(str, start, delim) {
  for (let i = start; i < str.length - 1; i++) {
    if (str[i] === '\\') {
      if (str[i + 1] === delim[1]) return i;
      i++;
      continue;
    }
  }
  return -1;
}

function findClosingSingleDollar(str, start) {
  const nextChar = str[start + 1] || '';
  const prevChar = start > 0 ? str[start - 1] : '';

  // Never open math immediately before closing punctuation or newlines (e.g. {$}, M[T, $])
  if (!nextChar || ['}', ')', ']', ',', ';', '\n', '\r'].includes(nextChar)) {
    return -1;
  }
  // Never treat suffix '$' (e.g. w$, 5$) as an opening math delimiter
  if (/[A-Za-z0-9]/.test(prevChar) && /[\s.,;:!?)\]}]/.test(nextChar)) {
    return -1;
  }

  let braceDepth = 0;
  for (let k = start + 1; k < str.length; k++) {
    if (str[k] === '\\') {
      k++;
      continue;
    }
    if (str[k] === '\n' && str[k + 1] === '\n') {
      return -1;
    }
    if (str[k] === '{') {
      braceDepth++;
    } else if (str[k] === '}') {
      braceDepth--;
      if (braceDepth < 0) return -1;
    } else if (str[k] === '$' && str[k + 1] !== '$') {
      if (braceDepth !== 0) {
        return -1;
      }
      const inner = str.slice(start + 1, k);
      const afterClose = str[k + 1] || '';

      // Avoid matching currency pairs like "$50 and $100"
      if (inner.trim().length === 0 || /\d/.test(afterClose)) {
        return -1;
      }
      // If spaces hug the inside of $ ... $, require clear math/LaTeX syntax
      if (inner !== inner.trim()) {
        if (/[A-Za-z0-9]/.test(prevChar)) return -1;
        if (!/[\\^_{}=<>+\-*\/≤≥≠→∈∑∏∫]|^\s*[A-Za-z0-9]\s*$/.test(inner)) {
          return -1;
        }
      }
      return k;
    }
  }
  return -1;
}

function findMatchingEnvEnd(str, start, envName) {
  const beginTag = `\\begin{${envName}}`;
  const endTag = `\\end{${envName}}`;
  let depth = 1;
  let idx = start;
  while (idx < str.length) {
    const nextBegin = str.indexOf(beginTag, idx);
    const nextEnd = str.indexOf(endTag, idx);
    if (nextEnd === -1) return -1;
    if (nextBegin !== -1 && nextBegin < nextEnd) {
      depth++;
      idx = nextBegin + beginTag.length;
    } else {
      depth--;
      idx = nextEnd + endTag.length;
      if (depth === 0) return idx;
    }
  }
  return -1;
}

function consumeScripts(str, start) {
  let idx = start;
  while (idx < str.length) {
    if (str[idx] !== '^' && str[idx] !== '_') break;
    let next = idx + 1;
    while (str[next] === ' ') next++;
    if (str[next] === '{') {
      const grp = readBalancedGroup(str, next, '{', '}');
      if (!grp) break;
      idx = grp.end;
    } else if (str[next] && !/\s/.test(str[next])) {
      idx = next + 1;
    } else {
      break;
    }
  }
  return idx;
}

function consumeBareLatexCommand(str, start) {
  const match = str.slice(start).match(/^\\([a-zA-Z]+)/);
  if (!match) return null;
  const cmd = match[1];
  let idx = start + 1 + cmd.length;

  if (Object.prototype.hasOwnProperty.call(LATEX_ARG_COMMANDS, cmd)) {
    const arity = LATEX_ARG_COMMANDS[cmd];
    // Optional [n] for \sqrt[3]{x}
    if (cmd === 'sqrt') {
      let optIdx = idx;
      while (str[optIdx] === ' ') optIdx++;
      if (str[optIdx] === '[') {
        const optGrp = readBalancedGroup(str, optIdx, '[', ']');
        if (optGrp) idx = optGrp.end;
      }
    }

    for (let a = 0; a < arity; a++) {
      while (str[idx] === ' ') idx++;
      if (str[idx] === '{') {
        const grp = readBalancedGroup(str, idx, '{', '}');
        if (!grp) return null;
        idx = grp.end;
      } else if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
        // Handle LaTeX shorthand like \frac12
        if (str[idx] && /[A-Za-z0-9]/.test(str[idx])) {
          idx += 1;
        } else {
          return null;
        }
      } else {
        return null;
      }
    }
    idx = consumeScripts(str, idx);
    return { value: str.slice(start, idx), end: idx };
  }

  if (Object.prototype.hasOwnProperty.call(LATEX_SYMBOLS, cmd)) {
    idx = consumeScripts(str, idx);
    return { value: str.slice(start, idx), end: idx };
  }

  return null;
}

function isSafeUrl(url) {
  return /^https?:\/\//i.test(url);
}

function isSafeImageSrc(src) {
  return (
    /^https?:\/\//i.test(src) ||
    src.startsWith('/') ||
    /^data:image\/(?:png|jpe?g|gif|webp|svg\+xml);base64,/i.test(src)
  );
}

function isImageUrl(url) {
  return /\.(?:png|jpe?g|gif|webp|svg)(?:[?#]|$)/i.test(url);
}

function trimBareUrlTrailingPunct(rawUrl) {
  let url = rawUrl;
  let trailing = '';
  while (url.length > 0) {
    const last = url[url.length - 1];
    if ('.,;:!?\'"'.includes(last)) {
      trailing = last + trailing;
      url = url.slice(0, -1);
    } else if (last === ')') {
      const opens = (url.match(/\(/g) || []).length;
      const closes = (url.match(/\)/g) || []).length;
      if (closes > opens) {
        trailing = last + trailing;
        url = url.slice(0, -1);
      } else {
        break;
      }
    } else if (last === ']') {
      const opens = (url.match(/\[/g) || []).length;
      const closes = (url.match(/\]/g) || []).length;
      if (closes > opens) {
        trailing = last + trailing;
        url = url.slice(0, -1);
      } else {
        break;
      }
    } else {
      break;
    }
  }
  return { url, trailing };
}

function readMarkdownLinkOrImage(str, start) {
  const isImage = str[start] === '!' && str[start + 1] === '[';
  const bracketStart = isImage ? start + 1 : start;
  if (str[bracketStart] !== '[') return null;

  let labelEnd = -1;
  let bracketDepth = 0;
  for (let i = bracketStart + 1; i < str.length; i++) {
    if (str[i] === '\n') return null;
    if (str[i] === '\\') {
      i++;
      continue;
    }
    if (str[i] === '[') bracketDepth++;
    else if (str[i] === ']') {
      if (bracketDepth === 0) {
        labelEnd = i;
        break;
      }
      bracketDepth--;
    }
  }
  if (labelEnd === -1 || str[labelEnd + 1] !== '(') return null;

  let urlEnd = -1;
  let parenDepth = 0;
  for (let i = labelEnd + 2; i < str.length; i++) {
    if (str[i] === '\n') return null;
    if (str[i] === '(') parenDepth++;
    else if (str[i] === ')') {
      if (parenDepth === 0) {
        urlEnd = i;
        break;
      }
      parenDepth--;
    }
  }
  if (urlEnd === -1) return null;

  const label = str.slice(bracketStart + 1, labelEnd);
  const rawTarget = str.slice(labelEnd + 2, urlEnd).trim();
  // Strip optional markdown title: (url "title")
  const targetMatch = rawTarget.match(/^<([^>]+)>(?:\s+["'][^"']*["'])?$/) ||
    rawTarget.match(/^(\S+)(?:\s+["'][^"']*["'])?$/);
  const target = targetMatch ? targetMatch[1] : '';
  if (!target) return null;

  if (isImage) {
    if (!isSafeImageSrc(target)) return null;
    return { type: 'image', src: target, alt: label, end: urlEnd + 1 };
  }
  if (!isSafeUrl(target)) return null;
  return { type: 'link', url: target, label: label || target, end: urlEnd + 1 };
}

function readHtmlImgTag(str, start) {
  if (!/^<img\b/i.test(str.slice(start))) return null;
  const endTag = str.indexOf('>', start);
  if (endTag === -1) return null;
  const tag = str.slice(start, endTag + 1);
  const srcMatch = tag.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
  const src = srcMatch ? (srcMatch[1] ?? srcMatch[2] ?? srcMatch[3] ?? '').trim() : '';
  if (!src || !isSafeImageSrc(src)) return null;
  const altMatch = tag.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const alt = altMatch ? (altMatch[1] ?? altMatch[2] ?? '').trim() : '';
  return { type: 'image', src, alt, end: endTag + 1 };
}

function tokenizeMathAndText(input) {
  // Recover rare JSON-mangled \f/\b before rac{/inom{
  const str = String(input)
    .replace(/\u000crac(?=\{)/g, '\\frac')
    .replace(/\u0008inom(?=\{)/g, '\\binom');

  const segments = [];
  let textBuf = '';

  const flushText = () => {
    if (textBuf) {
      segments.push({ type: 'text', value: textBuf });
      textBuf = '';
    }
  };

  let i = 0;
  while (i < str.length) {
    // 1. Preserve fenced code blocks ```...```
    if (str.startsWith('```', i)) {
      const endFence = str.indexOf('```', i + 3);
      if (endFence !== -1) {
        flushText();
        segments.push({ type: 'code', value: str.slice(i, endFence + 3) });
        i = endFence + 3;
        continue;
      }
    }

    // 2. Preserve inline code `...`
    if (str[i] === '`') {
      let tickLen = 1;
      while (str[i + tickLen] === '`') tickLen++;
      const closeTicks = '`'.repeat(tickLen);
      const endTicks = str.indexOf(closeTicks, i + tickLen);
      if (endTicks !== -1 && !str.slice(i + tickLen, endTicks).includes('\n\n')) {
        flushText();
        segments.push({ type: 'code', value: str.slice(i, endTicks + tickLen) });
        i = endTicks + tickLen;
        continue;
      }
    }

    // 3. Markdown images ![alt](url), Markdown links [label](url), HTML <img>, and bare URLs
    if ((str[i] === '!' && str[i + 1] === '[') || str[i] === '[') {
      const mdItem = readMarkdownLinkOrImage(str, i);
      if (mdItem) {
        flushText();
        segments.push(
          mdItem.type === 'image'
            ? { type: 'image', src: mdItem.src, alt: mdItem.alt }
            : { type: 'link', url: mdItem.url, label: mdItem.label }
        );
        i = mdItem.end;
        continue;
      }
    }

    if (str[i] === '<') {
      const imgTag = readHtmlImgTag(str, i);
      if (imgTag) {
        flushText();
        segments.push({ type: 'image', src: imgTag.src, alt: imgTag.alt });
        i = imgTag.end;
        continue;
      }
    }

    if (str.startsWith('https://', i) || str.startsWith('http://', i)) {
      const urlMatch = str.slice(i).match(/^https?:\/\/[^\s<>"]+/);
      if (urlMatch) {
        const { url, trailing } = trimBareUrlTrailingPunct(urlMatch[0]);
        if (url) {
          flushText();
          if (isImageUrl(url)) {
            segments.push({ type: 'image', src: url, alt: '' });
          } else {
            segments.push({ type: 'link', url, label: url });
          }
          if (trailing) textBuf += trailing;
          i += urlMatch[0].length;
          continue;
        }
      }
    }

    // 4. Display math $$...$$
    if (str[i] === '$' && str[i + 1] === '$') {
      const closeIdx = findClosingDoubleDollar(str, i + 2);
      if (closeIdx !== -1 && str.slice(i + 2, closeIdx).trim().length > 0) {
        flushText();
        segments.push({ type: 'math', value: str.slice(i + 2, closeIdx), display: true });
        i = closeIdx + 2;
        continue;
      }
    }

    // 5. Display math \[...\]
    if (str[i] === '\\' && str[i + 1] === '[') {
      const closeIdx = findClosingDelim(str, i + 2, '\\]');
      if (closeIdx !== -1) {
        flushText();
        segments.push({ type: 'math', value: str.slice(i + 2, closeIdx), display: true });
        i = closeIdx + 2;
        continue;
      }
    }

    // 6. Inline math \(...\)
    if (str[i] === '\\' && str[i + 1] === '(') {
      const closeIdx = findClosingDelim(str, i + 2, '\\)');
      if (closeIdx !== -1) {
        flushText();
        segments.push({ type: 'math', value: str.slice(i + 2, closeIdx), display: false });
        i = closeIdx + 2;
        continue;
      }
    }

    // 7. Standalone \begin{env}...\end{env}
    if (str.startsWith('\\begin{', i)) {
      const envMatch = str.slice(i).match(/^\\begin\{([^}]+)\}/);
      if (envMatch && MATH_ENVS.has(envMatch[1])) {
        const endIdx = findMatchingEnvEnd(str, i + envMatch[0].length, envMatch[1]);
        if (endIdx !== -1) {
          flushText();
          segments.push({ type: 'math', value: str.slice(i, endIdx), display: true });
          i = endIdx;
          continue;
        }
      }
    }

    // 8. Inline math $...$
    if (str[i] === '$' && (i === 0 || str[i - 1] !== '\\')) {
      const closeIdx = findClosingSingleDollar(str, i);
      if (closeIdx !== -1) {
        flushText();
        segments.push({ type: 'math', value: str.slice(i + 1, closeIdx), display: false });
        i = closeIdx + 1;
        continue;
      }
    }

    // 9. Escaped \$ outside math delimiters -> literal $
    if (str[i] === '\\' && str[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    // 10. Base + ^/{...} or (...) or \cmd containing LaTeX backslash (e.g. 2^{\frac{1}{2}})
    if ((str[i] === '^' || str[i] === '_') && textBuf.length > 0 && BASE_CHAR_RE.test(textBuf[textBuf.length - 1])) {
      const lastBase = textBuf[textBuf.length - 1];
      const useEmptyGroupBase = lastBase === ')' || lastBase === ']' || lastBase === '}';
      const mathBase = useEmptyGroupBase ? '{}' : lastBase;

      if (str[i + 1] === '{') {
        const grp = readBalancedGroup(str, i + 1, '{', '}');
        if (grp && grp.inner.includes('\\')) {
          if (!useEmptyGroupBase) textBuf = textBuf.slice(0, -1);
          flushText();
          const endIdx = consumeScripts(str, grp.end);
          segments.push({
            type: 'math',
            value: mathBase + str.slice(i, endIdx),
            display: false,
          });
          i = endIdx;
          continue;
        }
      } else if (str[i + 1] === '(') {
        const grp = readBalancedGroup(str, i + 1, '(', ')');
        if (grp && grp.inner.includes('\\')) {
          if (!useEmptyGroupBase) textBuf = textBuf.slice(0, -1);
          flushText();
          const endIdx = consumeScripts(str, grp.end);
          segments.push({
            type: 'math',
            value: `${mathBase}${str[i]}{${grp.inner}}${str.slice(grp.end, endIdx)}`,
            display: false,
          });
          i = endIdx;
          continue;
        }
      } else if (str[i + 1] === '\\') {
        const bareCmd = consumeBareLatexCommand(str, i + 1);
        if (bareCmd) {
          if (!useEmptyGroupBase) textBuf = textBuf.slice(0, -1);
          flushText();
          const endIdx = consumeScripts(str, bareCmd.end);
          segments.push({
            type: 'math',
            value: mathBase + str[i] + '{' + str.slice(i + 1, bareCmd.end) + '}' + str.slice(bareCmd.end, endIdx),
            display: false,
          });
          i = endIdx;
          continue;
        }
      }
    }

    // 11. Bare LaTeX commands without $ delimiters (e.g. \frac{1}{2}, \theta, \sum_{i=1}^n)
    if (str[i] === '\\') {
      const bare = consumeBareLatexCommand(str, i);
      if (bare) {
        flushText();
        segments.push({ type: 'math', value: bare.value, display: false });
        i = bare.end;
        continue;
      }
      if (['{', '}', '%', '_', '&'].includes(str[i + 1])) {
        textBuf += str[i + 1];
        i += 2;
        continue;
      }
    }

    textBuf += str[i];
    i++;
  }

  flushText();
  return segments;
}

function readPlainExponent(str, start) {
  if (start >= str.length) return null;
  if (str[start] === '{') {
    const grp = readBalancedGroup(str, start, '{', '}');
    if (grp && grp.inner.trim().length > 0) {
      return { content: grp.inner, end: grp.end };
    }
    return null;
  }
  if (str[start] === '(') {
    const grp = readBalancedGroup(str, start, '(', ')');
    if (grp && grp.inner.trim().length > 0) {
      return { content: grp.inner, end: grp.end };
    }
    return null;
  }
  const numMatch = str.slice(start).match(/^[+-]?\d+/);
  if (numMatch) {
    return { content: numMatch[0], end: start + numMatch[0].length };
  }
  const signedLetter = str.slice(start).match(/^[+-][A-Za-z](?![A-Za-z0-9_])/);
  if (signedLetter) {
    return { content: signedLetter[0], end: start + signedLetter[0].length };
  }
  const identWithSub = str.slice(start).match(/^[A-Za-z]+_[A-Za-z0-9_]+/);
  if (identWithSub) {
    return { content: identWithSub[0], end: start + identWithSub[0].length };
  }
  if (EXP_SINGLE_CHAR_RE.test(str[start])) {
    return { content: str[start], end: start + 1 };
  }
  return null;
}

function readPlainSubscript(str, start, textBefore, allowChainedBase = false) {
  if (start >= str.length) return null;
  if (str[start] === '{') {
    const grp = readBalancedGroup(str, start, '{', '}');
    if (grp && grp.inner.trim().length > 0) {
      return { content: grp.inner, end: grp.end };
    }
    return null;
  }

  // Only treat unbraced _ as math subscript when preceded by a math symbol/bracket,
  // a single letter (not part of a multi-letter word), or "log", so SQL/code snake_case
  // identifiers (e.g. mgr_id, A_key, Page_Table) remain untouched.
  const lastBaseChar = textBefore[textBefore.length - 1] || '';
  const prevOfBase = textBefore.length > 1 ? textBefore[textBefore.length - 2] : '';
  const isSymbolOrBracketBase = /[^A-Za-z0-9_]/.test(lastBaseChar);
  const isSingleLetterBase = /[A-Za-z]/.test(lastBaseChar) && !/[A-Za-z_]/.test(prevOfBase);
  const isLogBase = /(?:^|[^A-Za-z0-9_])log$/.test(textBefore);
  if (!allowChainedBase && !isSymbolOrBracketBase && !isSingleLetterBase && !isLogBase) {
    return null;
  }

  const digitMatch = str.slice(start).match(/^\d+(?![A-Za-z_])/);
  if (digitMatch) {
    return { content: digitMatch[0], end: start + digitMatch[0].length };
  }
  const singleLetter = str.slice(start).match(/^[A-Za-z](?![A-Za-z0-9_])/);
  if (singleLetter) {
    return { content: singleLetter[0], end: start + 1 };
  }
  return null;
}

function renderPlainMathText(text, keyPrefix) {
  if (!text || (!text.includes('^') && !text.includes('_'))) {
    return text;
  }

  const nodes = [];
  let buf = '';
  let justEmittedScript = false;
  let i = 0;
  let partIdx = 0;

  while (i < text.length) {
    const ch = text[i];
    const hasBase =
      (buf.length > 0 && BASE_CHAR_RE.test(buf[buf.length - 1])) || justEmittedScript;

    if ((ch === '^' || ch === '_') && hasBase) {
      if (ch === '^') {
        const exp = readPlainExponent(text, i + 1);
        if (exp) {
          if (buf) nodes.push(<Fragment key={`${keyPrefix}-t-${partIdx++}`}>{buf}</Fragment>);
          buf = '';
          nodes.push(
            <sup key={`${keyPrefix}-sup-${partIdx++}`} className="text-[0.75em] leading-none">
              {renderPlainMathText(exp.content, `${keyPrefix}-s-${partIdx}`)}
            </sup>
          );
          justEmittedScript = true;
          i = exp.end;
          continue;
        }
      } else {
        const sub = readPlainSubscript(text, i + 1, buf, justEmittedScript && buf === '');
        if (sub) {
          if (buf) nodes.push(<Fragment key={`${keyPrefix}-t-${partIdx++}`}>{buf}</Fragment>);
          buf = '';
          nodes.push(
            <sub key={`${keyPrefix}-sub-${partIdx++}`} className="text-[0.75em] leading-none">
              {renderPlainMathText(sub.content, `${keyPrefix}-b-${partIdx}`)}
            </sub>
          );
          justEmittedScript = true;
          i = sub.end;
          continue;
        }
      }
    }
    buf += ch;
    justEmittedScript = false;
    i++;
  }

  if (nodes.length === 0) return text;
  if (buf) nodes.push(<Fragment key={`${keyPrefix}-end`}>{buf}</Fragment>);
  return nodes;
}

// Pure-React fallback renderer when KaTeX CDN is unavailable or fails
function readMathAtom(expr, start) {
  let idx = start;
  while (expr[idx] === ' ') idx++;
  if (idx >= expr.length) return { content: '', end: idx };

  if (expr[idx] === '{') {
    const grp = readBalancedGroup(expr, idx, '{', '}');
    if (grp) return { content: grp.inner, end: grp.end };
  }
  if (expr[idx] === '\\') {
    const bare = consumeBareLatexCommand(expr, idx);
    if (bare) return { content: bare.value, end: bare.end };
    if (idx + 1 < expr.length) return { content: expr.slice(idx, idx + 2), end: idx + 2 };
  }
  return { content: expr[idx], end: idx + 1 };
}

function renderMathFallback(rawExpr, keyPrefix) {
  const expr = normalizeMathLatex(rawExpr).trim();
  const nodes = [];
  let textBuf = '';
  let i = 0;
  let partIdx = 0;

  const flushBuf = () => {
    if (textBuf) {
      nodes.push(<Fragment key={`${keyPrefix}-f-${partIdx++}`}>{textBuf}</Fragment>);
      textBuf = '';
    }
  };

  while (i < expr.length) {
    const ch = expr[i];

    if (ch === '{') {
      const grp = readBalancedGroup(expr, i, '{', '}');
      if (grp) {
        flushBuf();
        nodes.push(
          <Fragment key={`${keyPrefix}-g-${partIdx++}`}>
            {renderMathFallback(grp.inner, `${keyPrefix}-gi-${partIdx}`)}
          </Fragment>
        );
        i = grp.end;
        continue;
      }
    }

    if (ch === '^') {
      const atom = readMathAtom(expr, i + 1);
      flushBuf();
      nodes.push(
        <sup key={`${keyPrefix}-sup-${partIdx++}`} className="text-[0.75em] leading-none">
          {renderMathFallback(atom.content, `${keyPrefix}-si-${partIdx}`)}
        </sup>
      );
      i = atom.end;
      continue;
    }

    if (ch === '_') {
      const atom = readMathAtom(expr, i + 1);
      flushBuf();
      nodes.push(
        <sub key={`${keyPrefix}-sub-${partIdx++}`} className="text-[0.75em] leading-none">
          {renderMathFallback(atom.content, `${keyPrefix}-bi-${partIdx}`)}
        </sub>
      );
      i = atom.end;
      continue;
    }

    if (ch === '&') {
      textBuf += '  ';
      i++;
      continue;
    }

    if (ch === '\\') {
      if (expr[i + 1] === '\\') {
        flushBuf();
        nodes.push(<br key={`${keyPrefix}-br-${partIdx++}`} />);
        i += 2;
        continue;
      }
      if (['{', '}', '$', '%', '_', '#', '&', '|'].includes(expr[i + 1])) {
        textBuf += expr[i + 1];
        i += 2;
        continue;
      }
      if ([',', ';', ':', ' '].includes(expr[i + 1])) {
        textBuf += ' ';
        i += 2;
        continue;
      }
      if (expr[i + 1] === '!') {
        i += 2;
        continue;
      }

      const cmdMatch = expr.slice(i).match(/^\\([a-zA-Z]+)/);
      if (cmdMatch) {
        const cmd = cmdMatch[1];
        let nextIdx = i + 1 + cmd.length;

        if (cmd === 'left' || cmd === 'right') {
          while (expr[nextIdx] === ' ') nextIdx++;
          if (expr[nextIdx] === '.') {
            i = nextIdx + 1;
            continue;
          }
          i = nextIdx;
          continue;
        }

        if (cmd === 'begin' || cmd === 'end') {
          while (expr[nextIdx] === ' ') nextIdx++;
          const envGrp = readBalancedGroup(expr, nextIdx, '{', '}');
          if (envGrp) {
            i = envGrp.end;
            continue;
          }
        }

        if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac' || cmd === 'cfrac') {
          const num = readMathAtom(expr, nextIdx);
          const den = readMathAtom(expr, num.end);
          flushBuf();
          nodes.push(
            <span
              key={`${keyPrefix}-frac-${partIdx++}`}
              className="inline-flex flex-col items-center align-middle mx-0.5 leading-tight text-[0.88em]"
            >
              <span className="border-b border-current px-1 pb-px">
                {renderMathFallback(num.content, `${keyPrefix}-fn-${partIdx}`)}
              </span>
              <span className="px-1 pt-px">
                {renderMathFallback(den.content, `${keyPrefix}-fd-${partIdx}`)}
              </span>
            </span>
          );
          i = den.end;
          continue;
        }

        if (cmd === 'binom' || cmd === 'dbinom' || cmd === 'tbinom') {
          const top = readMathAtom(expr, nextIdx);
          const bot = readMathAtom(expr, top.end);
          flushBuf();
          nodes.push(
            <span key={`${keyPrefix}-bin-${partIdx++}`}>
              C({renderMathFallback(top.content, `${keyPrefix}-bt-${partIdx}`)},{' '}
              {renderMathFallback(bot.content, `${keyPrefix}-bb-${partIdx}`)})
            </span>
          );
          i = bot.end;
          continue;
        }

        if (cmd === 'sqrt') {
          while (expr[nextIdx] === ' ') nextIdx++;
          let rootIdx = null;
          if (expr[nextIdx] === '[') {
            const opt = readBalancedGroup(expr, nextIdx, '[', ']');
            if (opt) {
              rootIdx = opt.inner;
              nextIdx = opt.end;
            }
          }
          const rad = readMathAtom(expr, nextIdx);
          flushBuf();
          nodes.push(
            <span key={`${keyPrefix}-sqrt-${partIdx++}`} className="inline-flex items-baseline">
              {rootIdx && <sup className="text-[0.7em] mr-px">{rootIdx}</sup>}
              <span>√</span>
              <span className="border-t border-current px-0.5">
                {renderMathFallback(rad.content, `${keyPrefix}-sq-${partIdx}`)}
              </span>
            </span>
          );
          i = rad.end;
          continue;
        }

        if (cmd === 'overline' || cmd === 'bar') {
          const arg = readMathAtom(expr, nextIdx);
          flushBuf();
          nodes.push(
            <span key={`${keyPrefix}-ol-${partIdx++}`} className="border-t border-current">
              {renderMathFallback(arg.content, `${keyPrefix}-oli-${partIdx}`)}
            </span>
          );
          i = arg.end;
          continue;
        }

        if (cmd === 'underline') {
          const arg = readMathAtom(expr, nextIdx);
          flushBuf();
          nodes.push(
            <span key={`${keyPrefix}-ul-${partIdx++}`} className="underline">
              {renderMathFallback(arg.content, `${keyPrefix}-uli-${partIdx}`)}
            </span>
          );
          i = arg.end;
          continue;
        }

        if (
          [
            'text',
            'textbf',
            'textit',
            'textrm',
            'mathrm',
            'mathbf',
            'mathit',
            'mathcal',
            'mathbb',
            'mathsf',
            'mathtt',
            'operatorname',
          ].includes(cmd)
        ) {
          const arg = readMathAtom(expr, nextIdx);
          flushBuf();
          nodes.push(
            <span key={`${keyPrefix}-tx-${partIdx++}`} className={cmd === 'textbf' || cmd === 'mathbf' ? 'font-semibold' : undefined}>
              {arg.content}
            </span>
          );
          i = arg.end;
          continue;
        }

        if (cmd === 'pmod') {
          const arg = readMathAtom(expr, nextIdx);
          flushBuf();
          nodes.push(
            <span key={`${keyPrefix}-pmod-${partIdx++}`}>
              {' '}
              (mod {renderMathFallback(arg.content, `${keyPrefix}-pm-${partIdx}`)})
            </span>
          );
          i = arg.end;
          continue;
        }

        if (Object.prototype.hasOwnProperty.call(LATEX_SYMBOLS, cmd)) {
          textBuf += LATEX_SYMBOLS[cmd];
          i = nextIdx;
          continue;
        }

        textBuf += cmd;
        i = nextIdx;
        continue;
      }
    }

    textBuf += ch;
    i++;
  }

  flushBuf();
  return nodes;
}

function normalizeImageSrc(src) {
  if (typeof src === 'string' && src.startsWith('/images/')) {
    return `https://raw.githubusercontent.com/Mr-Nobody003/GATE/main/public${src}`;
  }
  return src;
}

function SafeImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = normalizeImageSrc(src);

  if (failed) {
    return (
      <a
        href={resolvedSrc}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300 break-all"
      >
        {alt || resolvedSrc}
      </a>
    );
  }

  return (
    <span className="block my-3">
      <img
        src={resolvedSrc}
        alt={alt || 'Question diagram'}
        loading="lazy"
        onError={() => setFailed(true)}
        className="block max-w-full max-h-96 rounded-xl border border-black/[0.06] dark:border-white/[0.1] bg-white p-2 object-contain"
      />
    </span>
  );
}

export default function MathText({ text }) {
  const katex = useKatex();

  if (text === null || text === undefined || text === '') {
    return null;
  }

  const segments = tokenizeMathAndText(String(text));

  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.type === 'code') {
          return <Fragment key={idx}>{seg.value}</Fragment>;
        }

        if (seg.type === 'image') {
          return <SafeImage key={idx} src={seg.src} alt={seg.alt} />;
        }

        if (seg.type === 'link') {
          return (
            <a
              key={idx}
              href={seg.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300 break-all"
            >
              {seg.label}
            </a>
          );
        }

        if (seg.type === 'text') {
          let val = seg.value;
          // Avoid extra blank lines right around block display equations under whitespace-pre-line
          if (segments[idx - 1]?.type === 'math' && segments[idx - 1]?.display && val.startsWith('\n')) {
            val = val.slice(1);
          }
          if (segments[idx + 1]?.type === 'math' && segments[idx + 1]?.display && val.endsWith('\n')) {
            val = val.slice(0, -1);
          }
          return <Fragment key={idx}>{renderPlainMathText(val, `seg-${idx}`)}</Fragment>;
        }

        const normalized = normalizeMathLatex(seg.value);
        if (katex) {
          try {
            const html = katex.renderToString(normalized, {
              displayMode: seg.display,
              throwOnError: false,
              strict: false,
              errorColor: 'currentColor',
            });
            return (
              <span
                key={idx}
                className={seg.display ? 'block my-2 overflow-x-auto max-w-full' : undefined}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            // Fall through to pure-React fallback
          }
        }

        return (
          <span
            key={idx}
            className={seg.display ? 'block my-2 text-center overflow-x-auto max-w-full' : undefined}
          >
            {renderMathFallback(normalized, `fb-${idx}`)}
          </span>
        );
      })}
    </>
  );
}
