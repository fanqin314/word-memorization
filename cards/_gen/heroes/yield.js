'use strict';
/* 眉头：yield —— 麦穗在重压下弯腰低头（屈服/让路），同时饱满的麦粒纷纷落下（产出）。 */
module.exports = {
  css: `
.yi-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-yield{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-yield::before{display:none!important;}
.hero-yield svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.84;}
.hero-yield .yi-stem{fill:none;stroke:var(--cb-2);stroke-width:2;stroke-linecap:round;transform-box:fill-box;transform-origin:center bottom;animation:yiBow 4.5s ease-in-out infinite;}
.hero-yield .yi-stem.s2{animation-delay:.8s;}
.hero-yield .yi-stem.s3{animation-delay:1.6s;}
.hero-yield .yi-grain{fill:var(--cb-accent);fill-opacity:.46;stroke:var(--cb-accent);stroke-width:1.2;}
.hero-yield .yi-fall{fill:var(--cb-accent);fill-opacity:.6;transform-box:fill-box;transform-origin:center;animation:yiFall 4s ease-in infinite;}
.hero-yield .yi-fall.f2{animation-delay:1.3s;}
.hero-yield .yi-fall.f3{animation-delay:2.6s;}
.hero-yield .yi-ground{fill:none;stroke:currentColor;stroke-width:1.2;stroke-dasharray:3 7;opacity:.26;}
@keyframes yiBow{0%,100%{transform:rotate(-4deg);}50%{transform:rotate(12deg);}}
@keyframes yiFall{0%{transform:translateY(0);opacity:.85;}80%,100%{transform:translateY(26px);opacity:.25;}}
@media (max-width:640px){.hero-yield svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-yield *{animation:none!important;}}
`,
  html: `    <div class="yi-band" aria-hidden="true"></div>
    <div class="hero-yield" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="yi-ground" d="M40 182H300"/>
        <g class="yi-stem">
          <path d="M96 182Q100 130 116 92"/>
          <ellipse class="yi-grain" cx="116" cy="84" rx="7" ry="12" transform="rotate(18 116 84)"/>
          <ellipse class="yi-grain" cx="106" cy="98" rx="6" ry="10" transform="rotate(38 106 98)"/>
          <ellipse class="yi-grain" cx="124" cy="102" rx="6" ry="10" transform="rotate(-8 124 102)"/>
        </g>
        <g class="yi-stem s2">
          <path d="M176 182Q180 138 196 108"/>
          <ellipse class="yi-grain" cx="196" cy="100" rx="6" ry="11" transform="rotate(18 196 100)"/>
          <ellipse class="yi-grain" cx="187" cy="114" rx="5" ry="9" transform="rotate(38 187 114)"/>
        </g>
        <g class="yi-stem s3">
          <path d="M252 182Q256 142 270 116"/>
          <ellipse class="yi-grain" cx="270" cy="108" rx="6" ry="10" transform="rotate(18 270 108)"/>
        </g>
        <circle class="yi-fall" cx="130" cy="120" r="3.5"/>
        <circle class="yi-fall f2" cx="208" cy="126" r="3"/>
        <circle class="yi-fall f3" cx="280" cy="124" r="3"/>
      </svg>
    </div>`
};
