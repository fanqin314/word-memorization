'use strict';
/* 眉头：postpone —— 底部一排日历格，其中一格被圈起，箭头越过一格落到后面那格；
   右上一把伞，顶部斜雨。字母动画：字母先探出身，再被「往后推一格」才停住。 */
module.exports = {
  css: `
.pp-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-postpone{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-postpone svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.9;}
.hero-postpone .pp-rain{fill:none;stroke:var(--cb-3);stroke-width:1.5;stroke-linecap:round;opacity:.44;animation:ppRain 3.4s linear infinite;}
.hero-postpone .pp-page rect{fill:var(--cb-2-soft);fill-opacity:.42;stroke:currentColor;stroke-width:1.7;opacity:.45;}
.hero-postpone .pp-cell{fill:var(--cb-2-soft);fill-opacity:.35;stroke:currentColor;stroke-width:1.3;opacity:.32;}
.hero-postpone .pp-mark{fill:none;stroke:var(--cb-accent);stroke-width:2.4;opacity:.75;}
.hero-postpone .pp-day{fill:none;stroke:currentColor;stroke-width:1.6;opacity:.24;}
.hero-postpone .pp-arc{fill:none;stroke:var(--cb-accent);stroke-width:1.8;stroke-dasharray:5 6;opacity:.7;animation:ppArc 5s linear infinite;}
.hero-postpone .pp-head{fill:var(--cb-accent);fill-opacity:.8;}
.hero-postpone .pp-umbrella{fill:var(--cb-accent-soft);fill-opacity:.45;stroke:var(--cb-accent);stroke-width:2;}
.hero-postpone .pp-handle{fill:none;stroke:var(--cb-accent);stroke-width:2;stroke-linecap:round;}
@keyframes ppRain{0%{transform:translate(0,0);}100%{transform:translate(-8px,26px);}}
@keyframes ppArc{to{stroke-dashoffset:-44;}}
/* —— 专属字母动画：探出 → 被推后一格 → 停住 —— */
.word-anim .letter{opacity:0;animation:ppDefer 1s cubic-bezier(.25,.9,.3,1) forwards;}
.word-anim .l1{animation-delay:.04s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.13s;color:var(--ink);}
.word-anim .l3{animation-delay:.22s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.31s;color:var(--ink);}
.word-anim .l5{animation-delay:.40s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.49s;color:var(--ink);}
.word-anim .l7{animation-delay:.58s;color:var(--cb-accent);}
.word-anim .l8{animation-delay:.67s;color:var(--ink);}
@keyframes ppDefer{0%{opacity:0;transform:translateX(-20px) rotate(-6deg);}55%{opacity:1;transform:translateX(7px) rotate(1.6deg);}78%{transform:translateX(2px) rotate(-.6deg);}100%{opacity:1;transform:translateX(0) rotate(0);}}
@media (max-width:640px){.hero-postpone svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-postpone *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="pp-band" aria-hidden="true"></div>
    <div class="hero-postpone" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <g class="pp-rain">
          <path d="M26 12l-6 18M70 32l-6 18M114 8l-6 18M158 30l-6 18M202 14l-6 18M246 34l-6 18M612 12l-6 18M656 32l-6 18M868 10l-6 18"/>
          <path d="M54 44l-6 18M104 56l-6 18M186 48l-6 18M640 56l-6 18M700 40l-6 18M862 44l-6 18" style="animation-delay:-1.2s"/>
        </g>
        <g class="pp-page">
          <rect x="46" y="70" width="150" height="116" rx="5"/>
          <rect x="46" y="70" width="150" height="20" rx="5" fill="currentColor" fill-opacity=".12"/>
          <path d="M74 60v18M121 60v18M168 60v18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".35"/>
        </g>
        <g class="pp-day"><path d="M66 108h44M66 126h30M66 144h38M66 162h24M126 108h50M126 128h34"/></g>
        <path class="pp-mark" d="M60 172L182 86"/>
        <path class="pp-arc" d="M204 118q42 22 66 46"/>
        <path class="pp-head" d="M270 164l2-15-14 5z"/>
        <g class="pp-umbrella"><path d="M744 92q56-66 112 0z"/><path d="M744 92q28-24 56 0q28-24 56 0"/></g>
        <path class="pp-handle" d="M800 92v50q0 9-9 9"/>
        <path class="pp-arc" d="M0 194H900" style="opacity:.14"/>
      </svg>
    </div>`,
  mirror: false
};
