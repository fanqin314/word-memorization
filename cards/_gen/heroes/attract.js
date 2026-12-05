'use strict';
/* 眉头：attract —— 左侧一枝花开得正好，蝴蝶一只只被拉过来绕着飞，底部一条土壤线。
   花与蝶天然可以成对出现，镜像。字母动画：字母从一侧被「拉」进来，带一点过冲。 */
module.exports = {
  css: `
.at-band{position:absolute;top:0;left:0;right:0;height:14px;z-index:3;pointer-events:none;border-bottom:2px solid var(--cb-accent);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 10px,transparent 10px 24px,var(--cb-3) 24px 34px,transparent 34px 48px);opacity:.55;}
.hero-attract{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-attract svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.92;}
.hero-attract .at-stem{fill:none;stroke:var(--cb-2);stroke-width:2.4;stroke-linecap:round;opacity:.8;}
.hero-attract .at-leaf{fill:var(--cb-2-soft);fill-opacity:.7;stroke:var(--cb-2);stroke-width:1.6;}
.hero-attract .at-bloom{fill:var(--cb-accent);fill-opacity:.5;stroke:var(--cb-accent);stroke-width:2;transform-box:fill-box;transform-origin:center;animation:atBloom 5s ease-in-out infinite;}
.hero-attract .at-bud{fill:var(--cb-3);fill-opacity:.55;stroke:var(--cb-3);stroke-width:1.6;}
.hero-attract .at-petal{fill:var(--cb-3-soft);stroke:var(--cb-3);stroke-width:1.2;opacity:.8;}
.hero-attract .at-soil{fill:none;stroke:var(--cb-3);stroke-width:1.6;stroke-dasharray:13 11;opacity:.35;}
.hero-attract .at-bfly{fill:var(--cb-accent);fill-opacity:.3;stroke:var(--cb-accent);stroke-width:1.6;stroke-linejoin:round;transform-box:fill-box;transform-origin:center;animation:atFly 5.4s ease-in-out infinite;}
.hero-attract .at-bfly.b{fill:var(--cb-3);fill-opacity:.38;stroke:var(--cb-3);animation-duration:6.4s;animation-delay:-1.6s;}
.hero-attract .at-body{fill:none;stroke:var(--cb-ink,var(--ink));stroke-width:1.6;stroke-linecap:round;opacity:.75;}
.hero-attract .at-dust{fill:var(--cb-3);opacity:.55;animation:atDust 4.2s ease-in-out infinite;}
.hero-attract .at-path{fill:none;stroke:var(--cb-accent);stroke-width:1.4;stroke-dasharray:5 9;opacity:.4;animation:atTrail 4.6s linear infinite;}
@keyframes atBloom{0%,100%{transform:scale(1) rotate(0);}50%{transform:scale(1.08) rotate(3deg);}}
@keyframes atFly{0%,100%{transform:translate(0,0) rotate(0);}30%{transform:translate(-16px,-8px) rotate(-7deg);}65%{transform:translate(10px,7px) rotate(5deg);}}
@keyframes atDust{0%,100%{opacity:.25;}50%{opacity:.8;}}
@keyframes atTrail{to{stroke-dashoffset:-56;}}
/* —— 专属字母动画：从外侧被吸进来，落定前略微过冲 —— */
.word-anim .letter{opacity:0;animation:atDraw 1.1s cubic-bezier(.22,1.2,.5,1) forwards;}
.word-anim .l1{animation-delay:.03s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.12s;color:var(--ink);}
.word-anim .l3{animation-delay:.21s;color:var(--ink);}
.word-anim .l4{animation-delay:.30s;color:var(--cb-3);}
.word-anim .l5{animation-delay:.39s;color:var(--ink);}
.word-anim .l6{animation-delay:.48s;color:var(--cb-2);}
.word-anim .l7{animation-delay:.57s;color:var(--ink);}
@keyframes atDraw{0%{opacity:0;transform:translateX(-46px) rotate(-7deg) scale(.94);}52%{opacity:.82;transform:translateX(7px) rotate(2.4deg) scale(1.02);}76%{transform:translateX(-3px) rotate(-.8deg) scale(.998);}90%{transform:translateX(1px) rotate(.2deg);}100%{opacity:1;transform:translateX(0) rotate(0) scale(1);}}
@media (max-width:640px){.hero-attract svg{width:158%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-attract *{animation:none!important;}.hero-attract .at-path{stroke-dasharray:none;opacity:.3;}.hero-attract .at-dust{opacity:.45;}.hero-attract .at-bfly{opacity:.8;}.hero-attract .at-bloom{opacity:1;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="at-band" aria-hidden="true"></div>
    <div class="hero-attract" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="at-soil" d="M0 192H900"/>
        <path class="at-stem" d="M62 190v-56q0-18 16-28"/>
        <path class="at-stem" d="M62 168q-16-8-20-24"/>
        <path class="at-leaf" d="M36 146q14-10 22 2-12 10-22-2z"/>
        <path class="at-leaf" d="M78 158q16-8 24 4-14 9-24-4z"/>
        <g class="at-bloom">
          <ellipse cx="96" cy="78" rx="7" ry="11"/>
          <ellipse cx="110" cy="86" rx="7" ry="11" transform="rotate(60 110 86)"/>
          <ellipse cx="108" cy="102" rx="7" ry="11" transform="rotate(120 108 102)"/>
          <ellipse cx="96" cy="106" rx="7" ry="11"/>
          <ellipse cx="84" cy="102" rx="7" ry="11" transform="rotate(-120 84 102)"/>
          <ellipse cx="82" cy="86" rx="7" ry="11" transform="rotate(-60 82 86)"/>
        </g>
        <circle class="at-petal" cx="96" cy="92" r="6.5"/>
        <g class="at-bud"><circle cx="140" cy="128" r="7"/><circle cx="156" cy="112" r="5"/></g>
        <path class="at-path" d="M196 108q50 24 96 4"/>
        <g transform="translate(214 74)"><g class="at-bfly">
          <ellipse cx="-10" cy="-5" rx="11" ry="7.5" transform="rotate(-24 -10 -5)"/>
          <ellipse cx="10" cy="-5" rx="11" ry="7.5" transform="rotate(24 10 -5)"/>
          <ellipse cx="-8" cy="7" rx="7.5" ry="5" transform="rotate(-12 -8 7)"/>
          <ellipse cx="8" cy="7" rx="7.5" ry="5" transform="rotate(12 8 7)"/>
          <path class="at-body" d="M0-9v19M-1-11l-5-6M1-11l5-6"/>
        </g></g>
        <g transform="translate(302 42) scale(.82)"><g class="at-bfly b">
          <ellipse cx="-10" cy="-5" rx="11" ry="7.5" transform="rotate(-24 -10 -5)"/>
          <ellipse cx="10" cy="-5" rx="11" ry="7.5" transform="rotate(24 10 -5)"/>
          <ellipse cx="-8" cy="7" rx="7.5" ry="5" transform="rotate(-12 -8 7)"/>
          <ellipse cx="8" cy="7" rx="7.5" ry="5" transform="rotate(12 8 7)"/>
          <path class="at-body" d="M0-9v19M-1-11l-5-6M1-11l5-6"/>
        </g></g>
        <g transform="translate(376 84) scale(.68)"><g class="at-bfly b" style="animation-delay:-3.1s">
          <ellipse cx="-10" cy="-5" rx="11" ry="7.5" transform="rotate(-24 -10 -5)"/>
          <ellipse cx="10" cy="-5" rx="11" ry="7.5" transform="rotate(24 10 -5)"/>
          <ellipse cx="-8" cy="7" rx="7.5" ry="5" transform="rotate(-12 -8 7)"/>
          <ellipse cx="8" cy="7" rx="7.5" ry="5" transform="rotate(12 8 7)"/>
          <path class="at-body" d="M0-9v19M-1-11l-5-6M1-11l5-6"/>
        </g></g>
        <g class="at-dust"><circle cx="182" cy="58" r="1.8"/><circle cx="258" cy="30" r="1.5"/><circle cx="336" cy="98" r="1.6"/><circle cx="406" cy="52" r="1.3"/><circle cx="152" cy="30" r="1.2"/></g>
      </svg>
    </div>`,
  mirror: true
};
