'use strict';
/* 眉头装饰场景：predict —— 时间虚线：左侧实心已发生，右侧空心未发生，喇叭把话送到最远一点。 */
module.exports = {
  css: `
.hero-predict{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-predict svg{position:absolute;left:0;bottom:6px;width:100%;height:auto;display:block;}
.hero-predict .hp-line{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:11 9;opacity:.16;animation:hpFlow 14s linear infinite;}
.hero-predict .hp-dot{fill:currentColor;opacity:.18;}
.hero-predict .hp-ring{fill:none;stroke:currentColor;stroke-width:1.3;stroke-dasharray:3 4;opacity:.18;}
.hero-predict .hp-ripple{fill:none;stroke:currentColor;stroke-width:1.2;transform-origin:780px 84px;animation:hpRipple 4s ease-out infinite;}
.hero-predict .hp-horn{fill:currentColor;opacity:.16;}
.hero-predict .hp-air{fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;opacity:.13;}
.hero-predict .hp-fly{fill:none;stroke:currentColor;stroke-width:1.2;stroke-dasharray:4 6;opacity:.13;animation:hpFlow 7s linear infinite;}
@keyframes hpFlow{to{stroke-dashoffset:-120;}}
@keyframes hpRipple{0%{opacity:.2;transform:scale(.65);}70%{opacity:.06;}100%{opacity:0;transform:scale(2.3);}}
@media (max-width:640px){.hero-predict svg{bottom:1px;}}
@media (prefers-reduced-motion:reduce){.hero-predict *{animation:none!important;}}
`,
  html: `    <div class="hero-predict" aria-hidden="true">
      <svg viewBox="0 0 900 110" role="presentation">
        <path class="hp-line" d="M32 84H868"/>
        <circle class="hp-dot" cx="170" cy="84" r="4.4"/>
        <circle class="hp-dot" cx="290" cy="84" r="4.4"/>
        <circle class="hp-dot" cx="410" cy="84" r="4.4"/>
        <circle class="hp-ring" cx="540" cy="84" r="4.4"/>
        <circle class="hp-ring" cx="660" cy="84" r="4.4"/>
        <circle class="hp-ring" cx="780" cy="84" r="4.4"/>
        <circle class="hp-ripple" cx="780" cy="84" r="8"/>
        <path class="hp-horn" d="M598 30l24-11v34l-24-11z"/>
        <path class="hp-horn" d="M586 31h13v12h-13z"/>
        <path class="hp-air" d="M578 26q-7 8 0 16"/>
        <path class="hp-fly" d="M626 30Q706 10 770 62"/>
      </svg>
    </div>`
};
