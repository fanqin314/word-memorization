'use strict';
/* 眉头：expand —— 中心一点向外层层铺开，涟漪扩散，四向箭头把边界推得更远。 */
module.exports = {
  css: `
.xp-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-expand{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-expand svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.9;}
.hero-expand .xp-ring{fill:none;stroke:var(--cb-2);stroke-width:1.6;transform-box:fill-box;transform-origin:center;animation:xpRipple 4.5s linear infinite;}
.hero-expand .xp-ring.r2{animation-delay:1.5s;stroke-width:1.3;}
.hero-expand .xp-ring.r3{animation-delay:3s;stroke-width:1;}
.hero-expand .xp-core{fill:var(--cb-accent);fill-opacity:.5;stroke:var(--cb-accent);stroke-opacity:.6;stroke-width:1.6;}
.hero-expand .xp-arrow{animation:xpArrow 4.5s ease-out infinite;}
.hero-expand .xp-arrow line,.hero-expand .xp-arrow path{stroke:var(--cb-2);stroke-width:2.4;stroke-linecap:round;fill:var(--cb-2);opacity:.85;}
.hero-expand .xp-ground{fill:none;stroke:currentColor;stroke-width:1.2;stroke-dasharray:4 8;opacity:.2;}
@keyframes xpRipple{0%{transform:scale(.4);opacity:0;}18%{opacity:.62;}100%{transform:scale(1.95);opacity:0;}}
@keyframes xpArrow{0%{transform:translate(0,0);opacity:0;}18%{opacity:.8;}100%{transform:translate(var(--ax),var(--ay));opacity:0;}}
@media (max-width:640px){.hero-expand svg{width:155%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-expand *{animation:none!important;}}
`,
  html: `    <div class="xp-band" aria-hidden="true"></div>
    <div class="hero-expand" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="xp-ground" d="M34 172H856"/>
        <path class="xp-ground" d="M520 146h300M560 196h250" style="opacity:.14"/>
        <g>
          <ellipse class="xp-ring r1" cx="170" cy="104" rx="62" ry="34"/>
          <ellipse class="xp-ring r2" cx="170" cy="104" rx="62" ry="34"/>
          <ellipse class="xp-ring r3" cx="170" cy="104" rx="62" ry="34"/>
        </g>
        <circle class="xp-core" cx="170" cy="104" r="11"/>
        <g class="xp-arrow" style="--ax:0px;--ay:-34px">
          <line x1="170" y1="82" x2="170" y2="54"/><path d="M170 50l-7 12h14z"/>
        </g>
        <g class="xp-arrow" style="--ax:0px;--ay:34px;animation-delay:.5s">
          <line x1="170" y1="126" x2="170" y2="154"/><path d="M170 158l-7-12h14z"/>
        </g>
        <g class="xp-arrow" style="--ax:-46px;--ay:0px;animation-delay:1s">
          <line x1="148" y1="104" x2="118" y2="104"/><path d="M114 104l12-7v14z"/>
        </g>
        <g class="xp-arrow" style="--ax:46px;--ay:0px;animation-delay:1.5s">
          <line x1="192" y1="104" x2="222" y2="104"/><path d="M226 104l-12-7v14z"/>
        </g>
      </svg>
    </div>`,
  mirror: false
};
