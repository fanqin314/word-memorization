'use strict';
/* 眉头：distinguish —— 左右各一片叶子，一片叶脉疏、一片叶脉密，中间一条竖直对照线。
   字母动画：奇数字母从左边来、偶数字母从右边来，两两并到一起对照。 */
module.exports = {
  css: `
.di-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-distinguish{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-distinguish svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.9;}
.hero-distinguish .di-soil{fill:none;stroke:currentColor;stroke-width:1.3;opacity:.2;}
.hero-distinguish .di-blade{fill:var(--cb-accent-soft);fill-opacity:.5;stroke:var(--cb-accent);stroke-width:2.2;}
.hero-distinguish .di-blade.b{fill:var(--cb-2-soft);fill-opacity:.45;stroke:var(--cb-2);}
.hero-distinguish .di-vein{fill:none;stroke:var(--cb-accent);stroke-width:1.5;opacity:.6;}
.hero-distinguish .di-vein.b{stroke:var(--cb-2);opacity:.7;}
.hero-distinguish .di-divide{fill:none;stroke:var(--cb-3);stroke-width:1.4;stroke-dasharray:5 9;opacity:.4;animation:diDivide 6s linear infinite;}
.hero-distinguish .di-node{fill:var(--cb-3);fill-opacity:.3;stroke:var(--cb-3);stroke-width:1.4;opacity:.6;}
.hero-distinguish .di-tip{fill:none;stroke:var(--cb-accent);stroke-width:1.6;stroke-linecap:round;opacity:.45;}
.hero-distinguish .di-tip.b{stroke:var(--cb-2);}
@keyframes diDivide{to{stroke-dashoffset:-56;}}
/* —— 专属字母动画：奇左偶右，两两并到一处对照 —— */
.word-anim .letter{opacity:0;animation-duration:1s;animation-timing-function:cubic-bezier(.25,.9,.3,1.12);animation-fill-mode:forwards;}
.word-anim .l1{animation-name:diLeft;animation-delay:.02s;color:var(--cb-accent);}
.word-anim .l2{animation-name:diRight;animation-delay:.08s;color:var(--cb-2);}
.word-anim .l3{animation-name:diLeft;animation-delay:.14s;color:var(--ink);}
.word-anim .l4{animation-name:diRight;animation-delay:.20s;color:var(--cb-2);}
.word-anim .l5{animation-name:diLeft;animation-delay:.26s;color:var(--cb-accent);}
.word-anim .l6{animation-name:diRight;animation-delay:.32s;color:var(--ink);}
.word-anim .l7{animation-name:diLeft;animation-delay:.38s;color:var(--cb-3);}
.word-anim .l8{animation-name:diRight;animation-delay:.44s;color:var(--ink);}
.word-anim .l9{animation-name:diLeft;animation-delay:.50s;color:var(--cb-accent);}
.word-anim .l10{animation-name:diRight;animation-delay:.56s;color:var(--cb-2);}
.word-anim .l11{animation-name:diLeft;animation-delay:.62s;color:var(--ink);}
@keyframes diLeft{0%{opacity:0;transform:translateX(-30px) scale(.84);filter:blur(5px);}62%{opacity:1;transform:translateX(2px) scale(1.04);filter:blur(0);}100%{opacity:1;transform:translateX(0) scale(1);}}
@keyframes diRight{0%{opacity:0;transform:translateX(30px) scale(.84);filter:blur(5px);}62%{opacity:1;transform:translateX(-2px) scale(1.04);filter:blur(0);}100%{opacity:1;transform:translateX(0) scale(1);}}
@media (max-width:640px){.hero-distinguish svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-distinguish *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="di-band" aria-hidden="true"></div>
    <div class="hero-distinguish" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="di-divide" d="M450 6V184"/>
        <path class="di-soil" d="M0 186H900"/>
        <g class="di-blade">
          <path d="M132 182C96 152 88 108 132 74C176 108 168 152 132 182Z"/>
        </g>
        <g class="di-vein"><path d="M132 182V82"/><path d="M132 150Q112 136 104 118"/><path d="M132 120Q152 108 158 90"/></g>
        <g class="di-blade b">
          <path d="M792 182C756 152 748 108 792 74C836 108 828 152 792 182Z"/>
        </g>
        <g class="di-vein b">
          <path d="M792 182V82"/>
          <path d="M792 160Q775 150 769 138"/><path d="M792 148Q809 138 815 126"/>
          <path d="M792 130Q775 120 769 108"/><path d="M792 118Q809 108 815 96"/>
          <path d="M792 100Q778 92 773 82"/><path d="M792 90Q806 82 811 74"/>
        </g>
        <g class="di-node"><circle cx="132" cy="62" r="5"/><circle cx="792" cy="62" r="5"/></g>
        <g class="di-tip"><path d="M214 96l22-6M214 104l22 6"/></g>
        <g class="di-tip b"><path d="M710 96l-22-6M710 104l-22 6"/></g>
        <path class="di-soil" d="M40 194H860" style="opacity:.1"/>
      </svg>
    </div>`,
  mirror: false
};
