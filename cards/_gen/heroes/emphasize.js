'use strict';
/* 眉头：emphasize —— 一行字里某个词被红笔圈出、重重画线，其余字淡下去。
   字母动画：字母被逐一点亮放大、像被红笔划过——「强调」的质感。 */
module.exports = {
  css: `
.em-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-emphasize{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-emphasize svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.82;}
.hero-emphasize .em-line{fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;opacity:.16;}
.hero-emphasize .em-line.hot{stroke:var(--cb-accent);stroke-width:4;opacity:.6;}
.hero-emphasize .em-mark{fill:none;stroke:var(--cb-accent);stroke-width:2;opacity:.75;stroke-dasharray:120;stroke-dashoffset:120;animation:emCircle 4.2s ease-in-out infinite;}
.hero-emphasize .em-ink{fill:var(--cb-accent);opacity:.5;}
@keyframes emCircle{0%,8%{stroke-dashoffset:120;}30%,80%{stroke-dashoffset:0;}100%{stroke-dashoffset:120;}}
/* —— 专属字母动画：逐字被点亮放大，像红笔划过 —— */
.word-anim .letter{opacity:0;animation:emMark 1.1s cubic-bezier(.3,1.5,.5,1) forwards;}
.word-anim .l1{animation-delay:.10s;color:var(--ink);}
.word-anim .l2{animation-delay:.22s;color:var(--cb-accent);}
.word-anim .l3{animation-delay:.34s;color:var(--ink);}
.word-anim .l4{animation-delay:.46s;color:var(--cb-accent);}
.word-anim .l5{animation-delay:.58s;color:var(--ink);}
.word-anim .l6{animation-delay:.70s;color:var(--cb-accent);}
.word-anim .l7{animation-delay:.82s;color:var(--ink);}
.word-anim .l8{animation-delay:.94s;color:var(--cb-accent);}
.word-anim .l9{animation-delay:1.06s;color:var(--ink);}
@keyframes emMark{0%{opacity:0;transform:scale(.6) translateY(10px);}55%{opacity:1;transform:scale(1.18) translateY(-4px);}100%{opacity:1;transform:scale(1) translateY(0);}}
@media (max-width:640px){.hero-emphasize svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-emphasize *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="em-band" aria-hidden="true"></div>
    <div class="hero-emphasize" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="em-line" d="M56 78H856"/>
        <path class="em-line" d="M56 106H856"/>
        <path class="em-line hot" d="M126 134H236M560 134H856"/>
        <path class="em-line" d="M56 162H856"/>
        <ellipse class="em-mark" cx="150" cy="112" rx="54" ry="26" transform="rotate(-4 150 112)"/>
        <circle class="em-ink" cx="228" cy="68" r="3"/>
        <circle class="em-ink" cx="72" cy="150" r="2.5"/>
      </svg>
    </div>`,
  mirror: false
};
