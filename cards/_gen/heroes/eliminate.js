'use strict';
/* 眉头：eliminate —— 名单上有名字被划掉，人被请出门槛，门外空出一格。
   字母动画：字母从下往上被「揭」出来（裁切揭示），像从名单里一个个被确认保留。 */
module.exports = {
  css: `
.el-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-eliminate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-eliminate svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.85;}
.hero-eliminate .el-gate{fill:none;stroke:var(--cb-accent);stroke-width:2.6;stroke-linecap:round;opacity:.72;}
.hero-eliminate .el-gate.thin{stroke-width:1.2;opacity:.4;}
.hero-eliminate .el-name{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;opacity:.34;}
.hero-eliminate .el-name.keep{stroke:var(--cb-3);opacity:.55;}
.hero-eliminate .el-cut{fill:none;stroke:var(--cb-accent);stroke-width:2.6;stroke-linecap:round;animation:elFlash 3.6s ease-in-out infinite;}
.hero-eliminate .el-hole{fill:none;stroke:var(--cb-accent);stroke-width:1.4;stroke-dasharray:5 6;opacity:.5;}
.hero-eliminate .el-out{transform-box:fill-box;transform-origin:center;animation:elLeave 4.6s ease-in-out infinite;}
.hero-eliminate .el-out circle{fill:var(--cb-accent);fill-opacity:.34;stroke:var(--cb-accent);stroke-width:1.8;}
.hero-eliminate .el-base{fill:none;stroke:currentColor;stroke-width:1.1;opacity:.22;}
.hero-eliminate .el-far{fill:none;stroke:var(--cb-3);stroke-width:1.4;stroke-linecap:round;opacity:.3;}
@keyframes elFlash{0%,55%,100%{opacity:.85;}70%{opacity:.25;}}
@keyframes elLeave{0%,20%{transform:translate(0,0);opacity:.9;}62%{transform:translate(64px,10px);opacity:.45;}90%,100%{transform:translate(84px,14px);opacity:0;}}
/* —— 专属字母动画：从下往上裁切揭示 —— */
.word-anim .letter{opacity:0;animation:elWipe .8s cubic-bezier(.3,.85,.35,1) forwards;clip-path:inset(100% 0 0 0);}
.word-anim .l1{animation-delay:.06s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.14s;color:var(--ink);}
.word-anim .l3{animation-delay:.22s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.30s;color:var(--ink);}
.word-anim .l5{animation-delay:.38s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.46s;color:var(--ink);}
.word-anim .l7{animation-delay:.54s;color:var(--cb-accent);}
.word-anim .l8{animation-delay:.62s;color:var(--cb-2);}
.word-anim .l9{animation-delay:.70s;color:var(--cb-3);}
@keyframes elWipe{0%{opacity:0;clip-path:inset(100% 0 0 0);transform:translateY(6px);}55%{opacity:1;}100%{opacity:1;clip-path:inset(0 0 0 0);transform:translateY(0);}}
@media (max-width:640px){.hero-eliminate svg{width:148%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-eliminate *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;clip-path:none;}}
`,
  html: `    <div class="el-band" aria-hidden="true"></div>
    <div class="hero-eliminate" aria-hidden="true">
      <svg viewBox="0 0 900 190" preserveAspectRatio="none" role="presentation">
        <path class="el-base" d="M0 182H900"/>
        <path class="el-gate" d="M190 44V180"/>
        <path class="el-gate thin" d="M200 44V180"/>
        <path class="el-name keep" d="M52 60h108"/>
        <circle class="el-name keep" cx="40" cy="60" r="4"/>
        <path class="el-name" d="M52 88h108"/>
        <circle class="el-name" cx="40" cy="88" r="4"/>
        <path class="el-name keep" d="M52 116h108"/>
        <circle class="el-name keep" cx="40" cy="116" r="4"/>
        <path class="el-cut" d="M48 80l18 16M66 80l-18 16"/>
        <path class="el-cut" d="M134 80l14 16M148 80l-14 16" style="stroke:var(--cb-2);opacity:.5"/>
        <path class="el-hole" d="M256 148h62v30h-62z"/>
        <g class="el-out">
          <circle cx="214" cy="118" r="11"/>
          <path d="M214 129v24M214 136l-11 9M214 136l11 9M214 153l-9 14M214 153l9 14" fill="none" stroke="var(--cb-accent)" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <path class="el-cut" d="M300 138h34M300 118h22" style="stroke:var(--cb-3);opacity:.4;animation:none"/>
        <path class="el-far" d="M700 52h96M700 76h64M700 100h84M760 124h36"/>
        <path class="el-name keep" d="M688 46l6 7 12-14M688 70l6 7 12-14M688 94l6 7 12-14" style="stroke-width:2.2"/>
        <path class="el-base" d="M320 60H540M320 84H500M320 108H470"/>
        <path class="el-hole" d="M340 148h42v30h-42z" style="opacity:.34"/>
        <path class="el-hole" d="M586 148h42v30h-42z" style="opacity:.26"/>
        <path class="el-hole" d="M764 148h42v30h-42z" style="opacity:.18"/>
      </svg>
    </div>`,
  mirror: false
};
