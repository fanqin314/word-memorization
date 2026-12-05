'use strict';
/* 眉头：argue —— band 皮肤（顶部已有自带色条，不再另加）。左右两个小人隔桌对峙：
   左边一个抬手指着，右边一个抱臂往后靠；中间一道来回交锋的折线，脚下一张棋盘格。
   对峙天然成对，但两方姿态要分左右（一方指、一方抱臂），故不镜像。
   字母动画：字母左右交替朝对面顶过去，谁也不让谁。 */
module.exports = {
  css: `
.hero-argue{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-argue svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.94;}
.hero-argue .ag-pawn{fill:var(--cb-accent);fill-opacity:.28;stroke:var(--cb-accent);stroke-width:2.4;}
.hero-argue .ag-pawn.r{fill:var(--cb-2);fill-opacity:.3;stroke:var(--cb-2);}
.hero-argue .ag-arm{fill:none;stroke:var(--cb-accent);stroke-width:2.6;stroke-linecap:round;transform-box:fill-box;transform-origin:0% 50%;animation:agJab 2.8s ease-in-out infinite;}
.hero-argue .ag-fold{fill:none;stroke:var(--cb-2);stroke-width:2.4;stroke-linecap:round;}
.hero-argue .ag-clash{fill:none;stroke:var(--cb-3);stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round;opacity:.8;animation:agFlash 3.2s ease-in-out infinite;}
.hero-argue .ag-board{fill:none;stroke:var(--cb-2);stroke-width:1.6;opacity:.4;}
.hero-argue .ag-tick{fill:none;stroke:var(--cb-accent);stroke-width:1.6;stroke-linecap:round;opacity:.35;}
.hero-argue .ag-spark{fill:var(--cb-3);opacity:.65;animation:agSpark 2.4s ease-in-out infinite;}
@keyframes agJab{0%,100%{transform:rotate(0);}40%{transform:rotate(-13deg);}70%{transform:rotate(-4deg);}}
@keyframes agFlash{0%,100%{opacity:.35;transform:scaleX(1);}50%{opacity:.9;transform:scaleX(1.06);}}
@keyframes agSpark{0%,100%{opacity:.2;}50%{opacity:.9;}}
/* —— 专属字母动画：左一个右一个朝对面顶过去，顶完各自站定 —— */
.word-anim .letter{opacity:0;animation:agClashL 1.05s cubic-bezier(.3,1.25,.46,1) forwards;}
.word-anim .l1{animation-delay:.02s;color:var(--cb-accent);animation-name:agClashL;}
.word-anim .l2{animation-delay:.11s;color:var(--ink);animation-name:agClashR;}
.word-anim .l3{animation-delay:.20s;color:var(--ink);animation-name:agClashL;}
.word-anim .l4{animation-delay:.29s;color:var(--cb-3);animation-name:agClashR;}
.word-anim .l5{animation-delay:.38s;color:var(--ink);animation-name:agClashL;}
@keyframes agClashL{0%{opacity:0;transform:translateX(30px) rotate(5deg);}50%{opacity:.92;transform:translateX(-4px) rotate(-2deg);}74%{transform:translateX(2px) rotate(.8deg);}88%{transform:translateX(-.8px);}100%{opacity:1;transform:translateX(0) rotate(0);}}
@keyframes agClashR{0%{opacity:0;transform:translateX(-30px) rotate(-5deg);}50%{opacity:.92;transform:translateX(4px) rotate(2deg);}74%{transform:translateX(-2px) rotate(-.8deg);}88%{transform:translateX(.8px);}100%{opacity:1;transform:translateX(0) rotate(0);}}
@media (max-width:640px){.hero-argue svg{width:158%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-argue *{animation:none!important;}.hero-argue .ag-clash{opacity:.6;}.hero-argue .ag-arm{transform:none;}.hero-argue .ag-spark{opacity:.5;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="hero-argue" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ag-board" d="M0 190H900"/>
        <g class="ag-tick"><path d="M0 198h120M160 198h120M320 198h120M480 198h120M640 198h120M800 198h100"/></g>
        <g class="ag-pawn">
          <circle cx="108" cy="78" r="14"/>
          <path d="M88 190v-68q0-16 20-16t20 16v68z"/>
        </g>
        <path class="ag-arm" d="M124 118l30 10M124 118l30 10"/>
        <path class="ag-arm" d="M126 116l34 12"/>
        <g class="ag-pawn r">
          <circle cx="792" cy="80" r="14"/>
          <path d="M772 190v-66q0-16 20-16t20 16v66z"/>
        </g>
        <path class="ag-fold" d="M764 130l28 8M764 138l28-8"/>
        <path class="ag-clash" d="M400 118l16-16 7 15 15-21 7 17 15-13 8 14 14-10"/>
        <circle class="ag-spark" cx="452" cy="78" r="2.4"/>
        <circle class="ag-spark" cx="478" cy="96" r="1.8" style="animation-delay:-1.2s"/>
        <g class="ag-tick" style="opacity:.22"><path d="M320 190v-8M400 190v-5M480 190v-8M560 190v-5"/></g>
      </svg>
    </div>`,
  mirror: false
};
