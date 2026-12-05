'use strict';
/* 眉头：negotiate —— 左侧一人摊手开条件，右侧一人托腮听，中间桌面横贯：
   文件夹、计算器小格、一支来回走的双向箭头。字母动画：每个字母先右后左摆一摆，才落定。 */
module.exports = {
  css: `
.ng-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-negotiate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-negotiate svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.9;}
.hero-negotiate .ng-table{fill:none;stroke:currentColor;stroke-width:1.4;opacity:.22;}
.hero-negotiate .ng-seat{fill:var(--cb-3-soft);fill-opacity:.5;stroke:var(--cb-3);stroke-width:1.8;opacity:.7;}
.hero-negotiate .ng-body{fill:var(--cb-accent-soft);fill-opacity:.85;stroke:var(--cb-accent);stroke-width:2.4;}
.hero-negotiate .ng-body.b{fill:var(--cb-2-soft);stroke:var(--cb-2);}
.hero-negotiate .ng-doc{fill:#FFFDF6;fill-opacity:.55;stroke:currentColor;stroke-width:1.4;opacity:.35;}
.hero-negotiate .ng-line{fill:none;stroke:var(--cb-3);stroke-width:1.2;opacity:.45;}
.hero-negotiate .ng-swap{fill:none;stroke:var(--cb-accent);stroke-width:1.8;stroke-dasharray:5 7;opacity:.6;animation:ngSwap 4.6s linear infinite;}
.hero-negotiate .ng-head{fill:var(--cb-accent);fill-opacity:.75;}
.hero-negotiate .ng-head.b{fill:var(--cb-2);}
.hero-negotiate .ng-body circle{transform-box:fill-box;transform-origin:50% 90%;animation:ngNod 4.4s ease-in-out infinite;}
.hero-negotiate .ng-body.b circle{animation-delay:-2.2s;}
.hero-negotiate .ng-sign{fill:none;stroke:var(--cb-accent);stroke-width:1.8;stroke-linecap:round;stroke-dasharray:64;stroke-dashoffset:64;opacity:.75;animation:ngSign 5.6s ease-in-out infinite;}
@keyframes ngNod{0%,100%{transform:translateY(0) rotate(0);}50%{transform:translateY(2px) rotate(-1.5deg);}}
@keyframes ngSign{0%{stroke-dashoffset:64;}45%,70%{stroke-dashoffset:0;}100%{stroke-dashoffset:-64;}}
@keyframes ngSwap{to{stroke-dashoffset:-48;}}
/* —— 专属字母动画：先右后左摆一摆，谈拢才落定 —— */
.word-anim .letter{opacity:0;animation:ngBargain 1.15s cubic-bezier(.3,.85,.35,1) forwards;}
.word-anim .l1{animation-delay:.04s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.11s;color:var(--ink);}
.word-anim .l3{animation-delay:.18s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.25s;color:var(--ink);}
.word-anim .l5{animation-delay:.32s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.39s;color:var(--ink);}
.word-anim .l7{animation-delay:.46s;color:var(--cb-accent);}
.word-anim .l8{animation-delay:.53s;color:var(--ink);}
.word-anim .l9{animation-delay:.60s;color:var(--cb-2);}
@keyframes ngBargain{0%{opacity:0;transform:translateX(16px) scale(.9);filter:blur(4px);}32%{opacity:1;filter:blur(0);transform:translateX(-10px) scale(1.02);}58%{transform:translateX(6px) scale(1);}80%{transform:translateX(-2px);}100%{opacity:1;transform:translateX(0) scale(1);}}
@media (max-width:640px){.hero-negotiate svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-negotiate *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="ng-band" aria-hidden="true"></div>
    <div class="hero-negotiate" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <g class="ng-body">
          <circle cx="106" cy="84" r="14"/>
          <path d="M86 170v-44q0-18 20-18t20 18v44"/>
          <path d="M126 130l20 12"/>
        </g>
        <g class="ng-body b">
          <circle cx="792" cy="86" r="14"/>
          <path d="M772 170v-42q0-18 20-18t20 18v42"/>
          <path d="M816 116q12-6 12-18"/>
        </g>
        <path class="ng-table" d="M0 186H900" style="stroke-width:2.8;opacity:.46"/>
        <g class="ng-doc"><rect x="150" y="152" width="88" height="34" rx="3"/><path d="M194 152v34" style="stroke:currentColor;stroke-width:1.6;opacity:.25"/></g>
        <g class="ng-line"><path d="M160 164h24M160 172h30M160 180h16M204 164h24M204 172h26M204 180h14"/></g>
        <path class="ng-sign" d="M198 176q6-7 11 0t10-1t9-5"/>
        <g class="ng-doc"><rect x="626" y="154" width="70" height="32" rx="3"/></g>
        <g class="ng-line"><path d="M634 162h36M634 170h12M652 170h12M670 170h16M634 178h36"/></g>
        <path class="ng-table" d="M0 196H900" style="opacity:.12"/>
      </svg>
    </div>`,
  mirror: false
};
