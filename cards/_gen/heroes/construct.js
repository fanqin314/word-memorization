'use strict';
/* 眉头装饰场景：construct —— 三级台阶由下往上被"画"出来，最后一块砖落下定格。 */
module.exports = {
  css: `
.hero-construct{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-construct svg{position:absolute;left:4%;bottom:8px;width:clamp(190px,30vw,320px);height:auto;display:block;}
.hero-construct .hc-ground{fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;opacity:.14;}
.hero-construct .hc-stair{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.2;stroke-dasharray:340;stroke-dashoffset:340;animation:hcDraw 2.4s cubic-bezier(.4,0,.2,1) .1s forwards;}
.hero-construct .hc-plumb{fill:none;stroke:currentColor;stroke-width:1;stroke-dasharray:3 5;opacity:.14;}
.hero-construct .hc-tick{fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;opacity:.14;}
.hero-construct .hc-brick{fill:currentColor;fill-opacity:.16;stroke:currentColor;stroke-opacity:.22;stroke-width:1.2;opacity:0;animation:hcDrop .55s cubic-bezier(.34,1.56,.64,1) 1.85s forwards;}
@keyframes hcDraw{to{stroke-dashoffset:0;}}
@keyframes hcDrop{
  0%{opacity:0;transform:translateY(-38px);}
  60%{opacity:1;}
  100%{opacity:1;transform:translateY(0);}
}
@media (max-width:640px){.hero-construct svg{left:2%;bottom:4px;}}
@media (prefers-reduced-motion:reduce){
  .hero-construct .hc-stair{animation:none;stroke-dashoffset:0;}
  .hero-construct .hc-brick{animation:none;opacity:1;}
}
`,
  html: `    <div class="hero-construct" aria-hidden="true">
      <svg viewBox="0 0 320 170" role="presentation">
        <path class="hc-ground" d="M8 158H312"/>
        <path class="hc-stair" d="M24 158H104V110H184V62H264"/>
        <path class="hc-plumb" d="M225 14V42"/>
        <path class="hc-tick" d="M24 152v12M104 152v12M184 152v12M264 152v12"/>
        <path class="hc-tick" d="M96 118h-8M176 70h-8"/>
        <rect class="hc-brick" x="208" y="44" width="34" height="18" rx="2"/>
      </svg>
    </div>`
};
