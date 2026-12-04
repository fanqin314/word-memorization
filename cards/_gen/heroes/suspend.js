'use strict';
/* 眉头：suspend —— 吊桥悬在半空轻轻晃，中间亮起暂停符，脚下没有落点。 */
module.exports = {
  css: `
.hero::before{display:none!important;}
.sp-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-suspend{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-suspend svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.9;}
.hero-suspend .sp-beam{fill:none;stroke:var(--cb-2);stroke-width:2.4;stroke-linecap:round;opacity:.72;}
.hero-suspend .sp-swing{transform-box:view-box;transform-origin:170px 40px;animation:spSwing 6s ease-in-out infinite;}
.hero-suspend .sp-rope{fill:none;stroke:var(--cb-2);stroke-width:1.6;opacity:.55;}
.hero-suspend .sp-deck{fill:var(--cb-2);fill-opacity:.16;stroke:var(--cb-2);stroke-width:2;opacity:.85;}
.hero-suspend .sp-pause{fill:var(--cb-accent);opacity:.85;animation:spPulse 3s ease-in-out infinite;}
.hero-suspend .sp-void{fill:none;stroke:currentColor;stroke-width:1;stroke-dasharray:4 8;opacity:.22;}
@keyframes spSwing{0%,100%{transform:rotate(-2.6deg);}50%{transform:rotate(2.6deg);}}
@keyframes spPulse{0%,100%{opacity:.35;}50%{opacity:.95;}}
@media (max-width:640px){.hero-suspend svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-suspend *{animation:none!important;} .hero-suspend .sp-pause{opacity:.8;}}
`,
  html: `    <div class="sp-band" aria-hidden="true"></div>
    <div class="hero-suspend" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="sp-void" d="M60 180H320"/>
        <path class="sp-beam" d="M70 40H270M70 32V48M270 32V48"/>
        <g class="sp-swing">
          <path class="sp-rope" d="M110 40V142M230 40V142"/>
          <rect class="sp-deck" x="86" y="142" width="168" height="16" rx="3"/>
          <rect class="sp-pause" x="162" y="92" width="8" height="34" rx="2"/>
          <rect class="sp-pause" x="180" y="92" width="8" height="34" rx="2"/>
        </g>
      </svg>
    </div>`
};
