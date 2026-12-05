'use strict';
/* 眉头：accurate —— 一条刻度尺横贯全宽，左边天平在称、右边砝码备着，中线只在底带。
   单焦点（一副天平），不镜像。字母动画：字母各自错开，再逐个校正对齐到基线。 */
module.exports = {
  css: `
.acr-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 2px,transparent 2px 9px,var(--cb-accent) 9px 11px,transparent 11px 18px,var(--cb-2) 18px 20px,transparent 20px 27px);opacity:.85;}
.hero-accurate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-accurate svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.92;}
.hero-accurate .acr-ruler{fill:none;stroke:var(--cb-3);stroke-width:2.2;opacity:.6;}
.hero-accurate .acr-tick{fill:none;stroke:var(--cb-3);stroke-width:1.8;stroke-linecap:round;opacity:.55;}
.hero-accurate .acr-base{fill:var(--cb-accent);fill-opacity:.45;stroke:var(--cb-accent);stroke-width:2.6;}
.hero-accurate .acr-beam{fill:none;stroke:var(--cb-accent);stroke-width:3;stroke-linecap:round;transform-box:fill-box;transform-origin:center;animation:acrLevel 4.6s ease-in-out infinite;}
.hero-accurate .acr-cord{fill:none;stroke:var(--cb-accent);stroke-width:2;opacity:.7;}
.hero-accurate .acr-pan{fill:var(--cb-2-soft);fill-opacity:.85;stroke:var(--cb-2);stroke-width:2.2;}
.hero-accurate .acr-needle{fill:none;stroke:var(--cb-2);stroke-width:2.6;stroke-linecap:round;transform-box:fill-box;transform-origin:50% 0%;animation:acrNeedle 4.6s ease-in-out infinite;}
.hero-accurate .acr-flour{fill:var(--cb-2-soft);stroke:var(--cb-2);stroke-width:1.4;opacity:.95;}
.hero-accurate .acr-weight{fill:var(--cb-3);fill-opacity:.75;stroke:var(--cb-3);stroke-width:1.8;}
.hero-accurate .acr-cursor{fill:none;stroke:var(--cb-accent);stroke-width:3;stroke-linecap:round;opacity:.85;transform-box:fill-box;transform-origin:center;animation:acrSlide 6s ease-in-out infinite;}
.hero-accurate .acr-guide{fill:none;stroke:var(--cb-accent);stroke-width:1.6;stroke-dasharray:5 7;opacity:.45;animation:acrGuide 4s linear infinite;}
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
        <path class="acr-ruler" d="M0 170H900"/>
        <g class="acr-tick"><path d="M20 170v-9M40 170v-5M60 170v-9M80 170v-5M100 170v-9M120 170v-5M140 170v-9M160 170v-5M180 170v-9M200 170v-5M220 170v-9M240 170v-5M260 170v-9M280 170v-5M300 170v-9M320 170v-5M340 170v-9M360 170v-5M380 170v-9M400 170v-5M420 170v-9M440 170v-5M460 170v-9M480 170v-5M500 170v-9M520 170v-5M540 170v-9M560 170v-5M580 170v-9M600 170v-5M620 170v-9M640 170v-5M660 170v-9M680 170v-5M700 170v-9M720 170v-5M740 170v-9M760 170v-5M780 170v-9M800 170v-5M820 170v-9M840 170v-5M860 170v-9M880 170v-5"/></g>
        <g class="acr-base">
          <path d="M96 162h60l-14-14h-32z"/>
          <path d="M126 148V120"/>
        </g>
        <circle cx="126" cy="120" r="5" fill="var(--cb-accent)"/>
        <path class="acr-beam" d="M44 120H208"/>
        <path class="acr-needle" d="M126 124v26"/>
        <path class="acr-cord" d="M44 120L26 146M44 120L62 146"/>
        <path class="acr-cord" d="M208 120L190 146M208 120L226 146"/>
        <path class="acr-pan" d="M22 146h44l-8 12H30z"/>
        <path class="acr-pan" d="M186 146h44l-8 12h-28z"/>
        <path class="acr-flour" d="M30 146c2-8 10-11 16-9s10-3 14 2-2 7-6 7H30z"/>
        <g class="acr-weight">
          <path d="M196 146h20l4-11h-28z"/>
          <path d="M210 135h12l3-8h-18z"/>
        </g>
        <g class="acr-weight" style="opacity:.6">
          <path d="M712 170h30l5-20h-40z"/>
          <path d="M748 170h24l4-15h-32z"/>
          <path d="M778 170h18l3-11h-24z"/>
        </g>
        <path class="acr-cursor" d="M828 122v48"/>
        <path class="acr-tick" d="M828 122v-6M828 170v-6" style="opacity:.7"/>
        <path class="acr-guide" d="M256 132h120"/>
        <path class="acr-guide" d="M520 132h150"/>
        <g class="acr-tick" style="opacity:.35"><path d="M268 190v-10M290 190v-6M312 190v-10M334 190v-6M356 190v-10M378 190v-6M400 190v-10"/></g>
      </svg>
    </div>`,
  mirror: false
};
