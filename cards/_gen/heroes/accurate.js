'use strict';
/* 眉头：accurate —— 一条刻度尺横贯全宽，左边天平在称、右边砝码备着，中线只在底带。
   单焦点（一副天平），不镜像。字母动画：字母各自错开，再逐个校正对齐到基线。 */
module.exports = {
  css: `
.acr-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 2px,transparent 2px 9px,var(--cb-accent) 9px 11px,transparent 11px 18px,var(--cb-2) 18px 20px,transparent 20px 27px);opacity:.85;}
.hero-accurate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-accurate svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.92;}
.hero-accurate .acr-ruler{fill:none;stroke:var(--cb-3);stroke-width:1.8;opacity:.5;}
.hero-accurate .acr-tick{fill:none;stroke:var(--cb-3);stroke-width:1.4;stroke-linecap:round;opacity:.45;}
.hero-accurate .acr-base{fill:var(--cb-accent);fill-opacity:.35;stroke:var(--cb-accent);stroke-width:2.2;}
.hero-accurate .acr-beam{fill:none;stroke:var(--cb-accent);stroke-width:2.6;stroke-linecap:round;transform-box:fill-box;transform-origin:center;animation:acrLevel 4.6s ease-in-out infinite;}
.hero-accurate .acr-pan{fill:var(--cb-2-soft);fill-opacity:.55;stroke:var(--cb-2);stroke-width:2;}
.hero-accurate .acr-needle{fill:none;stroke:var(--cb-2);stroke-width:2.2;stroke-linecap:round;transform-box:fill-box;transform-origin:50% 100%;animation:acrNeedle 4.6s ease-in-out infinite;}
.hero-accurate .acr-flour{fill:var(--cb-2-soft);stroke:var(--cb-2);stroke-width:1;opacity:.7;}
.hero-accurate .acr-weight{fill:var(--cb-3);fill-opacity:.5;stroke:var(--cb-3);stroke-width:1.6;}
.hero-accurate .acr-cursor{fill:var(--cb-accent);opacity:.75;animation:acrSlide 6s ease-in-out infinite;}
.hero-accurate .acr-guide{fill:none;stroke:var(--cb-accent);stroke-width:1.4;stroke-dasharray:5 7;opacity:.4;animation:acrGuide 4s linear infinite;}
@keyframes acrLevel{0%,100%{transform:rotate(-.8deg);}50%{transform:rotate(.9deg);}}
@keyframes acrNeedle{0%{transform:rotate(-4deg);}40%{transform:rotate(3deg);}62%{transform:rotate(-1.2deg);}80%,100%{transform:rotate(0deg);}}
@keyframes acrSlide{0%,100%{transform:translateX(0);}50%{transform:translateX(26px);}}
@keyframes acrGuide{to{stroke-dashoffset:-48;}}
/* —— 专属字母动画：先各自错位，再逐个校正、对齐落定 —— */
.word-anim .letter{opacity:0;animation:acrAlign 1.1s cubic-bezier(.3,1.4,.5,1) forwards;}
.word-anim .l1{animation-delay:.04s;color:var(--ink);}
.word-anim .l2{animation-delay:.12s;color:var(--cb-accent);}
.word-anim .l3{animation-delay:.20s;color:var(--ink);}
.word-anim .l4{animation-delay:.28s;color:var(--cb-2);}
.word-anim .l5{animation-delay:.36s;color:var(--ink);}
.word-anim .l6{animation-delay:.44s;color:var(--cb-3);}
.word-anim .l7{animation-delay:.52s;color:var(--ink);}
.word-anim .l8{animation-delay:.60s;color:var(--cb-accent);}
@keyframes acrAlign{0%{opacity:0;transform:translateY(-14px) rotate(-2deg);}35%{opacity:.6;transform:translateY(6px) rotate(.8deg);}58%{opacity:1;transform:translateY(-3px) rotate(-.4deg);}78%{transform:translateY(1.5px) rotate(.15deg);}100%{opacity:1;transform:translateY(0) rotate(0);}}
@media (max-width:640px){.hero-accurate svg{width:158%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-accurate *{animation:none!important;}.hero-accurate .acr-guide{stroke-dasharray:none;opacity:.35;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="acr-band" aria-hidden="true"></div>
    <div class="hero-accurate" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="acr-ruler" d="M0 172H900"/>
        <path class="acr-ruler" d="M0 186H900" style="opacity:.22"/>
        <g class="acr-tick"><path d="M24 172v-8M48 172v-5M72 172v-8M96 172v-5M120 172v-8M144 172v-5M168 172v-8M192 172v-5M216 172v-8M240 172v-5M264 172v-8M288 172v-5M312 172v-8M336 172v-5M360 172v-8M384 172v-5M408 172v-8M432 172v-5M456 172v-8M480 172v-5M504 172v-8M528 172v-5M552 172v-8M576 172v-5M600 172v-8M624 172v-5M648 172v-8M672 172v-5M696 172v-8M720 172v-5M744 172v-8M768 172v-5M792 172v-8M816 172v-5M840 172v-8M864 172v-5M888 172v-8"/></g>
        <g class="acr-base"><path d="M60 170h124v-16H60z"/><path d="M118 154v-52"/></g>
        <path class="acr-beam" d="M54 102h138"/>
        <path class="acr-needle" d="M122 104v34"/>
        <path class="acr-pan" d="M54 106l-18 26h36z"/>
        <path class="acr-pan" d="M192 106l-18 26h36z"/>
        <g class="acr-flour"><path d="M38 132h32l-4 16H42z"/></g>
        <g class="acr-weight"><rect x="176" y="118" width="16" height="14" rx="1"/><rect x="196" y="124" width="12" height="8" rx="1"/></g>
        <path class="acr-guide" d="M204 96h64"/>
        <g class="acr-weight"><rect x="700" y="150" width="22" height="18" rx="1"/><rect x="730" y="156" width="16" height="12" rx="1"/><rect x="754" y="160" width="12" height="8" rx="1"/></g>
        <path class="acr-weight" d="M706 150h28" style="fill:none;stroke-width:1.4;opacity:.5"/>
        <g class="acr-cursor"><path d="M804 118v50" stroke-width="3" fill="none"/></g>
        <path class="acr-tick" d="M804 118h44" style="opacity:.28"/>
        <path class="acr-ruler" d="M700 172h172" style="opacity:.28"/>
        <g class="acr-tick" style="opacity:.3"><path d="M268 186v-10M290 186v-6M312 186v-10M334 186v-6M356 186v-10M378 186v-6M400 186v-10"/></g>
      </svg>
    </div>`,
  mirror: false
};
