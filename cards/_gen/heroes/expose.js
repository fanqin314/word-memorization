'use strict';
/* 眉头：expose —— 两片幕布向两侧拉开，藏在后面的光与真相被亮出来。 */
module.exports = {
  css: `
.ep-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-expose{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-expose svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.78;}
.hero-expose .ep-curtain path{fill:var(--cb-2);fill-opacity:.17;stroke:currentColor;stroke-opacity:.32;stroke-width:1.4;}
.hero-expose .ep-fold{stroke:currentColor;stroke-width:1;stroke-opacity:.12;fill:none;}
.hero-expose .ep-left{animation:epLeft 6s ease-in-out infinite;}
.hero-expose .ep-right{animation:epRight 6s ease-in-out infinite;}
.hero-expose .ep-rays{transform-box:fill-box;transform-origin:center;animation:epRay 6s ease-in-out infinite;}
.hero-expose .ep-rays path{stroke:var(--cb-accent);stroke-width:2;stroke-linecap:round;opacity:.75;}
.hero-expose .ep-core{fill:var(--cb-accent);fill-opacity:.5;stroke:var(--cb-accent);stroke-width:1.8;animation:epCore 6s ease-in-out infinite;}
.hero-expose .ep-dot{fill:var(--cb-accent);opacity:.55;}
@keyframes epLeft{0%,12%{transform:translateX(0);}30%,70%{transform:translateX(-92px);}88%,100%{transform:translateX(0);}}
@keyframes epRight{0%,12%{transform:translateX(0);}30%,70%{transform:translateX(92px);}88%,100%{transform:translateX(0);}}
@keyframes epRay{0%,14%{opacity:0;transform:scale(.82);}30%,68%{opacity:1;transform:scale(1);}84%,100%{opacity:0;transform:scale(.86);}}
@keyframes epCore{0%,14%{opacity:0;}30%,68%{opacity:1;}84%,100%{opacity:0;}}
@media (max-width:640px){.hero-expose svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-expose *{animation:none!important;}}
`,
  html: `    <div class="ep-band" aria-hidden="true"></div>
    <div class="hero-expose" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <g class="ep-rays">
          <path d="M450 136v-14M328 164h-26M572 164h26M368 138l-14-14M532 138l14-14M368 190l-14 12M532 190l14 12"/>
          <path d="M394 150l-8-16M506 150l8-16M394 178l-8 16M506 178l8 16"/>
          <circle class="ep-dot" cx="290" cy="164" r="3"/>
          <circle class="ep-dot" cx="610" cy="164" r="3"/>
          <circle class="ep-dot" cx="348" cy="118" r="2.5"/>
          <path class="ep-core" d="M450 146l18 18-18 18-18-18z"/>
        </g>
        <g class="ep-curtain ep-left">
          <path d="M150 22H436V142H150Z"/>
          <path class="ep-fold" d="M192 22V142M234 22V142M276 22V142M318 22V142M360 22V142M402 22V142"/>
        </g>
        <g class="ep-curtain ep-right">
          <path d="M464 22H750V142H464Z"/>
          <path class="ep-fold" d="M498 22V142M540 22V142M582 22V142M624 22V142M666 22V142M708 22V142"/>
        </g>
      </svg>
    </div>`,
  mirror: false
};
