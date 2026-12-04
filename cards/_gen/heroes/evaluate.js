'use strict';
/* 眉头：evaluate —— 天平两端反复称量，指针在刻度弧上摆动，最后定出一个评估值。 */
module.exports = {
  css: `
.ev-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-evaluate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-evaluate svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.68;}
.hero-evaluate .ev-post{fill:none;stroke:var(--cb-2);stroke-width:2.2;stroke-linecap:round;opacity:.42;}
.hero-evaluate .ev-base{fill:var(--cb-2);fill-opacity:.16;stroke:var(--cb-2);stroke-opacity:.35;stroke-width:1.6;}
.hero-evaluate .ev-beam{transform-box:view-box;transform-origin:450px 72px;animation:evTilt 5.2s ease-in-out infinite;}
.hero-evaluate .ev-beam *{fill:none;stroke:var(--cb-2);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;opacity:.52;}
.hero-evaluate .ev-pan{fill:var(--cb-2);fill-opacity:.12;}
.hero-evaluate .ev-load{fill:var(--cb-accent);fill-opacity:.4;stroke:none;opacity:.75;}
.hero-evaluate .ev-needle{transform-box:view-box;transform-origin:450px 72px;animation:evNeedle 5.2s ease-in-out infinite;}
.hero-evaluate .ev-needle line{stroke:var(--cb-accent);stroke-width:2;stroke-linecap:round;opacity:.8;}
.hero-evaluate .ev-needle path{fill:var(--cb-accent);opacity:.8;}
.hero-evaluate .ev-scale{fill:none;stroke:currentColor;stroke-width:1.2;stroke-dasharray:3 5;opacity:.22;}
.hero-evaluate .ev-tick{stroke:var(--cb-accent);stroke-width:1.6;stroke-linecap:round;opacity:.5;}
@keyframes evTilt{0%,100%{transform:rotate(-5deg);}50%{transform:rotate(5deg);}}
@keyframes evNeedle{0%,100%{transform:rotate(8deg);}50%{transform:rotate(-8deg);}}
@media (max-width:640px){.hero-evaluate svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-evaluate *{animation:none!important;}}
`,
  html: `    <div class="ev-band" aria-hidden="true"></div>
    <div class="hero-evaluate" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ev-scale" d="M384 162Q450 126 516 162"/>
        <path class="ev-tick" d="M392 150l-5 8M420 137l-3 9M450 133v9M480 137l3 9M508 150l5 8"/>
        <path class="ev-post" d="M450 76V172"/>
        <rect class="ev-base" x="404" y="172" width="92" height="7" rx="3.5"/>
        <g class="ev-beam">
          <path d="M300 72H600"/>
          <circle cx="450" cy="72" r="6" class="ev-pan"/>
          <path d="M322 72L298 112M322 72L346 112"/>
          <path d="M578 72L554 112M578 72L602 112"/>
          <path d="M286 112Q322 132 358 112"/>
          <path d="M542 112Q578 132 614 112"/>
          <rect class="ev-load" x="306" y="94" width="30" height="16" rx="2"/>
          <rect class="ev-load" x="562" y="97" width="14" height="13" rx="2"/>
          <rect class="ev-load" x="580" y="97" width="14" height="13" rx="2"/>
        </g>
        <g class="ev-needle">
          <line x1="450" y1="80" x2="450" y2="154"/>
          <path d="M444 154l6 10 6-10z"/>
        </g>
      </svg>
    </div>`
};
