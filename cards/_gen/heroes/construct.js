'use strict';
/* 眉头：construct —— 拱券从两侧被"画"出来，砖块逐块升起，最后楔石落下合拢。 */
module.exports = {
  css: `
.cs-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-construct{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-construct svg{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);width:min(900px,110%);height:auto;opacity:.7;}
.hero-construct .hc-ground{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;opacity:.16;}
.hero-construct .hc-arch{fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-dasharray:360;stroke-dashoffset:360;animation:hcDraw 2.2s cubic-bezier(.4,0,.2,1) forwards;}
.hero-construct .hc-arch.r{animation-delay:.25s;}
.hero-construct .hc-block{fill:currentColor;fill-opacity:.12;stroke:currentColor;stroke-opacity:.22;stroke-width:1.4;opacity:0;animation:hcRise .5s ease-out forwards;}
.hero-construct .hc-key{fill:var(--cb-accent);fill-opacity:.3;stroke:var(--cb-accent);stroke-opacity:.55;stroke-width:1.6;opacity:0;animation:hcDrop .5s cubic-bezier(.34,1.56,.64,1) 2.1s forwards;}
@keyframes hcDraw{to{stroke-dashoffset:0;}}
@keyframes hcRise{to{opacity:1;}}
@keyframes hcDrop{0%{opacity:0;transform:translateY(-34px);}100%{opacity:1;transform:translateY(0);}}
@media (max-width:640px){.hero-construct svg{width:170%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){
  .hero-construct .hc-arch{animation:none;stroke-dashoffset:0;}
  .hero-construct .hc-block,.hero-construct .hc-key{animation:none;opacity:1;}
}
`,
  html: `    <div class="cs-band" aria-hidden="true"></div>
    <div class="hero-construct" aria-hidden="true">
      <svg viewBox="0 0 900 190" preserveAspectRatio="none" role="presentation">
        <path class="hc-ground" d="M40 168H860"/>
        <path class="hc-arch" d="M110 168Q280 42 450 96"/>
        <path class="hc-arch r" d="M790 168Q620 42 450 96"/>
        <rect class="hc-block" style="animation-delay:.5s" x="150" y="130" width="44" height="30" rx="2"/>
        <rect class="hc-block" style="animation-delay:.8s" x="230" y="96" width="44" height="30" rx="2"/>
        <rect class="hc-block" style="animation-delay:1.1s" x="320" y="70" width="44" height="30" rx="2"/>
        <rect class="hc-block" style="animation-delay:.65s" x="600" y="130" width="44" height="30" rx="2"/>
        <rect class="hc-block" style="animation-delay:.95s" x="520" y="96" width="44" height="30" rx="2"/>
        <rect class="hc-block" style="animation-delay:1.25s" x="430" y="70" width="44" height="30" rx="2"/>
        <path class="hc-key" d="M434 78h32l-6 34h-20z"/>
      </svg>
    </div>`
};
