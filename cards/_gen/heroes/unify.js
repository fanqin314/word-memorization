'use strict';
/* 眉头：unify —— 散落的齿轮各自转动，逐个咬合，最终连成一台同步的机器。 */
module.exports = {
  css: `
.un-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-unify{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-unify::before{display:none!important;}
.hero-unify svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.82;}
.hero-unify .un-gear{fill:var(--cb-2);fill-opacity:.24;stroke:var(--cb-2);stroke-width:1.7;transform-box:fill-box;transform-origin:center;animation:unTurn 9s linear infinite;}
.hero-unify .un-gear.g2{animation-direction:reverse;animation-duration:6s;}
.hero-unify .un-gear.g3{animation-duration:7.5s;}
.hero-unify .un-hub{fill:var(--cb-accent);fill-opacity:.4;stroke:var(--cb-accent);stroke-width:1.5;}
.hero-unify .un-link{fill:none;stroke:currentColor;stroke-width:1.2;stroke-dasharray:3 6;opacity:.3;animation:suTrail 4s linear infinite;}
@keyframes unTurn{to{transform:rotate(360deg);}}
@media (max-width:640px){.hero-unify svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-unify *{animation:none!important;}}
`,
  html: `    <div class="un-band" aria-hidden="true"></div>
    <div class="hero-unify" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="un-link" d="M108 104L178 104M246 104L178 104M178 104L178 60M178 104L178 148"/>
        <g class="un-gear">
          <circle cx="108" cy="104" r="26"/>
          <circle class="un-hub" cx="108" cy="104" r="9"/>
          <path d="M108 74v10M108 124v10M78 104h10M128 104h10M87 83l7 7M122 118l7 7M129 79l-7 7M94 118l-7 7"/>
        </g>
        <g class="un-gear g2">
          <circle cx="178" cy="104" r="34"/>
          <circle class="un-hub" cx="178" cy="104" r="11"/>
          <path d="M178 64v10M178 134v10M138 104h10M208 104h10M150 76l7 7M199 125l7 7M206 76l-7 7M157 125l-7 7"/>
        </g>
        <g class="un-gear g3">
          <circle cx="246" cy="104" r="22"/>
          <circle class="un-hub" cx="246" cy="104" r="8"/>
          <path d="M246 78v8M246 122v8M220 104h8M264 104h8M228 86l6 6M258 116l6 6M264 86l-6 6M234 116l-6 6"/>
        </g>
      </svg>
    </div>`
};
