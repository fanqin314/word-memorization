'use strict';
/* 眉头：anticipate —— 地平线日出前的眺望，光先到、人已举镜等候。
   字母动画：字母像被晨光从地平线下一个个提前托起——「先见」的质感。 */
module.exports = {
  css: `
.an-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-anticipate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-anticipate svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.85;}
.hero-anticipate .an-horizon{fill:none;stroke:currentColor;stroke-width:1.4;opacity:.3;}
.hero-anticipate .an-sun{fill:var(--cb-accent);fill-opacity:.28;stroke:var(--cb-accent);stroke-width:2;animation:anSun 5s ease-in-out infinite;}
.hero-anticipate .an-ray{fill:none;stroke:var(--cb-accent);stroke-width:1.6;stroke-linecap:round;opacity:.45;animation:anRay 5s ease-in-out infinite;}
.hero-anticipate .an-figure{fill:none;stroke:var(--cb-2);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;opacity:.7;}
.hero-anticipate .an-track{fill:none;stroke:currentColor;stroke-width:1.3;stroke-dasharray:3 8;opacity:.32;animation:anTrack 6s linear infinite;}
@keyframes anSun{0%,100%{opacity:.55;transform:translateY(4px);}50%{opacity:1;transform:translateY(-3px);}}
@keyframes anRay{0%,100%{opacity:.25;}50%{opacity:.6;}}
@keyframes anTrack{to{stroke-dashoffset:-88;}}
/* —— 专属字母动画：逐字母从地平线被晨光托起 —— */
.word-anim .letter{opacity:0;animation:anRise 1.05s cubic-bezier(.2,.9,.3,1) forwards;}
.word-anim .l1{animation-delay:.08s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.19s;color:var(--ink);}
.word-anim .l3{animation-delay:.30s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.41s;color:var(--ink);}
.word-anim .l5{animation-delay:.52s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.63s;color:var(--ink);}
.word-anim .l7{animation-delay:.74s;color:var(--cb-accent);}
.word-anim .l8{animation-delay:.85s;color:var(--ink);}
.word-anim .l9{animation-delay:.96s;color:var(--cb-2);}
@keyframes anRise{0%{opacity:0;transform:translateY(22px) scale(.88);}60%{opacity:1;transform:translateY(-3px) scale(1.02);}100%{opacity:1;transform:translate(0,0) scale(1);}}
@media (max-width:640px){.hero-anticipate svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-anticipate *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="an-band" aria-hidden="true"></div>
    <div class="hero-anticipate" aria-hidden="true">
      <svg viewBox="0 0 900 210" preserveAspectRatio="none" role="presentation">
        <path class="an-horizon" d="M30 158H856"/>
        <path class="an-horizon" d="M30 178H856" style="opacity:.16"/>
        <path class="an-horizon" d="M560 158q46-16 84 0t80 0t92 0" style="opacity:.3"/>
        <circle class="an-sun" cx="176" cy="150" r="30"/>
        <path class="an-ray" d="M176 110V92M140 118l-10-12M212 118l10-12M124 150h-14M228 150h14"/>
        <path class="an-track" d="M96 200q40-30 80-42"/>
        <path class="an-figure" d="M118 150q8-16 20-16t20 16M138 134v-16M126 124l12-8 12 8"/>
        <path class="an-figure" d="M136 118l26-8" stroke-width="3"/>
      </svg>
    </div>`,
  mirror: false
};
