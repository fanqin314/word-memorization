'use strict';
/* 眉头：sustain —— 石桥拱券扛住桥面重物，微微下沉又稳稳撑住，桥下水流不断。 */
module.exports = {
  css: `
.su-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-sustain{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-sustain svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.82;}
.hero-sustain .su-arch{fill:none;stroke:var(--cb-2);stroke-width:2.2;stroke-linecap:round;opacity:.6;}
.hero-sustain .su-deck{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;opacity:.42;}
.hero-sustain .su-pier{fill:var(--cb-2);fill-opacity:.18;stroke:var(--cb-2);stroke-width:1.4;opacity:.5;}
.hero-sustain .su-load{fill:var(--cb-accent);fill-opacity:.34;stroke:var(--cb-accent);stroke-width:1.6;transform-box:fill-box;transform-origin:center bottom;animation:suBear 4.5s ease-in-out infinite;}
.hero-sustain .su-arrow{fill:none;stroke:var(--cb-accent);stroke-width:1.6;stroke-linecap:round;opacity:.62;}
.hero-sustain .su-water{fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-dasharray:12 16;opacity:.2;animation:suFlow 5s linear infinite;}
.hero-sustain .su-water.w2{animation-duration:6.6s;opacity:.14;}
@keyframes suBear{0%,100%{transform:translateY(0) scaleY(1);opacity:.85;}50%{transform:translateY(5px) scaleY(.92);opacity:1;}}
@keyframes suFlow{to{stroke-dashoffset:-84;}}
@media (max-width:640px){.hero-sustain svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-sustain *{animation:none!important;}}
`,
  html: `    <div class="su-band" aria-hidden="true"></div>
    <div class="hero-sustain" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="su-water" d="M40 184q28-8 56 0t56 0t56 0t56 0t56 0"/>
        <path class="su-water w2" d="M40 194q28 8 56 0t56 0t56 0t56 0t56 0"/>
        <rect class="su-pier" x="72" y="150" width="16" height="30" rx="3"/>
        <rect class="su-pier" x="268" y="150" width="16" height="30" rx="3"/>
        <path class="su-arch" d="M80 150Q178 62 276 150"/>
        <path class="su-arch" d="M80 150Q178 88 276 150" opacity=".35"/>
        <path class="su-deck" d="M60 132H296"/>
        <rect class="su-load" x="158" y="96" width="40" height="36" rx="4"/>
        <path class="su-arrow" d="M178 80v12m-6-6 6 6 6-6"/>
      </svg>
    </div>`
};
