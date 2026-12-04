'use strict';
/* 眉头：prospect —— 登高远眺，霞光从地平线那头升起，道路向前延伸。
   字母动画：字母像从远处一列列走近、由淡到实——「向前望见」的质感。 */
module.exports = {
  css: `
.pr-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-prospect{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-prospect svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.85;}
.hero-prospect .pr-glow{fill:var(--cb-accent);fill-opacity:.24;animation:prGlow 5s ease-in-out infinite;}
.hero-prospect .pr-horizon{fill:none;stroke:currentColor;stroke-width:1.4;opacity:.32;}
.hero-prospect .pr-road{fill:none;stroke:currentColor;stroke-width:1.5;stroke-dasharray:5 8;opacity:.32;animation:prRoad 6s linear infinite;}
.hero-prospect .pr-figure{fill:none;stroke:var(--cb-2);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;opacity:.72;}
@keyframes prGlow{0%,100%{opacity:.55;}50%{opacity:1;}}
@keyframes prRoad{to{stroke-dashoffset:-104;}}
/* —— 专属字母动画：由远及近，逐字清晰 —— */
.word-anim .letter{opacity:0;animation:prApproach 1.05s cubic-bezier(.2,.85,.3,1) forwards;}
.word-anim .l1{animation-delay:.08s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.18s;color:var(--ink);}
.word-anim .l3{animation-delay:.28s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.38s;color:var(--ink);}
.word-anim .l5{animation-delay:.48s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.58s;color:var(--ink);}
.word-anim .l7{animation-delay:.68s;color:var(--cb-accent);}
.word-anim .l8{animation-delay:.78s;color:var(--ink);}
@keyframes prApproach{0%{opacity:0;transform:translateX(20px) scale(.78);filter:blur(4px);}60%{opacity:1;transform:translateX(-3px) scale(1.03);filter:blur(0);}100%{opacity:1;transform:translate(0,0) scale(1);}}
@media (max-width:640px){.hero-prospect svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-prospect *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="pr-band" aria-hidden="true"></div>
    <div class="hero-prospect" aria-hidden="true">
      <svg viewBox="0 0 900 210" preserveAspectRatio="none" role="presentation">
        <path class="pr-horizon" d="M30 152H860"/>
        <circle class="pr-glow" cx="790" cy="148" r="32"/>
        <path class="pr-horizon" d="M790 108V92M754 122l-10-10M826 122l10-10" style="opacity:.2"/>
        <path class="pr-road" d="M56 206Q340 166 640 148"/>
        <path class="pr-figure" d="M134 152q7-14 17-14t17 14M151 138v-14M141 130l10-7 10 7"/>
      </svg>
    </div>`,
  mirror: false
};
