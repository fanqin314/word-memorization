'use strict';
/* 眉头：accomplish —— 左边木料与刨子还在开工，右边扶手椅已经做成，工作台横贯全宽。
   单主体（一件成品），不镜像。字母动画：字母像零件一件件装到位，由虚变实。 */
module.exports = {
  css: `
.acm-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 36px,transparent 36px 38px,var(--cb-3) 38px 46px,transparent 46px 48px,var(--cb-2) 48px 52px,transparent 52px 54px);}
.hero-accomplish{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-accomplish svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.92;}
.hero-accomplish .acm-bench{fill:none;stroke:var(--cb-accent);stroke-width:2.6;opacity:.75;}
.hero-accomplish .acm-bench.thin{stroke-width:1.4;opacity:.32;}
.hero-accomplish .acm-plank{fill:var(--cb-3-soft);stroke:var(--cb-3);stroke-width:1.8;opacity:.85;}
.hero-accomplish .acm-plane{fill:var(--cb-2-soft);fill-opacity:.6;stroke:var(--cb-2);stroke-width:2;}
.hero-accomplish .acm-shave{fill:none;stroke:var(--cb-3);stroke-width:1.6;stroke-linecap:round;opacity:0;animation:acmShave 3.2s ease-in infinite;}
.hero-accomplish .acm-shave.b{animation-delay:-1.6s;stroke:var(--cb-accent);}
.hero-accomplish .acm-chair{fill:var(--cb-accent-soft);fill-opacity:.5;stroke:var(--cb-accent);stroke-width:2.6;stroke-dasharray:400;stroke-dashoffset:400;animation:acmDraw 5.4s ease-out infinite;}
.hero-accomplish .acm-slat{fill:none;stroke:var(--cb-accent);stroke-width:1.8;opacity:.55;}
.hero-accomplish .acm-dust{fill:var(--cb-3);opacity:.35;animation:acmDust 4.4s ease-in-out infinite;}
@keyframes acmShave{0%{opacity:0;transform:translateY(0) rotate(0deg);}18%{opacity:.8;}100%{opacity:0;transform:translateY(22px) rotate(38deg);}}
@keyframes acmDraw{0%{stroke-dashoffset:400;fill-opacity:0;}55%{stroke-dashoffset:0;fill-opacity:0;}80%{fill-opacity:.5;}100%{stroke-dashoffset:0;fill-opacity:.5;}}
@keyframes acmDust{0%,100%{opacity:.2;}50%{opacity:.45;}}
/* —— 专属字母动画：一件件装到位，由虚变实，落定时轻顿 —— */
.word-anim .letter{opacity:0;animation:acmFit 1.05s cubic-bezier(.34,1.4,.62,1) forwards;}
.word-anim .l1{animation-delay:.03s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.11s;color:var(--ink);}
.word-anim .l3{animation-delay:.19s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.27s;color:var(--ink);}
.word-anim .l5{animation-delay:.35s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.43s;color:var(--ink);}
.word-anim .l7{animation-delay:.51s;color:var(--cb-accent);}
.word-anim .l8{animation-delay:.59s;color:var(--ink);}
.word-anim .l9{animation-delay:.67s;color:var(--cb-2);}
.word-anim .l10{animation-delay:.75s;color:var(--ink);}
@keyframes acmFit{0%{opacity:0;transform:translateY(-9px) scale(.9);filter:blur(2px);}40%{opacity:.45;filter:blur(1px);}70%{opacity:1;transform:translateY(2px) scale(1.02);filter:blur(0);}88%{transform:translateY(-1px) scale(.995);}100%{opacity:1;transform:translateY(0) scale(1);filter:blur(0);}}
@media (max-width:640px){.hero-accomplish svg{width:156%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-accomplish *{animation:none!important;}.hero-accomplish .acm-chair{stroke-dashoffset:0;fill-opacity:.5;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="acm-band" aria-hidden="true"></div>
    <div class="hero-accomplish" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="acm-bench" d="M0 178H900"/>
        <path class="acm-bench thin" d="M0 192H900"/>
        <g class="acm-plank">
          <rect x="36" y="150" width="118" height="26" rx="2"/>
          <rect x="52" y="132" width="86" height="16" rx="2"/>
        </g>
        <g class="acm-plane">
          <path d="M60 132h74l-10-14H70z"/>
          <path d="M96 118v-12" stroke-linecap="round"/>
        </g>
        <path class="acm-shave" d="M126 116q10 8 6 18"/>
        <path class="acm-shave b" d="M138 112q12 10 8 22"/>
        <g class="acm-dust"><circle cx="176" cy="168" r="1.8"/><circle cx="196" cy="172" r="1.4"/><circle cx="212" cy="166" r="1.6"/></g>
        <g class="acm-chair">
          <path d="M706 176v-56q0-8 8-8h24"/>
          <path d="M706 138h84q6 0 6 6v32"/>
          <path d="M796 176v-38"/>
          <path d="M714 176l-8-38h44l6 38"/>
          <path d="M752 176l6-38h36l-8 38"/>
        </g>
        <g class="acm-slat">
          <path d="M714 102v36M726 102v36M738 102v36M750 102v36"/>
          <path d="M712 176h96"/>
        </g>
        <path class="acm-bench thin" d="M700 178h196" style="opacity:.2"/>
        <g class="acm-dust"><circle cx="292" cy="180" r="1.6"/><circle cx="330" cy="184" r="1.4"/><circle cx="376" cy="180" r="1.8"/><circle cx="614" cy="182" r="1.5"/></g>
      </svg>
    </div>`,
  mirror: false
};
