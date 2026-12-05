'use strict';
/* 眉头：attach —— 左边一块打了孔的零件板，一颗螺栓正对上去，右边一把扳手等着拧紧，
   板与螺栓之间一条虚线对位。单主体（一次装配动作），不镜像。
   字母动画：字母先偏开，再「咔」一声卡进位置。 */
module.exports = {
  css: `
.atc-band{position:absolute;top:0;left:0;right:0;height:14px;z-index:3;pointer-events:none;border-bottom:2px solid var(--cb-accent);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 2px,transparent 2px 8px,var(--cb-3) 8px 9px,transparent 9px 20px);opacity:.55;}
.hero-attach{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-attach svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.92;}
.hero-attach .atc-plate{fill:var(--cb-accent);fill-opacity:.2;stroke:var(--cb-accent);stroke-width:2.6;stroke-linejoin:round;}
.hero-attach .atc-hole{fill:var(--paper,#fff);fill-opacity:.7;stroke:var(--cb-accent);stroke-width:1.6;}
.hero-attach .atc-bolt{fill:none;stroke:var(--cb-2);stroke-width:2.6;stroke-linecap:round;transform-box:fill-box;transform-origin:center;animation:atcTurn 4.4s ease-in-out infinite;}
.hero-attach .atc-nut{fill:var(--cb-2);fill-opacity:.5;stroke:var(--cb-2);stroke-width:1.8;transform-box:fill-box;transform-origin:center;animation:atcTurn 4.4s ease-in-out infinite;}
.hero-attach .atc-boltbig{fill:var(--cb-2);fill-opacity:.35;stroke:var(--cb-2);stroke-width:2.4;stroke-linejoin:round;transform-box:fill-box;transform-origin:center;animation:atcTurn 4.4s ease-in-out infinite;}
.hero-attach .atc-thread{fill:none;stroke:var(--cb-2);stroke-width:2;stroke-linecap:round;opacity:.75;}
.hero-attach .atc-spin{fill:none;stroke:var(--cb-accent);stroke-width:2.6;stroke-linecap:round;opacity:.7;transform-box:fill-box;transform-origin:center;animation:atcTurn 4.4s ease-in-out infinite;}
.hero-attach .atc-head{fill:var(--cb-accent);opacity:.9;}
.hero-attach .atc-path{fill:none;stroke:var(--cb-2);stroke-width:1.8;stroke-dasharray:6 8;opacity:.55;animation:atcPath 3.6s linear infinite;}
.hero-attach .atc-bench{fill:none;stroke:var(--cb-accent);stroke-width:1.6;opacity:.25;}
.hero-attach .atc-mark{fill:none;stroke:var(--cb-accent);stroke-width:1.4;opacity:.35;}
@keyframes atcTurn{0%,60%,100%{transform:rotate(0);}20%{transform:rotate(38deg);}40%{transform:rotate(-14deg);}}
@keyframes atcWrench{0%,55%,100%{transform:rotate(0);}20%{transform:rotate(-24deg);}40%{transform:rotate(8deg);}}
@keyframes atcPath{to{stroke-dashoffset:-56;}}
/* —— 专属字母动画：先错开一点，再迅速卡进槽位，除最后一下微颤外不再动 —— */
.word-anim .letter{opacity:0;animation:atcSnap .95s cubic-bezier(.34,1.28,.5,1) forwards;}
.word-anim .l1{animation-delay:.02s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.11s;color:var(--ink);}
.word-anim .l3{animation-delay:.20s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.29s;color:var(--ink);}
.word-anim .l5{animation-delay:.38s;color:var(--ink);}
.word-anim .l6{animation-delay:.47s;color:var(--cb-3);}
@keyframes atcSnap{0%{opacity:0;transform:translate(16px,-10px) rotate(3deg);}58%{opacity:1;transform:translate(-2.5px,1.5px) rotate(-.8deg);}76%{transform:translate(1.2px,-.6px) rotate(.3deg);}88%{transform:translate(-.4px,.2px);}100%{opacity:1;transform:translate(0,0) rotate(0);}}
@media (max-width:640px){.hero-attach svg{width:158%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-attach *{animation:none!important;}.hero-attach .atc-path{stroke-dasharray:none;opacity:.4;}.hero-attach .atc-bolt,.hero-attach .atc-nut,.hero-attach .atc-wrench{transform:none;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="atc-band" aria-hidden="true"></div>
    <div class="hero-attach" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="atc-bench" d="M0 188H900"/>
        <g class="atc-plate">
          <path d="M46 116h104v58H46z"/>
        </g>
        <circle class="atc-hole" cx="76" cy="145" r="7"/>
        <circle class="atc-hole" cx="120" cy="145" r="7"/>
        <path class="atc-mark" d="M56 132h84M56 160h84"/>
        <g class="atc-nut"><path d="M120 137h14v16h-14z"/></g>
        <path class="atc-bolt" d="M127 137v-16M120 121h14"/>
        <path class="atc-path" d="M146 145H430"/>
        <g class="atc-boltbig">
          <path d="M798 92l16-9 16 9v18l-16 9-16-9z"/>
        </g>
        <path class="atc-thread" d="M804 120v54M814 120v54M824 120v54"/>
        <path class="atc-spin" d="M766 104a30 30 0 1 0 14-22"/>
        <path class="atc-head" d="M776 82l8-3-3 9z"/>
        <g class="atc-bench" style="opacity:.18"><path d="M470 194h80M590 194h80M710 194h80"/></g>
      </svg>
    </div>`,
  mirror: false
};
