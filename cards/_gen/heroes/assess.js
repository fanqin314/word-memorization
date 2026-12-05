'use strict';
/* 眉头：assess —— 左边一只车轮被架起来逐圈检看，右边一张检修单打勾，底部一条虚线尺。
   单主体（一副正在被检的车轮），不镜像。字母动画：逐个「扫过核定」，带一道横向扫光。 */
module.exports = {
  css: `
.as-band{position:absolute;top:0;left:0;right:0;height:14px;z-index:3;pointer-events:none;border-bottom:2px solid var(--cb-accent);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 3px,transparent 3px 15px,var(--cb-2) 15px 18px,transparent 18px 30px);opacity:.6;}
.hero-assess{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-assess svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.92;}
.hero-assess .as-wheel{fill:none;stroke:var(--cb-accent);stroke-width:3;opacity:.9;}
.hero-assess .as-rim{fill:none;stroke:var(--cb-accent);stroke-width:1.4;opacity:.45;}
.hero-assess .as-hub{fill:var(--cb-accent);opacity:.85;}
.hero-assess .as-spoke{fill:none;stroke:var(--cb-3);stroke-width:1.6;stroke-linecap:round;opacity:.6;transform-box:fill-box;transform-origin:center;animation:asSpin 5.4s ease-in-out infinite;}
.hero-assess .as-rule{fill:none;stroke:var(--cb-3);stroke-width:1.6;stroke-dasharray:9 9;opacity:.4;}
.hero-assess .as-sheet{fill:var(--cb-2-soft);fill-opacity:.3;stroke:var(--cb-accent);stroke-width:2;stroke-linejoin:round;}
.hero-assess .as-line{fill:none;stroke:var(--cb-accent);stroke-width:1.5;opacity:.45;}
.hero-assess .as-check{fill:none;stroke:var(--cb-2);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:26;stroke-dashoffset:26;animation:asCheck 4.6s ease-out infinite;}
.hero-assess .as-wrench{fill:none;stroke:var(--cb-accent);stroke-width:2;opacity:.35;}
.hero-assess .as-scan{fill:none;stroke:var(--cb-accent);stroke-width:2.4;opacity:.55;animation:asSweep 3.6s linear infinite;}
@keyframes asSpin{0%,100%{transform:rotate(0);}50%{transform:rotate(66deg);}}
@keyframes asCheck{0%,18%{stroke-dashoffset:26;}46%,100%{stroke-dashoffset:0;}}
@keyframes asSweep{0%{transform:translateX(0);opacity:0;}12%{opacity:.55;}88%{opacity:.55;}100%{transform:translateX(596px);opacity:0;}}
/* —— 专属字母动画：字母被一道扫描线逐个「核定」，扫到才定住 —— */
.word-anim .letter{opacity:0;animation:asScan 1s cubic-bezier(.3,1.1,.5,1) forwards;}
.word-anim .l1{animation-delay:.03s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.13s;color:var(--ink);}
.word-anim .l3{animation-delay:.23s;color:var(--ink);}
.word-anim .l4{animation-delay:.33s;color:var(--cb-2);}
.word-anim .l5{animation-delay:.43s;color:var(--ink);}
.word-anim .l6{animation-delay:.53s;color:var(--cb-accent);}
@keyframes asScan{0%{opacity:0;transform:translateY(-12px) scaleX(.45);}38%{opacity:.7;transform:translateY(3px) scaleX(1.05);}64%{transform:translateY(-1.5px) scaleX(.985);}84%{transform:translateY(.8px) scaleX(1.005);}100%{opacity:1;transform:translateY(0) scaleX(1);}}
@media (max-width:640px){.hero-assess svg{width:158%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-assess *{animation:none!important;}.hero-assess .as-check{stroke-dasharray:none;stroke-dashoffset:0;}.hero-assess .as-scan{opacity:0;}.hero-assess .as-spoke{opacity:.5;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="as-band" aria-hidden="true"></div>
    <div class="hero-assess" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="as-rule" d="M0 188H900"/>
        <path class="as-wheel" d="M120 86a46 46 0 1 0 .1 0"/>
        <path class="as-rim" d="M120 94a38 38 0 1 0 .1 0"/>
        <circle class="as-hub" cx="120" cy="132" r="7"/>
        <g class="as-spoke"><path d="M120 88v88M76 132h88M89 101l62 62M151 101l-62 62M120 100v64M100 132h40"/></g>
        <path class="as-sheet" d="M756 50h116v100h-116z"/>
        <path class="as-sheet" d="M756 50h116v16h-116z" style="fill:var(--cb-accent);fill-opacity:.22;"/>
        <g class="as-scan"><path d="M756 50v100"/></g>
        <g class="as-line"><path d="M770 82h56M770 98h84M770 114h42M770 130h70"/></g>
        <g class="as-check"><path d="M772 140l6 7 13-15"/></g>
        <path class="as-wrench" d="M250 190h58l6-9h-70z"/>
        <path class="as-wrench" d="M640 190h52l5-9h-62z"/>
        <g class="as-line" style="opacity:.28"><path d="M336 190v-8M352 190v-5M368 190v-8M384 190v-5M400 190v-8M416 190v-5M432 190v-8"/></g>
      </svg>
    </div>`,
  mirror: false
};
