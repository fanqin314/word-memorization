'use strict';
/* 眉头装饰场景：construct —— 三级台阶由下往上被"画"出来，最后一块砖落下定格。 */
module.exports = {
  css: `
.hero-construct{position:absolute;left:4%;bottom:6px;width:clamp(190px,28vw,300px);z-index:0;pointer-events:none;color:var(--hero-ink,var(--ink));}
.hero-construct svg{display:block;width:100%;height:auto;}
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
@media (max-width:640px){.hero-construct{left:3%;bottom:12px;width:clamp(150px,44vw,220px);}}
@media (prefers-reduced-motion:reduce){
  .hero-construct .hc-stair{animation:none;stroke-dashoffset:0;}
  .hero-construct .hc-brick{animation:none;opacity:1;}
}
`,
  html: `    <div class="hero-construct" aria-hidden="true">
      <svg viewBox="0 0 320 92" role="presentation">
        <path class="hc-ground" d="M8 80H312"/>
        <path class="hc-stair" d="M20 80H100V56H180V32H260"/>
        <path class="hc-plumb" d="M222 2V12"/>
        <path class="hc-tick" d="M20 74v12M100 74v12M180 74v12M260 74v12"/>
        <path class="hc-tick" d="M194 44h-9M114 68h-9"/>
        <rect class="hc-brick" x="204" y="14" width="36" height="18" rx="2"/>
      </svg>
    </div>`
};
