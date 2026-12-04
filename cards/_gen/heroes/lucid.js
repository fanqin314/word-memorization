'use strict';
/* 眉头：lucid —— 层层浑浊散去，一道光穿过，留下清清楚楚的菱形。 */
module.exports = {
  css: `
.hero::before{display:none!important;}
.lc-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-lucid{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-lucid svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.88;}
.hero-lucid .lc-haze{fill:none;stroke:currentColor;stroke-width:1.2;stroke-dasharray:3 6;animation:lcHaze 5s ease-in-out infinite;}
.hero-lucid .lc-haze.h2{animation-delay:.4s;}
.hero-lucid .lc-clear{fill:none;stroke:var(--cb-2);stroke-width:2;stroke-linejoin:round;animation:lcClear 5s ease-in-out infinite;}
.hero-lucid .lc-beam{fill:none;stroke:var(--cb-accent);stroke-width:2;stroke-linecap:round;stroke-dasharray:11 9;animation:lcBeam 2.8s linear infinite;opacity:.65;}
.hero-lucid .lc-core{fill:var(--cb-accent);fill-opacity:.35;stroke:var(--cb-accent);stroke-width:2;transform-box:fill-box;transform-origin:center;animation:lcPulse 5s ease-in-out infinite;}
.hero-lucid .lc-star{fill:var(--cb-2);animation:lcStar 5s ease-in-out infinite;}
@keyframes lcHaze{0%,18%{opacity:.3;}58%,100%{opacity:0;}}
@keyframes lcClear{0%,18%{opacity:0;}58%,100%{opacity:.65;}}
@keyframes lcBeam{to{stroke-dashoffset:-80;}}
@keyframes lcPulse{0%,100%{transform:scale(.88);opacity:.5;}50%{transform:scale(1.12);opacity:1;}}
@keyframes lcStar{0%,20%{opacity:0;}60%,100%{opacity:.75;}}
@media (max-width:640px){.hero-lucid svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-lucid *{animation:none!important;} .hero-lucid .lc-clear,.hero-lucid .lc-core{opacity:.6;}}
`,
  html: `    <div class="lc-band" aria-hidden="true"></div>
    <div class="hero-lucid" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <rect class="lc-haze" x="72" y="44" width="196" height="128" rx="10"/>
        <rect class="lc-haze h2" x="88" y="58" width="164" height="100" rx="8"/>
        <path class="lc-beam" d="M46 164L306 46"/>
        <path class="lc-clear" d="M104 60H236L252 108L236 156H104L88 108Z"/>
        <path class="lc-core" d="M170 78l28 30-28 30-28-30z"/>
        <circle class="lc-star" cx="264" cy="56" r="2.5"/>
        <circle class="lc-star" cx="78" cy="148" r="2.5" style="animation-delay:.6s"/>
      </svg>
    </div>`
};
