'use strict';
/* ==========================================================================
   skins.js —— 每词一套皮肤：把 JSON 里的 skin 配方编译成 CSS
   --------------------------------------------------------------------------
   skin = {
     name:      "警戒线",            // 皮肤名（写进生成注释）
     watermark: "止",                // hero 右侧巨型水印字（可空）
     palette:   { paper,paper2,accent,accentSoft,c2,c2Soft,c3,c3Soft,ink,deep },
     hero:      "dark" | "paper" | "split" | "band",
     font:      "sans" | "serif" | "mono" | "condensed" | "rounded",
     motif:     "hazard" | "ripple" | "grid" | "dots" | "vlines" | "waves"
              | "confetti" | "contour" | "blueprint" | "none",
     align:     "left" | "center",
     wordSize:  108                  // 可选，hero 大字字号
   }
   输出：主题级 CSS（变量 + hero 装饰 + 底纹 + 字体），直接拼在 _hero.css 后。
   ========================================================================== */

/* ---------------- 颜色工具 ---------------- */
const hex = c => {
  let h = String(c || '').replace('#', '').trim();
  if (h.length === 3) h = h.split('').map(x => x + x).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return [0, 0, 0];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
};
const rgba = (c, a) => { const [r, g, b] = hex(c); return `rgba(${r},${g},${b},${a})`; };
const darken = (c, f) => {
  const [r, g, b] = hex(c), k = 1 - f;
  return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;
};
const lum = c => { const [r, g, b] = hex(c); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
const bare = c => String(c || '').replace('#', '');

/* ---------------- 字体 ---------------- */
const FONTS = {
  sans: '"Helvetica Neue",Arial,"PingFang SC",sans-serif',
  serif: '"Songti SC","Noto Serif SC",Georgia,"Times New Roman",serif',
  mono: '"Courier New",Consolas,monospace',
  condensed: '"Arial Narrow","Impact","Helvetica Neue",sans-serif',
  rounded: '"Trebuchet MS",Verdana,"Segoe UI",sans-serif'
};
const TYPE_CSS = {
  sans: '',
  serif: '.word-anim{font-weight:900;letter-spacing:0;}',
  mono: '.word-anim{font-weight:800;letter-spacing:-.01em;}',
  condensed: '.word-anim{font-weight:900;letter-spacing:-.035em;}',
  rounded: '.word-anim{font-weight:800;letter-spacing:-.02em;}'
};

/* ---------------- 页面底纹 ---------------- */
function bodyMotif(name, p) {
  const A = p.accent, I = p.ink, C2 = p.c2 || A, C3 = p.c3 || I;
  const a = x => rgba(A, x), i = x => rgba(I, x), c2 = x => rgba(C2, x), c3 = x => rgba(C3, x);
  const base = `body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;`;
  switch (name) {
    case 'hazard':
      return base + `background-image:repeating-linear-gradient(45deg,transparent 0 16px,${a(.12)} 16px 30px);animation:skDrift 34s linear infinite;}`;
    case 'ripple':
      return base + `background-image:repeating-radial-gradient(circle at 84% -12%,transparent 0 36px,${a(.11)} 36px 37.5px);}`;
    case 'grid':
      return base + `background-image:linear-gradient(${i(.055)} 1px,transparent 1px),linear-gradient(90deg,${i(.055)} 1px,transparent 1px);background-size:54px 54px;}`;
    case 'dots':
      return base + `background-image:radial-gradient(circle,${i(.13)} 1.1px,transparent 1.6px);background-size:22px 22px;animation:skDrift 42s linear infinite;}`;
    case 'vlines':
      return base + `background-image:repeating-linear-gradient(90deg,transparent 0 54px,${a(.10)} 54px 56px);animation:skDriftX 28s linear infinite;}`;
    case 'waves':
      return base + `background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='40'%3E%3Cpath d='M0 20q30-15 60 0t60 0' fill='none' stroke='%23${bare(A)}' stroke-opacity='0.16' stroke-width='2'/%3E%3C/svg%3E");background-size:120px 40px;animation:skDriftX 32s linear infinite;}`;
    case 'confetti':
      return base + `background-image:radial-gradient(circle,${a(.30)} 2px,transparent 2.6px),radial-gradient(circle,${c2(.26)} 1.8px,transparent 2.4px),radial-gradient(circle,${c3(.24)} 1.6px,transparent 2.2px);background-size:92px 92px,70px 70px,116px 116px;background-position:0 0,34px 40px,64px 12px;}`;
    case 'contour':
      return base + `background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cg fill='none' stroke='%23${bare(A)}' stroke-opacity='0.13' stroke-width='1.4'%3E%3Cellipse cx='110' cy='110' rx='34' ry='26'/%3E%3Cellipse cx='110' cy='110' rx='62' ry='48' transform='rotate(12 110 110)'/%3E%3Cellipse cx='110' cy='110' rx='92' ry='72' transform='rotate(-8 110 110)'/%3E%3C/g%3E%3C/svg%3E");background-size:220px 220px;}`;
    case 'blueprint':
      return base + `background-image:linear-gradient(${i(.05)} 1px,transparent 1px),linear-gradient(90deg,${i(.05)} 1px,transparent 1px),linear-gradient(${a(.10)} 1px,transparent 1px),linear-gradient(90deg,${a(.10)} 1px,transparent 1px);background-size:24px 24px,24px 24px,120px 120px,120px 120px;}`;
    default:
      return '';
  }
}

/* ---------------- hero 逐词纹理 ---------------- */
/* 词 → 稳定哈希（同一词永远同一结果，不随机） */
function wordHash(word) {
  const s = String(word || '').toLowerCase();
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

const HERO_TEX = ['dots', 'grid', 'rules', 'stripe', 'halo'];

/* 返回一串 background-image 图层（含 position/size），直接拼进 --hero-bg 的最前面 */
function heroTexture(word, p, dark) {
  if (!word) return '';
  const h = wordHash(word);
  const kind = HERO_TEX[h % HERO_TEX.length];
  const accent = p.accent || '#8C2F39';
  const c = a => (dark ? `rgba(255,255,255,${a})` : rgba(accent, a));

  switch (kind) {
    case 'dots':
      return `radial-gradient(circle,${c(.06)} 1px,transparent 1.4px) 0 0/11px 11px`;
    case 'grid':
      return `repeating-linear-gradient(0deg,${c(.05)} 0 1px,transparent 1px 26px),`
        + `repeating-linear-gradient(90deg,${c(.05)} 0 1px,transparent 1px 26px)`;
    case 'rules':
      return `repeating-linear-gradient(180deg,${c(.07)} 0 1px,transparent 1px 22px)`;
    case 'stripe':
      return `repeating-linear-gradient(45deg,${c(.05)} 0 2px,transparent 2px 12px)`;
    default: {
      const corner = ['0% 0%', '100% 0%', '100% 100%', '0% 100%'][(h >>> 3) % 4];
      return `radial-gradient(58% 76% at ${corner},${c(.10)} 0%,transparent 66%),`
        + `radial-gradient(38% 52% at ${corner},${c(.06)} 0%,transparent 72%)`;
    }
  }
}

/* ---------------- hero 造型 ---------------- */
function heroBlock(kind, p, skin, word) {
  const accent = p.accent, deep = p.deep || '#241F1A', ink = p.ink, paper = p.paper;
  const dark = kind === 'dark';
  const vars = [];
  let css = '';
  /* 纹理在前、原背景在后：只叠 --hero-bg 一条值，不用 ::before/::after，零冲突 */
  const tex = heroTexture(word, p, dark);
  const bg = v => (tex ? `${tex},${v}` : v);

  if (dark) {
    const darkBg = `radial-gradient(125% 125% at 82% 4%,${rgba(accent, .58)} 0%,${deep} 48%,${darken(deep, .3)} 100%)`;
    vars.push(`--hero-bg:${bg(darkBg)}`);
    vars.push('--hero-ink:#F7F0E4', '--hero-word:#FFF8EC', `--word-shadow:${rgba(accent, .85)}`);
    vars.push('--hero-pad:96px 56px 72px');
    /* .pos-anim 默认是 deep 底 + paper 字；深底卡的 paper 本身是深色，会变成深底深字看不见 */
    css += `.hero .pos-anim{background:#F7F0E4;color:${deep};border-color:#F7F0E4;}`;
    /* 音标胶囊 / 释义胶囊同理：默认拿 cb-2-soft、cb-3-soft 做底、拿 ink 描边，
       深底卡上这两样都是深的，胶囊整体糊进背景。统一改成浅底深字。 */
    css += `.hero .ipa-anim{background:#F2E8D2;color:${deep};border-color:#F7F0E4;box-shadow:3px 3px 0 ${rgba(accent, .9)};}`;
    css += `.hero .spell-hint{background:#EBDFC5;color:${deep};border-color:#F7F0E4;box-shadow:3px 3px 0 ${rgba(accent, .7)};}`;
    css += `.hero .speak-btn{border-color:#F7F0E4;}`;
  } else if (kind === 'split') {
    const splitBg = `linear-gradient(104deg,${paper} 0 62%,${rgba(accent, .20)} 62% 100%)`;
    vars.push(`--hero-bg:${bg(splitBg)}`);
    vars.push(`--hero-ink:${ink}`, `--hero-word:${ink}`, `--word-shadow:${accent}`);
    vars.push('--hero-pad:88px 56px 68px');
    css += `.hero::before{content:"";position:absolute;top:-6%;bottom:-6%;left:59%;width:12px;background:${accent};transform:skewX(-12deg);z-index:1;pointer-events:none;}`;
  } else if (kind === 'band') {
    vars.push(`--hero-bg:${bg(paper)}`, `--hero-ink:${ink}`, `--hero-word:${ink}`, `--word-shadow:${accent}`);
    vars.push('--hero-pad:94px 56px 70px');
    css += `.hero .word-anim{background:${rgba(accent, .18)};box-shadow:0 0 0 20px ${rgba(accent, .18)};}`;
  } else {
    vars.push(`--hero-bg:${bg(paper)}`, `--hero-ink:${ink}`, `--hero-word:${ink}`, `--word-shadow:${accent}`);
    vars.push('--hero-pad:84px 56px 62px');
    css += `.hero::before{content:"";position:absolute;top:0;left:0;right:0;height:9px;background:${accent};z-index:3;pointer-events:none;}`;
  }

  if (skin.watermark) {
    const wmColor = dark ? 'rgba(255,250,242,.07)' : rgba(ink, .07);
    css += `.hero::after{content:"${skin.watermark}";position:absolute;right:26px;top:50%;`
      + `transform:translateY(-50%) rotate(-8deg);font-family:var(--font-display);`
      + `font-size:180px;font-weight:900;line-height:1;letter-spacing:0;`
      + `color:${wmColor};pointer-events:none;z-index:1;}`;
  }
  return { vars, css };
}

/* ---------------- 主入口 ---------------- */
function renderSkin(skin, word) {
  skin = skin || {};
  const p = skin.palette || {};
  const accent = p.accent || '#8C2F39';
  const ink = p.ink || '#211C18';
  const paper = p.paper || '#F6F1E7';
  const hero = heroBlock(skin.hero || 'paper', p, skin, word);
  const fontKey = FONTS[skin.font] ? skin.font : 'sans';
  const align = skin.align === 'left' ? 'left' : 'center';
  const wordSize = skin.wordSize || (skin.hero === 'split' ? 98 : 108);

  /* 深底卡的正文区仍是浅纸：#FFFCF5 (root-family)。palette 里那几个 *Soft 一旦写成实色深调，
     正文的淡色块就变成深底深字（2026-12-05 在 power 词根块上踩到）。深底卡一律改成
     accent 的低透明度色，叠在浅纸上自然是淡块。 */
  const isDark = skin.hero === 'dark';
  const soft = (c, alpha, given) => (isDark ? rgba(c, alpha) : (given || rgba(c, alpha)));

  const rootVars = [
    `--paper:${paper}`, `--paper-2:${p.paper2 || p.paper || paper}`,
    `--cb-accent:${accent}`, `--cb-accent-soft:${soft(accent, .16, p.accentSoft)}`,
    `--cb-2:${p.c2 || '#3D5661'}`, `--cb-2-soft:${soft(p.c2 || '#3D5661', .16, p.c2Soft)}`,
    `--cb-3:${p.c3 || '#8A7446'}`, `--cb-3-soft:${soft(p.c3 || '#8A7446', .16, p.c3Soft)}`,
    `--ink:${ink}`, `--deep:${p.deep || ink}`, `--cb-deep:${p.deep || ink}`,
    `--font-display:${FONTS[fontKey]}`,
    `--hero-align:${align}`, `--hero-justify:${align === 'left' ? 'flex-start' : 'center'}`,
    `--word-size:${wordSize}px`, `--word-size-sm:${Math.round(wordSize * 0.48)}px`,
    ...hero.vars
  ];

  const onAccent = lum(accent) > 0.62 ? ink : '#FBF5E9';
  /* 词根行那个词素胶囊默认是 accent 底 + ink 字（base 里按 #C97B4A 那种中明度 accent 定的）。
     accent 一旦调暗（深底卡全部、部分浅底卡也是），ink 字就糊进胶囊——按亮度改浅字。 */
  const stemFg = lum(accent) > 0.42 ? ink : '#FFF8EC';
  const extra = [
    (skin.hero === 'dark' ? '' : `.hero .ipa-anim,.hero .spell-hint{color:${ink};}`),
    `.root-line .stem{color:${stemFg};}`,
    `.section-title,.image-card .ic-label{font-family:var(--font-display);}`,
    `.image-card .ic-label,.image-card .ic-main .hl{color:${onAccent};}`,
    TYPE_CSS[fontKey],
    bodyMotif(skin.motif || 'none', p),
    '@keyframes skDrift{to{background-position:64px 64px;}}',
    '@keyframes skDriftX{to{background-position:56px 0;}}'
  ].filter(Boolean).join('\n');

  return `/* 皮肤：${skin.name || '自定义'} —— hero:${skin.hero || 'paper'} / font:${fontKey} / motif:${skin.motif || 'none'} */\n`
    + `:root{\n  ${rootVars.join(';\n  ')};\n}\n`
    + hero.css + '\n'
    + extra + '\n';
}

module.exports = { renderSkin };
