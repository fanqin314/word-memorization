'use strict';
/* 眉头：illustrate —— 左边水壶往杯里注水，右边黑板上画着三个方块与一支箭头。
   字母动画：字母像水一样自上而下灌进格子里，每一滴都有轻微的压扁再回弹。 */
module.exports = {
  css: `
.il-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-illustrate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-illustrate svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.9;}
.hero-illustrate .il-table{fill:none;stroke:currentColor;stroke-width:1.3;opacity:.2;}
.hero-illustrate .il-pot{fill:var(--cb-2-soft);stroke:var(--cb-2);stroke-width:2.8;}
.hero-illustrate .il-stream{fill:none;stroke:var(--cb-2);stroke-width:3.4;stroke-linecap:round;stroke-dasharray:26 13;opacity:.72;animation:ilStream 1.5s linear infinite;}
.hero-illustrate .il-cup{fill:none;stroke:var(--cb-accent);stroke-width:2.6;opacity:.9;}
.hero-illustrate .il-fill{fill:var(--cb-2);fill-opacity:.24;stroke:none;}
.hero-illustrate .il-drop{fill:var(--cb-2);fill-opacity:.55;animation:ilDrop 2.6s ease-in infinite;}
.hero-illustrate .il-board{fill:var(--cb-3-soft);fill-opacity:.5;stroke:var(--cb-3);stroke-width:2.2;}
.hero-illustrate .il-cell{fill:none;stroke:var(--cb-accent);stroke-width:1.6;opacity:.6;}
.hero-illustrate .il-bar{fill:var(--cb-2);fill-opacity:.22;stroke:var(--cb-accent);stroke-width:1.8;}
.hero-illustrate .il-arrow{fill:none;stroke:var(--cb-2);stroke-width:1.6;stroke-dasharray:4 5;opacity:.65;}
.hero-illustrate .il-dot{fill:var(--ink);opacity:.1;}
@keyframes ilStream{to{stroke-dashoffset:-36;}}
@keyframes ilDrop{0%{opacity:0;transform:translateY(0);}20%{opacity:.6;}100%{opacity:0;transform:translateY(26px);}}
/* —— 专属字母动画：像水依次灌下、触底回弹 —— */
.word-anim .letter{opacity:0;animation:ilPour .88s cubic-bezier(.3,1.2,.5,1) forwards;}
.word-anim .l1{animation-delay:.02s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.11s;color:var(--ink);}
.word-anim .l3{animation-delay:.20s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.29s;color:var(--ink);}
.word-anim .l5{animation-delay:.38s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.47s;color:var(--ink);}
.word-anim .l7{animation-delay:.56s;color:var(--cb-accent);}
.word-anim .l8{animation-delay:.65s;color:var(--ink);}
.word-anim .l9{animation-delay:.74s;color:var(--cb-2);}
.word-anim .l10{animation-delay:.83s;color:var(--ink);}
@keyframes ilPour{0%{opacity:0;transform:translateY(-24px) scaleY(.5);filter:blur(5px);}62%{opacity:1;transform:translateY(3px) scaleY(1.08);filter:blur(0);}80%{transform:translateY(-1px) scaleY(.97);}100%{opacity:1;transform:translateY(0) scaleY(1);}}
@media (max-width:640px){.hero-illustrate svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-illustrate *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="il-band" aria-hidden="true"></div>
    <div class="hero-illustrate" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="il-table" d="M0 190H900"/>
        <g class="il-pot">
          <path d="M40 76h80v42a16 16 0 0 1-16 16H56a16 16 0 0 1-16-16z"/>
          <path d="M120 88h18l16-18"/>
          <path d="M40 92q-14 13 0 27" fill="none" stroke="var(--cb-2)" stroke-width="2.4"/>
        </g>
        <path class="il-stream" d="M148 78q8 26 4 48" style="opacity:.16"/>
        <path class="il-stream" d="M150 78q9 28 5 50" style="stroke-width:3.6"/>
        <g class="il-cup"><path d="M122 138h50l-6 52h-38z"/></g>
        <path class="il-fill" d="M126 164h42l-4 22h-34z"/>
        <circle class="il-drop" cx="186" cy="56" r="2.6"/>
        <circle class="il-drop" cx="200" cy="44" r="2.2" style="animation-delay:-1.1s"/>
        <circle class="il-drop" cx="214" cy="62" r="1.9" style="animation-delay:-1.9s"/>
        <rect class="il-board" x="686" y="66" width="176" height="126" rx="4"/>
        <g class="il-bar"><rect x="706" y="140" width="20" height="34"/><rect x="738" y="120" width="20" height="54"/><rect x="770" y="130" width="20" height="44"/></g>
        <path class="il-arrow" d="M716 132l32-16 32 12"/>
        <path class="il-arrow" d="M780 128q22-16 34-30"/>
        <circle class="il-arrow" cx="824" cy="92" r="13" style="stroke-width:1.8;stroke-dasharray:none;opacity:.75"/>
        <path class="il-cell" d="M802 160h46M802 174h30"/>
        <g class="il-dot"><circle cx="330" cy="60" r="1.8"/><circle cx="470" cy="42" r="1.8"/><circle cx="590" cy="58" r="1.8"/></g>
      </svg>
    </div>`,
  mirror: false
};
