'use strict';
/* 眉头：persist —— 循环的箭头永不停转，中心那颗芽一次次顶出土层继续生长。 */
module.exports = {
  css: `
.ps-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-persist{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-persist svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.88;}
.hero-persist .ps-loop{transform-box:fill-box;transform-origin:center;animation:psSpin 7s linear infinite;}
.hero-persist .ps-loop path,.hero-persist .ps-loop circle{fill:none;stroke:var(--cb-2);stroke-width:2;stroke-linecap:round;opacity:.62;}
.hero-persist .ps-loop .ps-arrow{fill:var(--cb-2);stroke:none;opacity:.75;}
.hero-persist .ps-soil{fill:none;stroke:currentColor;stroke-width:1.2;stroke-dasharray:3 7;opacity:.24;}
.hero-persist .ps-sprout{transform-box:fill-box;transform-origin:bottom center;animation:psGrow 5s ease-in-out infinite;}
.hero-persist .ps-sprout path{fill:none;stroke:var(--cb-accent);stroke-width:2.4;stroke-linecap:round;opacity:.85;}
.hero-persist .ps-leaf{fill:var(--cb-accent);fill-opacity:.3;stroke:var(--cb-accent);stroke-width:1.4;}
@keyframes psSpin{to{transform:rotate(360deg);}}
@keyframes psGrow{0%,12%{transform:scale(.72);opacity:.72;}55%,85%{transform:scale(1.06);opacity:1;}100%{transform:scale(.72);opacity:.72;}}
@media (max-width:640px){.hero-persist svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-persist *{animation:none!important;} .hero-persist .ps-sprout{opacity:.9;}}
`,
  html: `    <div class="ps-band" aria-hidden="true"></div>
    <div class="hero-persist" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ps-soil" d="M62 160H292"/>
        <g class="ps-loop">
          <path d="M170 50A58 58 0 1 1 118 108"/>
          <path class="ps-arrow" d="M170 42l-9 14h18z"/>
          <circle cx="170" cy="108" r="50" opacity=".22"/>
        </g>
        <g class="ps-sprout">
          <path d="M170 160V104"/>
          <path class="ps-leaf" d="M170 122Q144 104 142 128Q160 134 170 122Z"/>
          <path class="ps-leaf" d="M170 112Q196 94 198 118Q180 124 170 112Z"/>
          <circle cx="170" cy="100" r="5" class="ps-leaf"/>
        </g>
      </svg>
    </div>`
};
