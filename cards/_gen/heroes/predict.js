'use strict';
/* 眉头：predict —— 左侧已成定局的历史实线，向右分出几条虚线，那条最亮的正是预测。 */
module.exports = {
  css: `
.pd-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-predict{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-predict svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.92;}
.hero-predict .pd-real{fill:none;stroke:var(--cb-2);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;opacity:.82;}
.hero-predict .pd-now{fill:var(--cb-accent);fill-opacity:.7;stroke:var(--cb-accent);stroke-width:1.5;}
.hero-predict .pd-future{fill:none;stroke:var(--cb-2);stroke-width:1.8;stroke-linecap:round;stroke-dasharray:6 8;opacity:.35;animation:pdFlow 3s linear infinite;}
.hero-predict .pd-hi{fill:none;stroke:var(--cb-accent);stroke-width:2.2;stroke-linecap:round;stroke-dasharray:6 8;opacity:.9;animation:pdFlow 2.4s linear infinite;}
.hero-predict .pd-end{fill:var(--cb-accent);opacity:.8;animation:pdBlink 2.4s ease-in-out infinite;}
.hero-predict .pd-end.dim{fill:var(--cb-2);opacity:.3;}
.hero-predict .pd-grid{fill:none;stroke:currentColor;stroke-width:1;stroke-dasharray:2 8;opacity:.2;}
@keyframes pdFlow{to{stroke-dashoffset:-56;}}
@keyframes pdBlink{0%,100%{opacity:.35;}50%{opacity:.95;}}
@media (max-width:640px){.hero-predict svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-predict *{animation:none!important;}}
`,
  html: `    <div class="pd-band" aria-hidden="true"></div>
    <div class="hero-predict" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="pd-grid" d="M30 160H300M30 40H300"/>
        <path class="pd-real" d="M30 142L66 126L102 136L138 98L174 110L210 74"/>
        <g>
          <path class="pd-future" d="M210 74Q246 42 282 32"/>
          <path class="pd-future" d="M210 74Q246 112 282 122"/>
          <path class="pd-hi" d="M210 74Q248 72 288 70"/>
          <circle class="pd-end dim" cx="282" cy="32" r="3.5"/>
          <circle class="pd-end" cx="288" cy="70" r="5"/>
          <circle class="pd-end dim" cx="282" cy="122" r="3.5"/>
        </g>
        <circle class="pd-now" cx="210" cy="74" r="6"/>
      </svg>
    </div>`
};
