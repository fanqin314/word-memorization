'use strict';
/* 眉头：accompany —— 两个人并排走，镜像会变成四个人，所以只画一份。
   左侧一老一少背影，路面横贯全宽，右侧远处亮着门灯。字母动画：字母两两成组，一步一跟。 */
module.exports = {
  css: `
.ac2-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 22px,transparent 22px 26px,transparent 26px 30px,var(--cb-accent) 30px 52px,transparent 52px 56px,var(--cb-2) 56px 78px,transparent 78px 84px);}
.hero-accompany{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-accompany svg{position:absolute;left:0;right:0;bottom:2px;width:100%;height:auto;opacity:.92;}
.hero-accompany .acp-road{fill:none;stroke:var(--cb-3);stroke-width:1.8;opacity:.4;}
.hero-accompany .acp-path{fill:none;stroke:var(--cb-3);stroke-width:1.4;stroke-dasharray:14 16;opacity:.45;animation:acpPath 6s linear infinite;}
.hero-accompany .acp-elder{fill:var(--cb-2-soft);stroke:var(--cb-2);stroke-width:2.2;}
.hero-accompany .acp-young{fill:var(--cb-accent-soft);stroke:var(--cb-accent);stroke-width:2.2;}
.hero-accompany .acp-head{fill:var(--cb-3);stroke:var(--cb-3);stroke-width:1.6;}
.hero-accompany .acp-cane{fill:none;stroke:var(--cb-2);stroke-width:2;stroke-linecap:round;}
.hero-accompany .acp-arm{fill:none;stroke:var(--cb-accent);stroke-width:2.4;stroke-linecap:round;opacity:.85;}
.hero-accompany .acp-leg{fill:none;stroke:var(--cb-2);stroke-width:2.4;stroke-linecap:round;transform-box:fill-box;transform-origin:50% 0%;animation:acpStep 1.6s ease-in-out infinite;}
.hero-accompany .acp-leg.b{stroke:var(--cb-accent);animation-delay:-.8s;}
.hero-accompany .acp-door{fill:none;stroke:var(--cb-3);stroke-width:2.8;opacity:.95;}
.hero-accompany .acp-glass{fill:var(--cb-3-soft);fill-opacity:.9;stroke:none;}
.hero-accompany .acp-lamp{fill:var(--cb-3);opacity:.55;animation:acpGlow 3.4s ease-in-out infinite;}
.hero-accompany .acp-bag{fill:var(--cb-2);fill-opacity:.45;stroke:var(--cb-2);stroke-width:1.6;}
@keyframes acpStep{0%,100%{transform:rotate(7deg);}50%{transform:rotate(-7deg);}}
@keyframes acpPath{to{stroke-dashoffset:-120;}}
@keyframes acpGlow{0%,100%{opacity:.4;}50%{opacity:.7;}}
/* —— 专属字母动画：两两成组，一前一后跟上来 —— */
.word-anim .letter{opacity:0;animation:acpWalk .92s cubic-bezier(.3,1.3,.5,1) forwards;}
.word-anim .l1{animation-delay:.02s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.10s;color:var(--ink);}
.word-anim .l3{animation-delay:.15s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.23s;color:var(--ink);}
.word-anim .l5{animation-delay:.28s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.36s;color:var(--ink);}
.word-anim .l7{animation-delay:.41s;color:var(--cb-accent);}
.word-anim .l8{animation-delay:.49s;color:var(--ink);}
.word-anim .l9{animation-delay:.54s;color:var(--cb-2);}
@keyframes acpWalk{0%{opacity:0;transform:translateX(-16px) translateY(9px);}45%{opacity:1;transform:translateX(2px) translateY(-3px);}72%{transform:translateX(-1px) translateY(1px);}100%{opacity:1;transform:translateX(0) translateY(0);}}
@media (max-width:640px){.hero-accompany svg{width:158%;bottom:0;}}
@media (prefers-reduced-motion:reduce){.hero-accompany *{animation:none!important;}.hero-accompany .acp-lamp{opacity:.55;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="ac2-band" aria-hidden="true"></div>
    <div class="hero-accompany" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="acp-road" d="M0 176H900"/>
        <path class="acp-path" d="M0 190H900"/>
        <g class="acp-young">
          <circle cx="86" cy="74" r="12"/>
          <path d="M72 100h28l4 58H68z"/>
        </g>
        <g class="acp-elder">
          <circle cx="148" cy="66" r="11.5"/>
          <path d="M136 90h24l4 60h-32z"/>
        </g>
        <path class="acp-arm" d="M74 108q18 10 34 8"/>
        <path class="acp-arm" d="M136 104q-12 8-28 10"/>
        <path class="acp-cane" d="M164 148v38"/>
        <path class="acp-leg" d="M78 158v26M96 158v26"/>
        <path class="acp-leg b" d="M138 150v34M158 150v34"/>
        <g class="acp-bag"><path d="M52 112h24l5 32H46z"/></g>
        <path class="acp-cane" d="M56 96v-8" style="opacity:.5"/>
        <g class="acp-door">
          <rect x="744" y="62" width="112" height="116" rx="3"/>
          <rect x="754" y="72" width="92" height="106" rx="2" class="acp-glass"/>
          <path d="M800 72v106"/>
          <circle cx="790" cy="126" r="2.6" fill="var(--cb-accent)" stroke="none"/>
        </g>
        <path class="acp-cane" d="M764 0v34" style="stroke-width:1.6;opacity:.45"/>
        <path class="acp-lamp" d="M752 34h48l-8 14h-32z"/>
        <ellipse class="acp-lamp" cx="776" cy="48" rx="16" ry="4" style="opacity:.3"/>
        <path class="acp-road" d="M748 176h106" style="opacity:.3"/>
        <path class="acp-path" d="M300 184H700" style="opacity:.22;animation-duration:8s"/>
        <g class="acp-lamp" style="opacity:.3"><circle cx="452" cy="188" r="3"/><circle cx="512" cy="188" r="3"/><circle cx="572" cy="188" r="3"/></g>
      </svg>
    </div>`,
  mirror: false
};
