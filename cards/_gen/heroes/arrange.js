'use strict';
/* 眉头：arrange —— 一条长桌横贯全宽，左侧摆好一套餐具（椅子、盘、刀叉、杯、瓶花），
   桌沿下一条对齐虚线。餐具成对摆放才自然，镜像。字母动画：字母从散乱排成一行。 */
module.exports = {
  css: `
.ar-band{position:absolute;top:0;left:0;right:0;height:14px;z-index:3;pointer-events:none;border-bottom:2px solid var(--cb-accent);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 2px,transparent 2px 16px),repeating-linear-gradient(90deg,var(--cb-2) 0 2px,transparent 2px 16px);background-position:0 4px,8px 9px;background-size:100% 2px,100% 1px;opacity:.5;}
.hero-arrange{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-arrange svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.92;}
.hero-arrange .ar-table{fill:none;stroke:var(--cb-accent);stroke-width:2.8;opacity:.85;}
.hero-arrange .ar-table.thin{stroke-width:1.4;opacity:.35;}
.hero-arrange .ar-plate{fill:var(--cb-2-soft);fill-opacity:.6;stroke:var(--cb-2);stroke-width:2;}
.hero-arrange .ar-cut{fill:none;stroke:var(--cb-accent);stroke-width:2;stroke-linecap:round;opacity:.7;}
.hero-arrange .ar-glass{fill:var(--cb-2-soft);fill-opacity:.5;stroke:var(--cb-accent);stroke-width:1.8;}
.hero-arrange .ar-chair{fill:none;stroke:var(--cb-3);stroke-width:2.2;stroke-linejoin:round;opacity:.6;}
.hero-arrange .ar-vase{fill:var(--cb-accent);fill-opacity:.3;stroke:var(--cb-accent);stroke-width:1.8;transform-box:fill-box;transform-origin:50% 100%;animation:arVase 5.6s ease-in-out infinite;}
.hero-arrange .ar-flower{fill:var(--cb-3);fill-opacity:.55;stroke:var(--cb-3);stroke-width:1.4;}
.hero-arrange .ar-guide{fill:none;stroke:var(--cb-accent);stroke-width:1.5;stroke-dasharray:7 9;opacity:.42;animation:arGuide 4.2s linear infinite;}
.hero-arrange .ar-tick{fill:none;stroke:var(--cb-accent);stroke-width:1.6;stroke-linecap:round;opacity:.4;}
@keyframes arVase{0%,100%{transform:rotate(-1.2deg);}50%{transform:rotate(1.4deg);}}
@keyframes arGuide{to{stroke-dashoffset:-64;}}
/* —— 专属字母动画：先歪斜散乱，再逐个排齐到同一基线 —— */
.word-anim .letter{opacity:0;animation:arLine 1.05s cubic-bezier(.32,1.12,.5,1) forwards;}
.word-anim .l1{animation-delay:.02s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.10s;color:var(--ink);}
.word-anim .l3{animation-delay:.18s;color:var(--cb-3);}
.word-anim .l4{animation-delay:.26s;color:var(--ink);}
.word-anim .l5{animation-delay:.34s;color:var(--cb-2);}
.word-anim .l6{animation-delay:.42s;color:var(--ink);}
.word-anim .l7{animation-delay:.50s;color:var(--cb-accent);}
@keyframes arLine{0%{opacity:0;transform:translateY(20px) rotate(6deg);}46%{opacity:.8;transform:translateY(-4px) rotate(-1.8deg);}72%{transform:translateY(2px) rotate(.6deg);}88%{transform:translateY(-.6px) rotate(-.15deg);}100%{opacity:1;transform:translateY(0) rotate(0);}}
@media (max-width:640px){.hero-arrange svg{width:158%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-arrange *{animation:none!important;}.hero-arrange .ar-guide{stroke-dasharray:none;opacity:.3;}.hero-arrange .ar-vase{opacity:1;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="ar-band" aria-hidden="true"></div>
    <div class="hero-arrange" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ar-table" d="M0 176H900"/>
        <path class="ar-table thin" d="M0 186H900"/>
        <g class="ar-chair"><path d="M20 176v-44q0-7 7-7h32"/><path d="M59 176v-20H22"/></g>
        <g class="ar-plate"><ellipse cx="112" cy="172" rx="36" ry="9"/><ellipse cx="112" cy="167" rx="23" ry="4.5"/></g>
        <path class="ar-cut" d="M58 158v16M53 158v7M63 158v7"/>
        <path class="ar-cut" d="M166 156v18"/>
        <g class="ar-glass"><path d="M196 148h17l-3 24h-11z"/></g>
        <g class="ar-vase"><path d="M120 132h22l-4 34h-14z"/><path d="M131 132v-14"/></g>
        <circle class="ar-flower" cx="126" cy="112" r="5"/>
        <circle class="ar-flower" cx="136" cy="108" r="4"/>
        <circle class="ar-flower" cx="131" cy="118" r="3.5"/>
        <path class="ar-guide" d="M212 192H690"/>
        <g class="ar-tick"><path d="M258 192v-7M330 192v-4M402 192v-7M474 192v-4M546 192v-7M618 192v-4"/></g>
      </svg>
    </div>`,
  mirror: true
};
