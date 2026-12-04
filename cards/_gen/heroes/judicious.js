'use strict';
/* 眉头：judicious —— 面前三条岔路，权衡之后只有一条被点亮并打勾。 */
module.exports = {
  css: `
.jd-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-judicious{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-judicious svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.85;}
.hero-judicious .jd-root{fill:var(--cb-2);fill-opacity:.5;stroke:var(--cb-2);stroke-width:1.6;}
.hero-judicious .jd-way{fill:none;stroke:var(--cb-2);stroke-width:2;stroke-linecap:round;stroke-dasharray:5 7;opacity:.16;animation:jdPick 6.6s ease-in-out infinite;}
.hero-judicious .jd-way.w2{animation-delay:2.2s;}
.hero-judicious .jd-way.w3{animation-delay:4.4s;}
.hero-judicious .jd-end{fill:var(--cb-2);fill-opacity:.35;stroke:var(--cb-2);stroke-width:1.4;}
.hero-judicious .jd-check{fill:none;stroke:var(--cb-accent);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;animation:jdPick 6.6s ease-in-out infinite;animation-delay:2.2s;}
.hero-judicious .jd-hint{fill:none;stroke:currentColor;stroke-width:1;stroke-dasharray:2 7;opacity:.16;}
@keyframes jdPick{0%,4%{opacity:.14;}16%,44%{opacity:1;}54%,100%{opacity:.14;}}
@media (max-width:640px){.hero-judicious svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-judicious *{animation:none!important;} .hero-judicious .jd-way.w2,.hero-judicious .jd-check{opacity:.9;}}
`,
  html: `    <div class="jd-band" aria-hidden="true"></div>
    <div class="hero-judicious" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="jd-hint" d="M100 140H300M100 140V40"/>
        <circle class="jd-root" cx="100" cy="140" r="7"/>
        <g>
          <path class="jd-way w1" d="M100 140Q148 58 258 58"/>
          <path class="jd-way w2" d="M100 140Q180 132 288 124"/>
          <path class="jd-way w3" d="M100 140Q148 196 258 188"/>
          <circle class="jd-end" cx="258" cy="58" r="5"/>
          <circle class="jd-end" cx="288" cy="124" r="6"/>
          <circle class="jd-end" cx="258" cy="188" r="5"/>
          <path class="jd-check" d="M270 112l9 10 18-22"/>
        </g>
      </svg>
    </div>`
};
