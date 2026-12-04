'use strict';
/* 眉头：abandon —— 小船离岸，行李留在岸上。
   字母动画：字母像被一个个松手、往右后方飘散淡出，最后归位——「撒手」的质感。 */
module.exports = {
  css: `
.ab-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-abandon{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-abandon svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.8;}
.hero-abandon .ab-water{fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-dasharray:10 14;opacity:.2;animation:abWave 5s linear infinite;}
.hero-abandon .ab-hull{fill:var(--cb-2);fill-opacity:.3;stroke:var(--cb-2);stroke-width:1.8;}
.hero-abandon .ab-sail{fill:var(--cb-accent);fill-opacity:.3;stroke:var(--cb-accent);stroke-width:1.5;}
.hero-abandon .ab-step{fill:none;stroke:currentColor;stroke-width:1.4;stroke-dasharray:2 6;opacity:.34;}
.hero-abandon .ab-case{fill:var(--cb-3);fill-opacity:.34;stroke:var(--cb-3);stroke-width:1.5;}
@keyframes abWave{to{stroke-dashoffset:-96;}}
/* —— 专属字母动画：逐字母松手飘散再归位 —— */
.word-anim .letter{opacity:0;animation:abRelease 1.15s cubic-bezier(.3,.85,.4,1) forwards;}
.word-anim .l1{animation-delay:.10s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.24s;color:var(--ink);}
.word-anim .l3{animation-delay:.38s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.52s;color:var(--ink);}
.word-anim .l5{animation-delay:.66s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.80s;color:var(--ink);}
.word-anim .l7{animation-delay:.94s;color:var(--cb-accent);}
@keyframes abRelease{0%{opacity:0;transform:translate(-12px,-14px) rotate(-10deg);filter:blur(5px);}55%{opacity:1;transform:translate(9px,7px) rotate(5deg);filter:blur(0);}100%{opacity:1;transform:translate(0,0) rotate(0);}}
@media (max-width:640px){.hero-abandon svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-abandon *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="ab-band" aria-hidden="true"></div>
    <div class="hero-abandon" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ab-water" d="M20 176q28-8 56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0"/>
        <path class="ab-water" d="M20 190q28 8 56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0t56 0" style="opacity:.12"/>
        <path class="ab-step" d="M72 162q30-8 54-18t56-8"/>
        <rect class="ab-case" x="112" y="130" width="30" height="24" rx="3"/>
        <path class="ab-case" d="M120 130v-6h14v6" fill="none"/>
        <path class="ab-hull" d="M212 150q28 18 56 0l-8 20h-40z"/>
        <path class="ab-sail" d="M240 146V86l30 60z"/>
        <path class="ab-sail" d="M240 96l-20 50z" opacity=".5"/>
        <circle class="ab-sail" cx="700" cy="96" r="26" style="fill-opacity:.14;stroke-opacity:.4"/>
        <path class="ab-sail" d="M560 168q34-16 72-4t84 2" style="fill-opacity:.1;stroke-opacity:.3"/>
        <path class="ab-sail" d="M470 70l12-5M478 82l7 4M520 58l12-4M528 70l7 4" style="fill:none;stroke-opacity:.35"/>
      </svg>
    </div>`,
  mirror: false
};
