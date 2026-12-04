'use strict';
/* 眉头装饰：compete —— 左右两股力量朝同一个目标汇聚，中心碰撞出火花。
   刻意不用道路/速度线/地平线（那是 ahead 的视觉），改用对向汇聚 + 碰撞，更贴 com-+pet 的词根。 */
module.exports = {
  css: `
.cp-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-compete{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-compete svg{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);width:min(940px,112%);height:auto;opacity:.62;}
.hero-compete .cp-rail{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.14;stroke-linecap:round;}
.hero-compete .cp-stream{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-dasharray:9 13;opacity:.3;animation:cpFlow 5s linear infinite;}
.hero-compete .cp-stream.b{animation-direction:reverse;}
.hero-compete .cp-end{fill:currentColor;fill-opacity:.16;stroke:currentColor;stroke-opacity:.25;stroke-width:1.5;}
.hero-compete .cp-chip{fill:currentColor;fill-opacity:.24;transform-box:fill-box;transform-origin:center;}
.hero-compete .cp-chip.l{animation:cpChargeL 3.4s ease-in-out infinite;}
.hero-compete .cp-chip.r{animation:cpChargeR 3.4s ease-in-out infinite;}
.hero-compete .cp-arrow{fill:currentColor;fill-opacity:.22;}
.hero-compete .cp-goal{fill:none;stroke:var(--cb-accent);stroke-width:2.2;transform-box:fill-box;transform-origin:center;animation:cpGoal 3.4s ease-in-out infinite;}
.hero-compete .cp-core{fill:var(--cb-accent);fill-opacity:.45;transform-box:fill-box;transform-origin:center;animation:cpGoal 3.4s ease-in-out infinite;}
.hero-compete .cp-spark{stroke:#FFE7B0;stroke-width:2;stroke-linecap:round;opacity:0;animation:cpSpark 3.4s ease-out infinite;}
@keyframes cpFlow{to{stroke-dashoffset:-88;}}
@keyframes cpChargeL{0%{transform:translateX(-260px);opacity:0;}18%{opacity:.65;}85%,100%{transform:translateX(0);opacity:.42;}}
@keyframes cpChargeR{0%{transform:translateX(260px);opacity:0;}18%{opacity:.65;}85%,100%{transform:translateX(0);opacity:.42;}}
@keyframes cpGoal{0%,100%{opacity:.35;transform:scale(.82);}50%{opacity:.8;transform:scale(1.1);}}
@keyframes cpSpark{0%,60%{opacity:0;}70%{opacity:.85;}100%{opacity:0;}}
.hero .pos-anim{background:var(--cb-accent-soft);color:var(--ink);}
@media (max-width:640px){.hero-compete svg{width:165%;bottom:8px;}}
@media (prefers-reduced-motion:reduce){.hero-compete *{animation:none!important;}}
`,
  html: `    <div class="cp-band" aria-hidden="true"></div>
    <div class="hero-compete" aria-hidden="true">
      <svg viewBox="0 0 900 210" preserveAspectRatio="none" role="presentation">
       <g transform="translate(0 46)">
        <path class="cp-rail" d="M36 150Q250 150 410 106"/>
        <path class="cp-rail" d="M864 150Q650 150 490 106"/>
        <path class="cp-stream" d="M36 150Q250 150 410 106"/>
        <path class="cp-stream b" d="M864 150Q650 150 490 106"/>
        <circle class="cp-end" cx="36" cy="150" r="9"/>
        <circle class="cp-end" cx="864" cy="150" r="9"/>
        <path class="cp-chip l" d="M390 138l16-9 16 9-16 9z"/>
        <path class="cp-chip l" style="animation-delay:-1.1s" d="M368 151l14-8 14 8-14 8z"/>
        <path class="cp-chip r" d="M478 138l16-9 16 9-16 9z"/>
        <path class="cp-chip r" style="animation-delay:-1.1s" d="M502 151l14-8 14 8-14 8z"/>
        <path class="cp-arrow" d="M410 106l-18-11v22z"/>
        <path class="cp-arrow" d="M490 106l18-11v22z"/>
        <path class="cp-goal" d="M450 78l28 28-28 28-28-28z"/>
        <circle class="cp-core" cx="450" cy="106" r="7"/>
        <g class="cp-spark">
          <path d="M450 64V48M450 148v16M400 106h-16M500 106h16M416 72l-12-12M484 72l12-12M416 140l-12 12M484 140l12 12"/>
        </g>
       </g>
      </svg>
    </div>`,
  mirror: false
};
