'use strict';
/* 眉头：achieve —— 山脊横贯全宽、右上太阳放射光芒、左侧一条登山小路。
   单主体（一座山、一轮日），不镜像。字母动画：从下往上一步步攀升，触顶微弹。 */
module.exports = {
  css: `
.ah-band{position:absolute;top:0;left:0;right:0;height:14px;z-index:3;pointer-events:none;border-bottom:2px solid var(--cb-accent);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 34px,transparent 34px 46px,var(--cb-2) 46px 58px,transparent 58px 70px);opacity:.7;}
.hero-achieve{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-achieve svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.92;}
.hero-achieve .ah-ridge{fill:none;stroke:var(--cb-accent);stroke-width:2.6;stroke-linejoin:round;opacity:.85;}
.hero-achieve .ah-ridge.b{fill:none;stroke:var(--cb-3);stroke-width:1.6;opacity:.5;}
.hero-achieve .ah-trail{fill:none;stroke:var(--cb-3);stroke-width:2.8;stroke-linecap:round;opacity:.85;animation:ahTrail 4.8s linear infinite;}
.hero-achieve .ah-sun{fill:var(--cb-accent);fill-opacity:.55;stroke:var(--cb-accent);stroke-width:2;transform-box:fill-box;transform-origin:center;animation:ahSun 6s ease-in-out infinite;}
.hero-achieve .ah-ray{fill:none;stroke:var(--cb-accent);stroke-width:2;stroke-linecap:round;opacity:.6;transform-box:fill-box;transform-origin:center;animation:ahRay 5.2s ease-in-out infinite;}
.hero-achieve .ah-star{fill:var(--cb-2);opacity:.85;}
.hero-achieve .ah-star.b{animation:ahTwinkle 3.2s ease-in-out infinite;}
.hero-achieve .ah-step{fill:none;stroke:var(--cb-accent);stroke-width:1.4;opacity:.3;}
.hero-achieve .ah-flag{fill:var(--cb-2);stroke:var(--cb-2);stroke-width:2;opacity:.8;}
@keyframes ahTrail{to{stroke-dashoffset:-56;}}
@keyframes ahSun{0%,100%{transform:scale(1);fill-opacity:.5;}50%{transform:scale(1.07);fill-opacity:.68;}}
@keyframes ahRay{0%,100%{opacity:.45;transform:scale(1);}50%{opacity:.8;transform:scale(1.1);}}
@keyframes ahTwinkle{0%,100%{opacity:.25;}50%{opacity:.85;}}
/* —— 专属字母动画：自下而上攀升，每个字母像踩一级台阶 —— */
.word-anim .letter{opacity:0;animation:ahClimb 1.05s cubic-bezier(.24,1.18,.46,1) forwards;}
.word-anim .l1{animation-delay:.02s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.11s;color:var(--ink);}
.word-anim .l3{animation-delay:.20s;color:var(--ink);}
.word-anim .l4{animation-delay:.29s;color:var(--cb-2);}
.word-anim .l5{animation-delay:.38s;color:var(--ink);}
.word-anim .l6{animation-delay:.47s;color:var(--cb-3);}
.word-anim .l7{animation-delay:.58s;color:var(--ink);}
@keyframes ahClimb{0%{opacity:0;transform:translateY(44px) scale(.9);}42%{opacity:.75;transform:translateY(-7px) scale(1.03);}68%{transform:translateY(4px) scale(.995);}86%{transform:translateY(-1.5px) scale(1.005);}100%{opacity:1;transform:translateY(0) scale(1);}}
@media (max-width:640px){.hero-achieve svg{width:158%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-achieve *{animation:none!important;}.hero-achieve .ah-trail{stroke-dasharray:none;opacity:.4;}.hero-achieve .ah-sun{fill-opacity:.6;}.hero-achieve .ah-ray{opacity:.5;}.hero-achieve .ah-star{opacity:.5;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="ah-band" aria-hidden="true"></div>
    <div class="hero-achieve" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ah-ridge" d="M0 184L108 156L196 176L268 168L340 180L420 166L500 182L580 168L676 180L790 142L900 176"/>
        <path class="ah-ridge b" d="M0 196L118 178L214 190L340 186L470 196L600 184L714 192L820 166L900 190"/>
        <path class="ah-trail" d="M58 180q24-20 16-40t24-28q10-10 6-22" stroke-dasharray="5 9"/>
        <circle class="ah-sun" cx="756" cy="58" r="23"/>
        <g class="ah-ray"><path d="M756 20v-13M756 119v13M719 58h-13M806 58h13M730 32l-9-9M791 93l9 9M791 32l-9 9M730 93l9-9"/></g>
        <g class="ah-star"><circle cx="212" cy="40" r="2.4"/><circle cx="300" cy="24" r="2"/><circle cx="624" cy="30" r="2.2"/></g>
        <circle class="ah-star b" cx="868" cy="34" r="1.5"/>
        <path class="ah-flag" d="M666 138v-22"/><path class="ah-flag" d="M666 116h28l-8 8 8 8h-28z"/>
        <path class="ah-step" d="M92 198h62M330 198h72M556 198h58M800 198h54"/>
      </svg>
    </div>`,
  mirror: false
};
