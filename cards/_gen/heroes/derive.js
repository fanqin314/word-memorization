'use strict';
/* 眉头：derive —— 主河道横贯画面，一条支渠向左下引水灌进田垄。
   字母动画：字母像水流一样从左上游斜着淌进来，带一道残影与轻微侧倾。 */
module.exports = {
  css: `
.dv-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-derive{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-derive svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.85;}
.hero-derive .dv-bank{fill:none;stroke:var(--cb-accent);stroke-width:2;stroke-linecap:round;opacity:.62;}
.hero-derive .dv-flow{fill:none;stroke:var(--cb-accent);stroke-width:1.6;stroke-dasharray:12 16;opacity:.45;animation:dvRun 4s linear infinite;}
.hero-derive .dv-cut{fill:none;stroke:var(--cb-accent);stroke-width:2.2;stroke-linecap:round;opacity:.7;}
.hero-derive .dv-field{fill:none;stroke:var(--cb-2);stroke-width:1.4;stroke-dasharray:6 7;opacity:.5;}
.hero-derive .dv-source{fill:var(--cb-3);fill-opacity:.24;stroke:var(--cb-3);stroke-width:1.6;}
.hero-derive .dv-spark{fill:var(--cb-2);fill-opacity:.5;stroke:none;}
.hero-derive .dv-far{fill:none;stroke:currentColor;stroke-width:1.2;stroke-dasharray:4 8;opacity:.22;}
@keyframes dvRun{to{stroke-dashoffset:-140;}}
/* —— 专属字母动画：从上游斜着淌进来 —— */
.word-anim .letter{opacity:0;animation:dvFlow .95s cubic-bezier(.22,.86,.34,1) forwards;}
.word-anim .l1{animation-delay:.05s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.16s;color:var(--ink);}
.word-anim .l3{animation-delay:.27s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.38s;color:var(--cb-3);}
.word-anim .l5{animation-delay:.49s;color:var(--cb-accent);}
.word-anim .l6{animation-delay:.60s;color:var(--ink);}
@keyframes dvFlow{0%{opacity:0;transform:translate(-20px,-12px) skewX(-12deg) scaleY(.86);filter:blur(4px);}64%{opacity:1;transform:translate(5px,3px) skewX(3deg) scaleY(1.03);filter:blur(0);}100%{opacity:1;transform:translate(0,0) skewX(0) scaleY(1);}}
@media (max-width:640px){.hero-derive svg{width:148%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-derive *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="dv-band" aria-hidden="true"></div>
    <div class="hero-derive" aria-hidden="true">
      <svg viewBox="0 0 900 190" preserveAspectRatio="none" role="presentation">
        <path class="dv-bank" d="M0 84q30-8 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0"/>
        <path class="dv-bank" d="M0 116q30 8 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0" style="opacity:.42"/>
        <path class="dv-flow" d="M0 100q30 6 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0"/>
        <path class="dv-cut" d="M262 106Q218 120 196 144T146 162"/>
        <path class="dv-flow" d="M262 108Q220 122 200 144T150 163" style="stroke:var(--cb-2);opacity:.55;animation-delay:-1.4s"/>
        <path class="dv-field" d="M52 168H176M52 178H176M52 186H150"/>
        <path class="dv-field" d="M56 158H186" style="stroke:var(--cb-accent);opacity:.4"/>
        <circle class="dv-source" cx="838" cy="100" r="9"/>
        <path class="dv-far" d="M838 78V52M838 122v26M812 100h-26M864 100h22"/>
        <path class="dv-far" d="M690 100q22-16 44 0t44 0"/>
        <path class="dv-far" d="M430 100q26 18 52 0t52 0t52 0"/>
        <circle class="dv-spark" cx="712" cy="86" r="2.6"/>
        <circle class="dv-spark" cx="600" cy="112" r="2.2" style="opacity:.35"/>
        <circle class="dv-spark" cx="366" cy="88" r="2.4" style="opacity:.4"/>
      </svg>
    </div>`,
  mirror: false
};
