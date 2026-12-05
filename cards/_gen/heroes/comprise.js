'use strict';
/* 眉头：comprise —— 敞口箱把零件一件件收进去，右下角摊开组成清单。
   字母动画：奇数位字母从上落、偶数位从下升，像零件分头归位，落定后轻弹一下。 */
module.exports = {
  css: `
.cm-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-comprise{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-comprise svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.85;}
.hero-comprise .cm-box{fill:var(--cb-accent);fill-opacity:.16;stroke:var(--cb-accent);stroke-width:2.2;stroke-linejoin:round;}
.hero-comprise .cm-rim{fill:none;stroke:var(--cb-accent);stroke-width:2.6;stroke-linecap:round;opacity:.85;}
.hero-comprise .cm-part{fill:var(--cb-2);fill-opacity:.34;stroke:var(--cb-2);stroke-width:1.8;stroke-linejoin:round;transform-box:fill-box;transform-origin:center;animation:cmDrop 4.2s cubic-bezier(.5,0,.6,1) infinite;}
.hero-comprise .cm-in{fill:var(--cb-2);fill-opacity:.26;stroke-width:1.6;stroke-linejoin:round;stroke:var(--cb-2);}
.hero-comprise .cm-gauge{fill:none;stroke:var(--cb-3);stroke-width:1.4;stroke-linecap:round;opacity:.45;}
.hero-comprise .cm-list{fill:none;stroke:currentColor;stroke-width:1.1;stroke-dasharray:3 9;opacity:.26;}
.hero-comprise .cm-cell{fill:var(--cb-2);fill-opacity:.12;stroke:var(--cb-2);stroke-width:1.4;opacity:.45;}
.hero-comprise .cm-knob{fill:var(--cb-3);fill-opacity:.3;stroke:var(--cb-3);stroke-width:1.4;opacity:.55;}
@keyframes cmDrop{0%{opacity:0;transform:translateY(-34px) scale(.9);}28%{opacity:1;}46%{opacity:1;transform:translateY(0) scale(1);}92%{opacity:1;transform:translateY(0) scale(1);}100%{opacity:0;transform:translateY(2px) scale(.96);}}
/* —— 专属字母动画：奇上落、偶下升，归位后轻弹 —— */
.word-anim .letter{opacity:0;animation-duration:.85s;animation-timing-function:cubic-bezier(.25,.9,.35,1.2);animation-fill-mode:forwards;}
.word-anim .l1,.word-anim .l3,.word-anim .l5,.word-anim .l7{animation-name:cmFromTop;}
.word-anim .l2,.word-anim .l4,.word-anim .l6,.word-anim .l8{animation-name:cmFromBottom;}
.word-anim .l1{animation-delay:.06s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.15s;color:var(--cb-2);}
.word-anim .l3{animation-delay:.24s;color:var(--ink);}
.word-anim .l4{animation-delay:.33s;color:var(--cb-3);}
.word-anim .l5{animation-delay:.42s;color:var(--cb-accent);}
.word-anim .l6{animation-delay:.51s;color:var(--cb-2);}
.word-anim .l7{animation-delay:.60s;color:var(--ink);}
.word-anim .l8{animation-delay:.69s;color:var(--cb-3);}
@keyframes cmFromTop{0%{opacity:0;transform:translateY(-16px) scale(.82);filter:blur(4px);}62%{opacity:1;transform:translateY(3px) scale(1.05);filter:blur(0);}100%{opacity:1;transform:translateY(0) scale(1);}}
@keyframes cmFromBottom{0%{opacity:0;transform:translateY(16px) scale(.82);filter:blur(4px);}62%{opacity:1;transform:translateY(-3px) scale(1.05);filter:blur(0);}100%{opacity:1;transform:translateY(0) scale(1);}}
@media (max-width:640px){.hero-comprise svg{width:148%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-comprise *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="cm-band" aria-hidden="true"></div>
    <div class="hero-comprise" aria-hidden="true">
      <svg viewBox="0 0 900 190" preserveAspectRatio="none" role="presentation">
        <rect class="cm-part p4" x="132" y="60" width="26" height="20" rx="3"/>
        <path class="cm-box" d="M76 116L92 174H214L230 116Z"/>
        <rect class="cm-in" x="106" y="146" width="34" height="26" rx="3"/>
        <rect class="cm-in" x="152" y="136" width="26" height="36" rx="3" style="fill:var(--cb-3);fill-opacity:.28;stroke:var(--cb-3)"/>
        <rect class="cm-in" x="118" y="124" width="20" height="20" rx="3" style="fill:var(--cb-accent);fill-opacity:.3;stroke:var(--cb-accent)"/>
        <path class="cm-rim" d="M66 116H238"/>
        <path class="cm-gauge" d="M248 118v56M248 118h10M248 174h10M262 146h-14"/>
        <path class="cm-list" d="M270 176H868"/>
        <path class="cm-list" d="M270 128H820" style="stroke:var(--cb-3);opacity:.34"/>
        <path class="cm-cell" d="M270 128v-8M358 128v-8M446 128v-8M534 128v-8M622 128v-8M710 128v-8M798 128v-8" style="stroke-width:1.6"/>
        <rect class="cm-cell" x="338" y="152" width="28" height="24" rx="3" style="opacity:.58"/>
        <rect class="cm-cell" x="420" y="152" width="20" height="24" rx="3" style="opacity:.5"/>
        <rect class="cm-cell" x="490" y="152" width="24" height="24" rx="3" style="opacity:.44"/>
        <rect class="cm-cell" x="566" y="152" width="16" height="24" rx="3" style="opacity:.38"/>
        <rect class="cm-cell" x="640" y="152" width="26" height="24" rx="3" style="opacity:.32"/>
        <circle class="cm-knob" cx="752" cy="164" r="9"/>
        <circle class="cm-knob" cx="812" cy="164" r="6.5"/>
      </svg>
    </div>`,
  mirror: false
};
