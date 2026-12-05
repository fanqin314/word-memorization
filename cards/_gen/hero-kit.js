'use strict';
/* ---------------- 轻量眉头工具 ----------------
 * 目的：一张卡的眉头从「40 行手绘 SVG + 逐字母手调」降到 5~8 行。
 * 用法见 heroes/_tpl.js。
 *
 * 设计前提：
 *   1. 构型内置，天然避开释义胶囊安全区（viewBox x225~675 / y111~161），
 *      主体只出现在两侧、顶部 y<105、底部 y>168 三条带里。
 *   2. 构型本身横贯全宽，所以 mirror 默认 false——不用再逐词判断要不要镜像。
 *   3. 字母动效保留「每词一套」的手感：keyframes 名带词前缀 + 逐字母配色/错峰，
 *      但运动曲线从 7 个原型里挑，不再每次从零设计。
 *   4. 颜色只用 CSS 变量：c1=--cb-accent  c2=--cb-2  c3=--cb-3  ink=--ink。
 */

const ART = {
  /* 地平线：一条基线 + 两侧低丘 + 几根零星竖线 */
  horizon: `
        <path class="kit-line" d="M0 170H900"/>
        <path class="kit-line faint" d="M0 187H900"/>
        <path class="kit-soft c3" d="M0 170q46-30 104-18t86 18z"/>
        <path class="kit-soft c2" d="M0 170q96-22 180-10t120 10z" opacity=".6"/>
        <path class="kit-soft c3" d="M900 170q-46-30-104-18t-86 18z"/>
        <path class="kit-soft c2" d="M900 170q-96-22-180-10t-120 10z" opacity=".6"/>
        <g class="kit-line c2 faint">
          <path d="M58 170v-26"/><path d="M82 170v-16"/><path d="M842 170v-28"/><path d="M866 170v-17"/>
        </g>`,

  /* 远山：两层山脊，左右各一簇，中段留空 */
  hills: `
        <path class="kit-soft c3" d="M0 170q70-54 150-32t124 32z"/>
        <path class="kit-soft c2" d="M0 170q92-32 178-16t112 16z" opacity=".7"/>
        <path class="kit-soft c3" d="M900 170q-70-54-150-32t-124 32z"/>
        <path class="kit-soft c2" d="M900 170q-92-32-178-16t-112 16z" opacity=".7"/>
        <path class="kit-line faint" d="M0 170H900"/>`,

  /* 涟漪：底部三层横向波纹 */
  ripple: `
        <g class="kit-line c2">
          <path d="M0 172q45 9 90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0" opacity=".32"/>
          <path d="M0 182q45 9 90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0" opacity=".22"/>
          <path d="M0 192q45 9 90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0" opacity=".14"/>
        </g>`,

  /* 门拱：左右立柱 + 顶部一道拱线，中段在胶囊上方 */
  arch: `
        <path class="kit-line c2" d="M118 200V92q0-48 48-48h568q48 0 48 48v108"/>
        <path class="kit-line faint" d="M138 200V96q0-30 30-30h564q30 0 30 30v104"/>
        <path class="kit-line c1 faint" d="M118 200h20M762 200h20"/>`,

  /* 斜带：左右顶部各一道色块，斜向切进来 */
  ribbon: `
        <path class="kit-soft c1" d="M-30 26L204 -6v42L-30 74z"/>
        <path class="kit-soft c1" d="M930 26L696 -6v42L930 74z"/>
        <path class="kit-line c2 faint" d="M-30 74L204 36M930 74L696 36"/>`,

  /* 光束：两上角斜射下来的淡扇形 */
  beam: `
        <path class="kit-soft c3" d="M0 0h196L26 128z"/>
        <path class="kit-soft c3" d="M900 0H704L874 128z"/>
        <path class="kit-line c1 faint" d="M196 0L26 128M704 0L874 128"/>`,

  /* 刻度：两侧点阵 + 顶部短刻度，度量感 */
  grid: `
        <g class="kit-line c2 faint">
          <path d="M30 30h22M30 56h14M30 82h22M848 30h22M856 56h14M848 82h22"/>
        </g>
        <g class="kit-soft c3">
          <circle cx="72" cy="30" r="2.4"/><circle cx="72" cy="56" r="2.4"/><circle cx="72" cy="82" r="2.4"/>
          <circle cx="828" cy="30" r="2.4"/><circle cx="828" cy="56" r="2.4"/><circle cx="828" cy="82" r="2.4"/>
        </g>
        <path class="kit-line faint" d="M0 170H900"/>`,

  /* 边框：上下两道细线 + 四角刻线，最省事也最稳 */
  frame: `
        <path class="kit-line faint c3" d="M0 12H900"/>
        <path class="kit-line faint c3" d="M0 192H900"/>
        <g class="kit-line c2">
          <path d="M30 12v18"/><path d="M870 12v18"/><path d="M30 192v-18"/><path d="M870 192v-18"/>
        </g>`
};

/* 字母动效原型：kf 出关键帧，anim 出 animation 简写 */
const PRESETS = {
  /* 上浮 */
  rise: p => ({
    kf: `@keyframes ${p}Rise{0%{opacity:0;transform:translateY(16px);}68%{opacity:1;transform:translateY(-2px);}100%{opacity:1;transform:translateY(0);}}`,
    anim: `${p}Rise .86s cubic-bezier(.22,1,.36,1) forwards`
  }),
  /* 下落压弹 */
  drop: p => ({
    kf: `@keyframes ${p}Drop{0%{opacity:0;transform:translateY(-22px) scale(.9);}52%{opacity:1;transform:translateY(4px) scaleX(1.08) scaleY(.9);}78%{transform:translateY(-2px) scale(1);}100%{opacity:1;transform:translateY(0);}}`,
    anim: `${p}Drop .94s cubic-bezier(.36,1.4,.5,1) forwards`
  }),
  /* 打字机：纯淡入 */
  type: p => ({
    kf: `@keyframes ${p}Type{0%{opacity:0;}100%{opacity:1;}}`,
    anim: `${p}Type .42s steps(2,end) forwards`
  }),
  /* 放大回弹 */
  pop: p => ({
    kf: `@keyframes ${p}Pop{0%{opacity:0;transform:scale(.62);}60%{opacity:1;transform:scale(1.09);}100%{opacity:1;transform:scale(1);}}`,
    anim: `${p}Pop .78s cubic-bezier(.34,1.5,.46,1) forwards`
  }),
  /* 横向滑入 */
  slide: p => ({
    kf: `@keyframes ${p}Slide{0%{opacity:0;transform:translateX(-20px);}100%{opacity:1;transform:translateX(0);}}`,
    anim: `${p}Slide .8s cubic-bezier(.2,.9,.3,1) forwards`
  }),
  /* 盖章：从大到实，压下来 */
  stamp: p => ({
    kf: `@keyframes ${p}Stamp{0%{opacity:0;transform:scale(1.45) translateY(-8px);}58%{opacity:1;transform:scale(.96) translateY(1px);}100%{opacity:1;transform:scale(1) translateY(0);}}`,
    anim: `${p}Stamp .82s cubic-bezier(.3,1.2,.5,1) forwards`
  }),
  /* 轻微倾斜落下 */
  tilt: p => ({
    kf: `@keyframes ${p}Tilt{0%{opacity:0;transform:translateY(-12px) rotate(-7deg);}100%{opacity:1;transform:translateY(0) rotate(0);}}`,
    anim: `${p}Tilt .88s cubic-bezier(.24,1.3,.4,1) forwards`
  }),
  /* 呼吸淡入（最克制） */
  fade: p => ({
    kf: `@keyframes ${p}Fade{0%{opacity:0;}100%{opacity:1;}}`,
    anim: `${p}Fade .9s ease-out forwards`
  })
};

const ART_CSS = `.hero-art{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-art svg{position:absolute;left:0;right:0;bottom:2px;width:100%;height:auto;}
.hero-art .kit-line{fill:none;stroke:var(--ink);stroke-width:1.7;opacity:.26;stroke-linecap:round;}
.hero-art .kit-line.c1{stroke:var(--cb-accent);}
.hero-art .kit-line.c2{stroke:var(--cb-2);}
.hero-art .kit-line.c3{stroke:var(--cb-3);}
.hero-art .kit-line.faint{opacity:.15;}
.hero-art .kit-soft{stroke:none;}
.hero-art .kit-soft.c1{fill:var(--cb-accent);fill-opacity:.16;}
.hero-art .kit-soft.c2{fill:var(--cb-2);fill-opacity:.16;}
.hero-art .kit-soft.c3{fill:var(--cb-3);fill-opacity:.18;}`;

function letterCss(p, o) {
  const preset = PRESETS[o.preset] || PRESETS.rise;
  const cols = o.colors || ['--cb-accent', '--ink', '--cb-2', '--ink', '--cb-3'];
  const step = typeof o.step === 'number' ? o.step : 0.07;
  const P = preset(p);
  let css = `.word-anim .letter{opacity:0;animation:${P.anim};}\n`;
  for (let i = 1; i <= 14; i++) {
    const c = cols[(i - 1) % cols.length];
    css += `.word-anim .l${i}{animation-delay:${(0.04 + step * (i - 1)).toFixed(2)}s;color:var(${c});}\n`;
  }
  /* 描边/split 皮肤会把字母底色压成纸色，这里只保证字色生效 */
  css += P.kf + '\n';
  css += `@media (prefers-reduced-motion:reduce){.word-anim .letter{opacity:1;animation:none;}.hero-art svg{animation:none;}}`;
  return css;
}

/* hero({ word, art, letters, bands, drift })
 *   art     构型名（ART 的 key），默认 'horizon'
 *   letters { preset, colors, step }
 *   bands   true 或 { h:14 } —— 顶部多色竖条
 *   drift   true 时整幅极缓漂移（默认 false，够用就别开）
 */
function hero(o) {
  o = o || {};
  const word = o.word || 'x';
  const p = 'k' + word.replace(/[^a-z]/g, '').slice(0, 3);
  const kind = ART[o.art] ? o.art : 'horizon';

  let css = ART_CSS;
  if (o.bands) {
    const h = (o.bands && o.bands.h) || 14;
    css += `\n.hero-bands{position:absolute;top:0;left:0;right:0;height:${h}px;z-index:3;pointer-events:none;border-bottom:2px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 18px,transparent 18px 20px,var(--cb-2) 20px 38px,transparent 38px 40px,var(--cb-3) 40px 58px,transparent 58px 60px);}`;
  }
  if (o.drift) {
    css += `\n.hero-art svg{animation:${p}Drift 11s ease-in-out infinite;}\n@keyframes ${p}Drift{0%,100%{transform:translateX(0);}50%{transform:translateX(-6px);}}`;
  }
  css += '\n' + letterCss(p, o.letters || {});

  const html = `${o.bands ? '    <div class="hero-bands" aria-hidden="true"></div>\n' : ''}    <div class="hero-art hero-art--${kind}" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">${ART[kind]}
      </svg>
    </div>`;

  /* 构型自身横贯全宽，不需要 build.js 再镜像复制 */
  return { css, html, mirror: false };
}

module.exports = { hero, ART, PRESETS, letterCss };
