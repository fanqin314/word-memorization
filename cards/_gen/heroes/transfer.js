'use strict';
/* 眉头：transfer —— 一件行李沿弧线从这头抛向那头，两站之间完成换乘。 */
module.exports = {
  css: `
.tr-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-transfer{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-transfer::before{display:none!important;}
.hero-transfer svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.86;}
.hero-transfer .tr-arc{fill:none;stroke:var(--cb-2);stroke-width:1.8;stroke-linecap:round;stroke-dasharray:5 8;opacity:.5;}
.hero-transfer .tr-node{fill:var(--cb-2);fill-opacity:.3;stroke:var(--cb-2);stroke-width:1.8;opacity:.7;}
.hero-transfer .tr-pkg{fill:var(--cb-accent);fill-opacity:.42;stroke:var(--cb-accent);stroke-width:1.8;transform-box:fill-box;transform-origin:center;offset-path:path('M84 148C120 60 236 60 274 148');animation:trFly 5s ease-in-out infinite;}
.hero-transfer .tr-trail{fill:none;stroke:var(--cb-accent);stroke-width:1.4;stroke-linecap:round;stroke-dasharray:3 9;opacity:.38;animation:suTrail 3s linear infinite;}
@keyframes trFly{0%{offset-distance:0%;opacity:.75;}12%,88%{opacity:1;}100%{offset-distance:100%;opacity:.75;}}
@keyframes suTrail{to{stroke-dashoffset:-60;}}
@media (max-width:640px){.hero-transfer svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-transfer *{animation:none!important;} .hero-transfer .tr-pkg{offset-distance:50%;opacity:1;}}
`,
  html: `    <div class="tr-band" aria-hidden="true"></div>
    <div class="hero-transfer" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="tr-arc" d="M84 148C120 60 236 60 274 148"/>
        <path class="tr-trail" d="M84 148C120 60 236 60 274 148"/>
        <rect class="tr-node" x="66" y="150" width="36" height="8" rx="4"/>
        <rect class="tr-node" x="256" y="150" width="36" height="8" rx="4"/>
        <circle class="tr-node" cx="84" cy="146" r="9"/>
        <circle class="tr-node" cx="274" cy="146" r="9"/>
        <rect class="tr-pkg" x="0" y="0" width="24" height="22" rx="3"/>
      </svg>
    </div>`
};
