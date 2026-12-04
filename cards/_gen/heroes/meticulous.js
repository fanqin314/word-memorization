'use strict';
/* 眉头：meticulous —— 一把精密刻度尺，游标逐格停驻，每到位一处就打一个勾。 */
module.exports = {
  css: `
.mt-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-meticulous{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-meticulous svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.88;}
.hero-meticulous .mt-ruler{fill:none;stroke:var(--cb-2);stroke-width:2;stroke-linecap:round;opacity:.72;}
.hero-meticulous .mt-tick{fill:none;stroke:var(--cb-2);stroke-width:1.2;opacity:.55;}
.hero-meticulous .mt-major{fill:none;stroke:var(--cb-2);stroke-width:1.8;opacity:.8;}
.hero-meticulous .mt-cursor{fill:var(--cb-accent);fill-opacity:.18;stroke:var(--cb-accent);stroke-width:2;animation:mtSlide 6s steps(9,end) infinite alternate;}
.hero-meticulous .mt-mark{fill:var(--cb-accent);opacity:.7;}
.hero-meticulous .mt-check{fill:none;stroke:var(--cb-accent);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;animation:mtCheck 6s linear infinite;}
@keyframes mtSlide{from{transform:translateX(48px);}to{transform:translateX(804px);}}
@keyframes mtCheck{0%,8%{opacity:0;}14%,42%{opacity:.95;}48%,100%{opacity:0;}}
@media (max-width:640px){.hero-meticulous svg{width:165%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-meticulous *{animation:none!important;}}
`,
  html: `    <div class="mt-band" aria-hidden="true"></div>
    <div class="hero-meticulous" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="mt-ruler" d="M44 142H856"/>
        <path class="mt-tick" d="M62 142v-7M74 142v-7M86 142v-7M98 142v-7M122 142v-7M134 142v-7M146 142v-7M158 142v-7M182 142v-7M194 142v-7M206 142v-7M218 142v-7M242 142v-7M254 142v-7M266 142v-7M278 142v-7M302 142v-7M314 142v-7M326 142v-7M338 142v-7M362 142v-7M374 142v-7M386 142v-7M398 142v-7M422 142v-7M434 142v-7M446 142v-7M458 142v-7M482 142v-7M494 142v-7M506 142v-7M518 142v-7M542 142v-7M554 142v-7M566 142v-7M578 142v-7M602 142v-7M614 142v-7M626 142v-7M638 142v-7M662 142v-7M674 142v-7M686 142v-7M698 142v-7M722 142v-7M734 142v-7M746 142v-7M758 142v-7M782 142v-7M794 142v-7M806 142v-7M818 142v-7M842 142v-7M854 142v-7"/>
        <path class="mt-major" d="M50 142v-17M110 142v-17M170 142v-17M230 142v-17M290 142v-17M350 142v-17M410 142v-17M470 142v-17M530 142v-17M590 142v-17M650 142v-17M710 142v-17M770 142v-17M830 142v-17"/>
        <g class="mt-cursor">
          <rect x="0" y="120" width="28" height="30" rx="3"/>
          <path class="mt-mark" d="M14 150l-5-8h10z"/>
        </g>
        <path class="mt-check" style="animation-delay:0s" d="M58 100l7 8 14-17"/>
        <path class="mt-check" style="animation-delay:1.2s" d="M258 100l7 8 14-17"/>
        <path class="mt-check" style="animation-delay:2.4s" d="M458 100l7 8 14-17"/>
        <path class="mt-check" style="animation-delay:3.6s" d="M658 100l7 8 14-17"/>
      </svg>
    </div>`,
  mirror: false
};
