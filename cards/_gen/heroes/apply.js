'use strict';
/* 眉头：apply —— split 皮肤（已关掉自带斜线）。左侧深色块上一叠材料正递出去，
   右侧白底上桌面与一只伸来接的手；底下一条水波线横贯。
   单向递交（有方向性），不镜像。字母动画：字母从右侧滑到桌面上，逐个递交。 */
module.exports = {
  css: `
.hero::before{display:none!important;}
.apl-band{position:absolute;top:0;left:0;right:0;height:12px;z-index:3;pointer-events:none;background:linear-gradient(90deg,var(--cb-accent) 0 59%,var(--cb-3) 59% 100%);opacity:.7;}
.hero-apply{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-apply svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.95;}
.hero-apply .apl-sheet{fill:var(--paper);fill-opacity:.2;stroke:var(--paper);stroke-width:2.2;stroke-linejoin:round;}
.hero-apply .apl-sheet.back{fill:var(--cb-2);fill-opacity:.3;stroke:var(--cb-2);}
.hero-apply .apl-line{fill:none;stroke:var(--paper);stroke-width:1.5;opacity:.75;}
.hero-apply .apl-form{fill:var(--cb-accent);fill-opacity:.1;stroke:var(--cb-accent);stroke-width:2.2;}
.hero-apply .apl-sign{fill:none;stroke:var(--cb-accent);stroke-width:1.6;stroke-dasharray:4 5;opacity:.7;}
.hero-apply .apl-pen{fill:var(--cb-3);fill-opacity:.85;stroke:var(--cb-3);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;transform-box:fill-box;transform-origin:100% 0%;animation:aplPen 3.4s ease-in-out infinite;}
.hero-apply .apl-pen circle{fill:var(--cb-3);stroke:none;}
.hero-apply .apl-desk{fill:none;stroke:var(--cb-accent);stroke-width:2.4;opacity:.55;}
.hero-apply .apl-wing{fill:none;stroke:var(--cb-2);stroke-width:1.8;stroke-dasharray:6 9;opacity:.6;animation:aplFly 3.4s linear infinite;}
.hero-apply .apl-wave{fill:none;stroke:var(--cb-accent);stroke-width:1.6;opacity:.3;animation:aplWave 6s linear infinite;}
@keyframes aplFly{to{stroke-dashoffset:-60;}}
@keyframes aplWave{to{stroke-dashoffset:-96;}}
@keyframes aplPen{0%,100%{transform:translate(0,0);}55%{transform:translate(-4px,4px);}72%{transform:translate(0,0);}}
/* —— 专属字母动画：从右侧推进来，像把材料一份份递到桌上 —— */
.word-anim .letter{opacity:0;animation:aplSlide 1s cubic-bezier(.26,1.14,.48,1) forwards;}
.word-anim .l1{animation-delay:.02s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.10s;color:var(--ink);}
.word-anim .l3{animation-delay:.18s;color:var(--ink);}
.word-anim .l4{animation-delay:.26s;color:var(--cb-2);}
.word-anim .l5{animation-delay:.36s;color:var(--cb-accent);}
@keyframes aplSlide{0%{opacity:0;transform:translateX(56px) scaleX(1.08);}56%{opacity:.9;transform:translateX(-5px) scaleX(.985);}78%{transform:translateX(2px) scaleX(1.004);}100%{opacity:1;transform:translateX(0) scaleX(1);}}
@media (max-width:640px){.hero-apply svg{width:158%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-apply *{animation:none!important;}.hero-apply .apl-wing,.hero-apply .apl-wave{stroke-dasharray:none;opacity:.4;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="apl-band" aria-hidden="true"></div>
    <div class="hero-apply" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <g class="apl-sheet back" transform="rotate(-9 96 150)"><path d="M56 104h68v84H56z"/></g>
        <g class="apl-sheet"><path d="M74 96h70v86H74z"/></g>
        <g class="apl-line"><path d="M86 114h46M86 128h46M86 142h30"/></g>
        <path class="apl-wing" d="M152 132q30-14 62 0"/>
        <path class="apl-desk" d="M0 186H900"/>
        <path class="apl-form" d="M676 146h104v38H676z"/>
        <path class="apl-sign" d="M688 172h52"/>
        <g class="apl-pen">
          <path d="M818 118l-40 46"/>
          <path d="M778 164l14 4-8 11z"/>
          <circle cx="781" cy="173" r="1.8"/>
        </g>
        <path class="apl-wave" d="M0 193q45-11 90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0t90 0"/>
        <g class="apl-desk" style="opacity:.2"><path d="M300 194h70M420 194h70M540 194h70M660 194h70"/></g>
      </svg>
    </div>`,
  mirror: false
};
