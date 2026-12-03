'use strict';
/* 眉头装饰场景：suspend —— 横梁 + 垂线 + 方块，方块绕悬点极慢摆动。 */
module.exports = {
  css: `
.hero-suspend{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-suspend svg{position:absolute;right:6%;top:14px;width:clamp(66px,8vw,120px);height:auto;display:block;}
.hero-suspend .hs-beam{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;opacity:.16;}
.hero-suspend .hs-pivot{fill:currentColor;opacity:.2;}
.hero-suspend .hs-rope{fill:none;stroke:currentColor;stroke-width:1.3;opacity:.14;}
.hero-suspend .hs-block{fill:currentColor;fill-opacity:.08;stroke:currentColor;stroke-width:1.4;stroke-opacity:.18;}
.hero-suspend .hs-hatch{fill:none;stroke:currentColor;stroke-width:1;opacity:.12;}
.hero-suspend .hs-swing{transform-origin:70px 26px;animation:hsSwing 8s ease-in-out infinite;}
@keyframes hsSwing{
  0%,100%{transform:rotate(-3deg);}
  50%{transform:rotate(3deg);}
}
@media (max-width:640px){.hero-suspend svg{right:4%;top:10px;}}
@media (prefers-reduced-motion:reduce){.hero-suspend *{animation:none!important;}}
`,
  html: `    <div class="hero-suspend" aria-hidden="true">
      <svg viewBox="0 0 140 240" role="presentation">
        <path class="hs-beam" d="M14 26H126"/>
        <path class="hs-beam" d="M14 18v14M126 18v14"/>
        <circle class="hs-pivot" cx="70" cy="26" r="2.6"/>
        <g class="hs-swing">
          <path class="hs-rope" d="M70 26V150"/>
          <rect class="hs-block" x="48" y="150" width="44" height="34" rx="3"/>
          <path class="hs-hatch" d="M58 160h24"/>
        </g>
      </svg>
    </div>`
};
