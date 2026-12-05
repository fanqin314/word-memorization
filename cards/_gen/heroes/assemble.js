'use strict';
/* 眉头：assemble —— 左边零件与螺丝散着，右边书架立起来，一条虚线把零件送过去。
   字母动画：每个字母像零件被「咔哒」按进卡槽，从上方落下、回弹落位。 */
module.exports = {
  css: `
.as-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-assemble{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-assemble svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.9;}
.hero-assemble .as-floor{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.2;}
.hero-assemble .as-track{fill:none;stroke:var(--cb-accent);stroke-width:1.6;stroke-dasharray:4 9;opacity:.42;animation:asTrack 5s linear infinite;}
.hero-assemble .as-part{fill:var(--cb-3-soft);stroke:var(--cb-3);stroke-width:1.8;}
.hero-assemble .as-part.b{fill:var(--cb-accent-soft);stroke:var(--cb-accent);}
.hero-assemble .as-screw{fill:var(--cb-2);fill-opacity:.5;stroke:var(--cb-2);stroke-width:1;}
.hero-assemble .as-shelf{fill:var(--cb-2-soft);stroke:var(--cb-accent);stroke-width:2.4;opacity:.9;}
.hero-assemble .as-slot{fill:var(--cb-accent);fill-opacity:.55;}
.hero-assemble .as-tick{fill:none;stroke:var(--cb-accent);stroke-width:1.5;stroke-linecap:round;opacity:.45;}
@keyframes asTrack{to{stroke-dashoffset:-78;}}
/* —— 专属字母动画：零件落下 → 回弹 → 落位 —— */
.word-anim .letter{opacity:0;animation:asSnap .9s cubic-bezier(.34,1.56,.64,1) forwards;}
.word-anim .l1{animation-delay:.04s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.12s;color:var(--ink);}
.word-anim .l3{animation-delay:.20s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.28s;color:var(--ink);}
.word-anim .l5{animation-delay:.36s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.44s;color:var(--ink);}
.word-anim .l7{animation-delay:.52s;color:var(--cb-accent);}
.word-anim .l8{animation-delay:.60s;color:var(--ink);}
@keyframes asSnap{0%{opacity:0;transform:translateY(-20px) rotate(-5deg) scale(1.24);}55%{opacity:1;transform:translateY(4px) rotate(1.5deg) scale(.97);}78%{transform:translateY(-1px) rotate(-.5deg) scale(1.02);}100%{opacity:1;transform:translateY(0) rotate(0) scale(1);}}
@media (max-width:640px){.hero-assemble svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-assemble *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="as-band" aria-hidden="true"></div>
    <div class="hero-assemble" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="as-floor" d="M0 188H900"/>
        <path class="as-track" d="M176 184H700"/>
        <g class="as-part"><rect x="52" y="150" width="96" height="13" rx="2"/></g>
        <g class="as-part b"><rect x="66" y="166" width="70" height="10" rx="2"/></g>
        <g class="as-part"><rect x="88" y="132" width="56" height="9" rx="2"/></g>
        <g class="as-screw"><circle cx="56" cy="112" r="3.2"/><circle cx="80" cy="120" r="3.2"/><circle cx="104" cy="108" r="3.2"/><circle cx="128" cy="118" r="3.2"/><circle cx="152" cy="106" r="3.2"/></g>
        <g class="as-tick"><path d="M150 160l-8-9M158 158l8-9"/></g>
        <g class="as-shelf">
          <rect x="726" y="66" width="13" height="122"/>
          <rect x="836" y="66" width="13" height="122"/>
          <rect x="739" y="94" width="97" height="9"/>
          <rect x="739" y="140" width="97" height="9"/>
          <rect x="739" y="66" width="97" height="8"/>
        </g>
        <g class="as-slot"><circle cx="732" cy="114" r="2.6"/><circle cx="732" cy="130" r="2.6"/><circle cx="732" cy="162" r="2.6"/><circle cx="842" cy="114" r="2.6"/><circle cx="842" cy="130" r="2.6"/><circle cx="842" cy="162" r="2.6"/></g>
        <g class="as-tick"><path d="M700 120l-14-8M700 134l-14 8"/></g>
        <path class="as-floor" d="M0 196H900" style="opacity:.1"/>
      </svg>
    </div>`,
  mirror: false
};
