'use strict';
/* 眉头：prevent —— 一面盾牌拦在前面，飞来的危险点撞上就被弹开。 */
module.exports = {
  css: `
.pv-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-prevent{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-prevent svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.92;}
.hero-prevent .pv-shield{fill:var(--cb-2);fill-opacity:.12;stroke:var(--cb-2);stroke-width:2.2;stroke-linejoin:round;opacity:.8;}
.hero-prevent .pv-rib{fill:none;stroke:var(--cb-2);stroke-width:1.2;opacity:.42;}
.hero-prevent .pv-flash{fill:none;stroke:var(--cb-accent);stroke-width:2.6;stroke-linejoin:round;animation:pvFlash 1s ease-out infinite;}
.hero-prevent .pv-shot{animation:pvHit 3s ease-in-out infinite;}
.hero-prevent .pv-shot circle{fill:var(--cb-accent);fill-opacity:.35;stroke:var(--cb-accent);stroke-width:1.5;}
.hero-prevent .pv-shot path{fill:none;stroke:var(--cb-accent);stroke-width:1.8;stroke-linecap:round;opacity:.8;}
.hero-prevent .pv-base{fill:none;stroke:currentColor;stroke-width:1;stroke-dasharray:3 7;opacity:.2;}
@keyframes pvHit{0%{transform:translateX(0);opacity:0;}12%{opacity:1;}40%{transform:translateX(76px);opacity:1;}56%{transform:translateX(48px);opacity:.75;}85%,100%{transform:translateX(0);opacity:0;}}
@keyframes pvFlash{0%,22%{opacity:0;}36%{opacity:.95;}60%,100%{opacity:0;}}
@media (max-width:640px){.hero-prevent svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-prevent *{animation:none!important;}}
`,
  html: `    <div class="pv-band" aria-hidden="true"></div>
    <div class="hero-prevent" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="pv-base" d="M40 182H860"/>
        <path class="pv-rib" d="M300 76Q380 52 470 40M300 112H480M300 148Q380 172 470 184" style="opacity:.26;stroke-dasharray:5 9"/>
        <g class="pv-shot" style="animation-delay:0s">
          <circle cx="186" cy="78" r="7"/><path d="M182 74l8 8M190 74l-8 8"/>
        </g>
        <g class="pv-shot" style="animation-delay:1s">
          <circle cx="186" cy="112" r="7"/><path d="M182 108l8 8M190 108l-8 8"/>
        </g>
        <g class="pv-shot" style="animation-delay:2s">
          <circle cx="186" cy="146" r="7"/><path d="M182 142l8 8M190 142l-8 8"/>
        </g>
        <path class="pv-shield" d="M300 50Q346 66 346 108Q346 156 300 178Q254 156 254 108Q254 66 300 50Z"/>
        <path class="pv-rib" d="M300 66V160M272 96H328"/>
        <path class="pv-flash" d="M300 50Q346 66 346 108Q346 156 300 178Q254 156 254 108Q254 66 300 50Z"/>
      </svg>
    </div>`,
  mirror: false
};
