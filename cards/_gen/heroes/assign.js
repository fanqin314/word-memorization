'use strict';
/* 眉头：assign —— dark 皮肤。左边工头站着抬手指向两侧，右边两个工人各自散开干活，
   中间一条分派箭头，脚下有砖垛与脚手架格。
   分派有方向（从一个人到两个人），不镜像。字母动画：字母左右交替跳出，各归各位。 */
module.exports = {
  css: `
.asg-band{position:absolute;top:0;left:0;right:0;height:14px;z-index:3;pointer-events:none;border-bottom:2px solid var(--cb-accent);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 16px,transparent 16px 22px,transparent 22px 26px,var(--cb-3) 26px 30px,transparent 30px 48px);opacity:.6;}
.hero-assign{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-assign svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.94;}
.hero-assign .asg-boss{fill:var(--cb-accent);fill-opacity:.3;stroke:var(--cb-accent);stroke-width:2.4;}
.hero-assign .asg-arm{fill:none;stroke:var(--cb-accent);stroke-width:2.6;stroke-linecap:round;transform-box:fill-box;transform-origin:100% 0%;animation:asgPoint 3.6s ease-in-out infinite;}
.hero-assign .asg-worker{fill:var(--cb-3);fill-opacity:.42;stroke:var(--cb-3);stroke-width:2.2;transform-box:fill-box;transform-origin:50% 100%;}
.hero-assign .asg-worker.b{fill:var(--cb-2);fill-opacity:.35;stroke:var(--cb-2);animation-delay:-1.4s;}
.hero-assign .asg-arrow{fill:none;stroke:var(--cb-2);stroke-width:2.2;stroke-linecap:round;stroke-dasharray:7 9;opacity:.7;animation:asgFlow 3.2s linear infinite;}
.hero-assign .asg-head{fill:var(--cb-2);opacity:.8;}
.hero-assign .asg-bricks{fill:none;stroke:var(--cb-3);stroke-width:1.8;opacity:.45;}
.hero-assign .asg-grid{fill:none;stroke:var(--cb-accent);stroke-width:1.4;opacity:.28;}
.hero-assign .asg-ground{fill:none;stroke:var(--cb-accent);stroke-width:1.6;opacity:.3;}
@keyframes asgPoint{0%,100%{transform:rotate(0);}45%{transform:rotate(-9deg);}}
@keyframes asgFlow{to{stroke-dashoffset:-64;}}
/* —— 专属字母动画：奇偶交替，从左右两侧跳出，落定后微微站定 —— */
.word-anim .letter{opacity:0;animation:asgJump 1s cubic-bezier(.28,1.2,.5,1) forwards;}
.word-anim .l1{animation-delay:.02s;color:var(--cb-accent);animation-name:asgJumpL;}
.word-anim .l2{animation-delay:.10s;color:var(--ink);animation-name:asgJumpR;}
.word-anim .l3{animation-delay:.18s;color:var(--ink);animation-name:asgJumpL;}
.word-anim .l4{animation-delay:.26s;color:var(--cb-3);animation-name:asgJumpR;}
.word-anim .l5{animation-delay:.34s;color:var(--ink);animation-name:asgJumpL;}
.word-anim .l6{animation-delay:.42s;color:var(--cb-2);animation-name:asgJumpR;}
@keyframes asgJumpL{0%{opacity:0;transform:translateX(-26px) translateY(-8px);}52%{opacity:.9;transform:translateX(3px) translateY(2px);}76%{transform:translateX(-1.4px) translateY(0);}100%{opacity:1;transform:translateX(0) translateY(0);}}
@keyframes asgJumpR{0%{opacity:0;transform:translateX(26px) translateY(-8px);}52%{opacity:.9;transform:translateX(-3px) translateY(2px);}76%{transform:translateX(1.4px) translateY(0);}100%{opacity:1;transform:translateX(0) translateY(0);}}
@media (max-width:640px){.hero-assign svg{width:158%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-assign *{animation:none!important;}.hero-assign .asg-arrow{stroke-dasharray:none;opacity:.55;}.hero-assign .asg-arm{transform:none;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="asg-band" aria-hidden="true"></div>
    <div class="hero-assign" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="asg-ground" d="M0 190H900"/>
        <g class="asg-boss">
          <circle cx="92" cy="72" r="14"/>
          <path d="M72 190v-66q0-16 20-16t20 16v66z"/>
        </g>
        <path class="asg-arm" d="M108 118l36 12"/>
        <path class="asg-arrow" d="M330 152H560"/>
        <path class="asg-head" d="M560 152l-14-5v10z"/>
        <g class="asg-worker">
          <circle cx="700" cy="100" r="11"/>
          <path d="M686 190v-54q0-13 14-13t14 13v54z"/>
        </g>
        <g class="asg-worker b">
          <circle cx="816" cy="116" r="10"/>
          <path d="M804 190v-48q0-12 12-12t12 12v48z"/>
        </g>
        <g class="asg-bricks">
          <path d="M170 176h96v12h-96z"/>
          <path d="M170 160h60v14h-60zM236 160h30v14h-30z"/>
        </g>
        <g class="asg-grid"><path d="M300 200v-34M348 200v-34M300 200h96M348 166h48"/></g>
        <g class="asg-grid" style="opacity:.16"><path d="M560 200v-28M608 200v-28M656 200v-28M560 200h96M608 172h48"/></g>
      </svg>
    </div>`,
  mirror: false
};
