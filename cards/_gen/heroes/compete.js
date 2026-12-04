'use strict';
/* 眉头装饰：compete —— 两条赛道向终点汇聚，虚线竞速，终点线定时闪光。 */
module.exports = {
  css: `
.hero-compete{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-compete svg{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:min(1100px,120%);height:auto;opacity:.55;}
.hero-compete .cp-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-compete .cp-edge{fill:none;stroke:currentColor;stroke-width:1.6;opacity:.3;}
.hero-compete .cp-mid{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.16;stroke-dasharray:3 7;}
.hero-compete .cp-lane{fill:none;stroke:currentColor;stroke-width:2;stroke-dasharray:13 11;opacity:.45;animation:cpRush 1.6s linear infinite;}
.hero-compete .cp-lane.b{animation-duration:1.95s;opacity:.35;}
.hero-compete .cp-runner{fill:var(--cb-accent);opacity:.5;transform-box:fill-box;transform-origin:center;animation:cpClimb 3.2s ease-in-out infinite;}
.hero-compete .cp-runner.b{animation-delay:-1.1s;}
.hero-compete .cp-finish{stroke:currentColor;stroke-width:2;opacity:.3;stroke-dasharray:5 6;}
.hero-compete .cp-flash{stroke:#FFE7B0;stroke-width:2.6;opacity:0;animation:cpFlash 3.2s ease-out infinite;}
.hero-compete .cp-speed{position:absolute;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,currentColor,transparent);opacity:0;animation:cpDash 2.2s ease-in infinite;}
.hero-compete .cp-speed.s1{top:30%;left:-32%;width:30%;animation-delay:.1s;}
.hero-compete .cp-speed.s2{top:48%;left:-40%;width:26%;animation-delay:.9s;}
.hero-compete .cp-speed.s3{top:64%;left:-28%;width:24%;animation-delay:1.5s;}
@keyframes cpRush{to{stroke-dashoffset:-48;}}
@keyframes cpClimb{0%{transform:translateY(150px);opacity:0;}25%{opacity:.65;}80%,100%{transform:translateY(0);opacity:.4;}}
@keyframes cpFlash{0%,70%{opacity:0;}82%{opacity:.75;}100%{opacity:0;}}
@keyframes cpDash{0%{opacity:0;transform:translateX(0);}20%{opacity:.5;}100%{opacity:0;transform:translateX(200vw);}}
.hero .pos-anim{background:var(--cb-accent-soft);color:var(--ink);}
@media (max-width:640px){.hero-compete svg{width:180%;}}
@media (prefers-reduced-motion:reduce){.hero-compete *{animation:none!important;}}
`,
  html: `    <div class="hero-compete" aria-hidden="true">
      <div class="cp-band"></div>
      <div class="cp-speed s1"></div><div class="cp-speed s2"></div><div class="cp-speed s3"></div>
      <svg viewBox="0 0 900 220" preserveAspectRatio="none" role="presentation">
        <path class="cp-edge" d="M30 220L390 40M870 220L510 40"/>
        <path class="cp-mid" d="M450 220V40"/>
        <path class="cp-lane" d="M220 220L420 40"/>
        <path class="cp-lane b" d="M680 220L480 40"/>
        <path class="cp-runner" d="M288 190l-12 22 24 0z"/>
        <path class="cp-runner b" d="M612 190l-12 22 24 0z"/>
        <path class="cp-finish" d="M380 40H520"/>
        <path class="cp-flash" d="M380 40H520"/>
      </svg>
    </div>`
};
