'use strict';
/* 眉头装饰场景：expose —— 一个框代表"本来藏着"，光斑在框内缓慢移动，经过处被点亮。 */
module.exports = {
  css: `
.hero-expose{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-expose svg{position:absolute;right:3%;bottom:7%;width:clamp(148px,21vw,250px);height:auto;display:block;}
.hero-expose .he-frame{fill:none;stroke:currentColor;stroke-width:1.4;opacity:.16;}
.hero-expose .he-inner{fill:none;stroke:currentColor;stroke-width:1;stroke-dasharray:3 6;opacity:.11;}
.hero-expose .he-block{fill:currentColor;fill-opacity:.09;}
.hero-expose .he-glow{fill:currentColor;opacity:.1;}
.hero-expose .he-core{fill:currentColor;opacity:.16;}
.hero-expose .he-tick{fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;opacity:.13;}
.hero-expose .he-spot{animation:heSpot 6s ease-in-out infinite;}
@keyframes heSpot{
  0%,100%{transform:translateX(-42px);}
  50%{transform:translateX(42px);}
}
@media (max-width:640px){.hero-expose svg{right:2%;bottom:4%;}}
@media (prefers-reduced-motion:reduce){.hero-expose *{animation:none!important;}}
`,
  html: `    <div class="hero-expose" aria-hidden="true">
      <svg viewBox="0 0 260 180" role="presentation">
        <defs>
          <clipPath id="heClip"><rect x="54" y="44" width="152" height="92" rx="2"/></clipPath>
        </defs>
        <rect class="he-frame" x="30" y="24" width="200" height="132" rx="4"/>
        <rect class="he-inner" x="36" y="30" width="188" height="120" rx="3"/>
        <rect class="he-block" x="54" y="44" width="152" height="92" rx="2"/>
        <g clip-path="url(#heClip)">
          <g class="he-spot">
            <circle class="he-glow" cx="130" cy="90" r="40"/>
            <circle class="he-core" cx="130" cy="90" r="15"/>
          </g>
        </g>
        <path class="he-tick" d="M22 24h-7M22 156h-7M238 24h7M238 156h7"/>
      </svg>
    </div>`
};
