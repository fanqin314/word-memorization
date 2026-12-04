'use strict';
/* 眉头：evaluate —— 天平两端反复称量，指针在刻度弧上摆动，最后定出一个评估值。 */
module.exports = {
  css: `
.ev-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-evaluate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-evaluate svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.68;}
.hero-evaluate .ev-post{fill:none;stroke:var(--cb-2);stroke-width:2.2;stroke-linecap:round;opacity:.42;}
.hero-evaluate .ev-base{fill:var(--cb-2);fill-opacity:.16;stroke:var(--cb-2);stroke-opacity:.35;stroke-width:1.6;}
.hero-evaluate .ev-beam{transform-box:view-box;transform-origin:170px 80px;animation:evTilt 5.2s ease-in-out infinite;}
.hero-evaluate .ev-beam *{fill:none;stroke:var(--cb-2);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;opacity:.52;}
.hero-evaluate .ev-pan{fill:var(--cb-2);fill-opacity:.12;}
.hero-evaluate .ev-load{fill:var(--cb-accent);fill-opacity:.4;stroke:none;opacity:.75;}
.hero-evaluate .ev-needle{transform-box:view-box;transform-origin:170px 80px;animation:evNeedle 5.2s ease-in-out infinite;}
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
        <path class="ev-scale" d="M100 166Q170 128 240 166"/>
        <path class="ev-tick" d="M110 152l-5 9M136 138l-3 9M170 134v9M204 138l3 9M230 152l5 9"/>
        <path class="ev-post" d="M170 84V174"/>
        <rect class="ev-base" x="132" y="174" width="76" height="7" rx="3.5"/>
        <path class="ev-scale" d="M470 168H850" style="stroke:var(--cb-accent);opacity:.5;stroke-width:1.6"/>
        <path class="ev-scale" d="M500 168v-9M560 168v-13M620 168v-9M680 168v-13M740 168v-9M800 168v-13" style="stroke:var(--cb-accent);opacity:.45"/>
        <path class="ev-scale" d="M640 160V150M40 190H860" style="stroke:var(--cb-accent);opacity:.55"/>
        <rect class="ev-load" x="640" y="176" width="26" height="14" rx="2" style="fill:var(--cb-3);fill-opacity:.4;opacity:.75"/>
        <rect class="ev-load" x="690" y="180" width="16" height="10" rx="2" style="fill:var(--cb-3);fill-opacity:.35;opacity:.6"/>
        <rect class="ev-load" x="760" y="178" width="20" height="12" rx="2" style="fill:var(--cb-3);fill-opacity:.3;opacity:.5"/>
        <g class="ev-beam">
          <path d="M56 80H284"/>
          <circle cx="170" cy="80" r="5.5" class="ev-pan"/>
          <path d="M90 80L66 118M90 80L114 118"/>
          <path d="M250 80L226 118M250 80L274 118"/>
          <path d="M54 118Q90 138 126 118"/>
          <path d="M214 118Q250 138 286 118"/>
          <rect class="ev-load" x="74" y="100" width="26" height="15" rx="2"/>
          <rect class="ev-load" x="236" y="102" width="13" height="13" rx="2"/>
          <rect class="ev-load" x="252" y="102" width="13" height="13" rx="2"/>
        </g>
        <g class="ev-needle">
          <line x1="170" y1="88" x2="170" y2="160"/>
          <path d="M164 160l6 10 6-10z"/>
        </g>
      </svg>
    </div>`,
  mirror: false
};
