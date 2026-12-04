'use strict';
/* 眉头：facilitate —— 坑洼路被铺平，箭头顺畅通过。
   字母动画：字母像被顺着轨道「滑入」归位——顺畅无阻的质感。 */
module.exports = {
  css: `
.fa-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-facilitate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-facilitate svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.82;}
.hero-facilitate .fa-rough{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;opacity:.22;}
.hero-facilitate .fa-smooth-base{fill:none;stroke:var(--cb-accent);stroke-width:2.2;stroke-linecap:round;opacity:.3;}
.hero-facilitate .fa-smooth{fill:none;stroke:var(--cb-accent);stroke-width:2.4;stroke-linecap:round;opacity:.7;stroke-dasharray:340;stroke-dashoffset:340;animation:faDraw 4.5s ease-in-out infinite;}
.hero-facilitate .fa-arrow{fill:var(--cb-2);fill-opacity:.6;animation:faGo 4.5s ease-in-out infinite;}
.hero-facilitate .fa-gap{fill:none;stroke:var(--cb-3);stroke-width:1.3;stroke-dasharray:3 6;opacity:.4;}
@keyframes faDraw{0%,6%{stroke-dashoffset:340;}42%,85%{stroke-dashoffset:0;}100%{stroke-dashoffset:340;}}
@keyframes faGo{0%,8%{transform:translateX(-14px);opacity:.4;}45%,85%{transform:translateX(16px);opacity:1;}100%{transform:translateX(-14px);opacity:.4;}}
/* —— 专属字母动画：顺轨道滑入归位 —— */
.word-anim .letter{opacity:0;animation:faSlide 1.1s cubic-bezier(.25,.8,.3,1) forwards;}
.word-anim .l1{animation-delay:.08s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.17s;color:var(--ink);}
.word-anim .l3{animation-delay:.26s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.35s;color:var(--ink);}
.word-anim .l5{animation-delay:.44s;color:var(--cb-accent);}
.word-anim .l6{animation-delay:.53s;color:var(--ink);}
.word-anim .l7{animation-delay:.62s;color:var(--cb-2);}
.word-anim .l8{animation-delay:.71s;color:var(--ink);}
.word-anim .l9{animation-delay:.80s;color:var(--cb-accent);}
@keyframes faSlide{0%{opacity:0;transform:translateX(-26px) translateY(8px);}60%{opacity:1;transform:translateX(4px) translateY(0);}100%{opacity:1;transform:translateX(0);}}
@media (max-width:640px){.hero-facilitate svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-facilitate *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="fa-band" aria-hidden="true"></div>
    <div class="hero-facilitate" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="fa-rough" d="M44 158l18-14 18 16 18-20 18 18 18-12 18 16 18-18 18 14 18-10 18 12 18-14 18 16"/>
        <path class="fa-gap" d="M40 182H860"/>
        <path class="fa-smooth-base" d="M56 130Q450 92 856 130"/>
        <path class="fa-smooth" d="M56 130Q450 92 856 130"/>
        <path class="fa-arrow" d="M778 114l24 12-24 12z"/>
      </svg>
    </div>`,
  mirror: false
};
