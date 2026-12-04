'use strict';
/* 眉头装饰：observe —— 视线扫描线扫过刻度尺，准星锁定目标点；方格底记录观察。 */
module.exports = {
  css: `
.hero-observe{position:absolute;left:0;right:0;bottom:0;height:150px;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-observe svg{display:block;width:100%;height:100%;}
.ob-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-observe .ob-grid{fill:none;stroke:currentColor;stroke-width:1;opacity:.07;}
.hero-observe .ob-rule{stroke:currentColor;stroke-width:1.2;opacity:.16;stroke-linecap:round;}
.hero-observe .ob-tick{stroke:currentColor;stroke-width:1.2;opacity:.18;}
.hero-observe .ob-scan{stroke:var(--cb-accent);stroke-width:2;opacity:.45;stroke-linecap:round;animation:obScan 6s ease-in-out infinite;}
.hero-observe .ob-target{fill:none;stroke:var(--cb-accent);stroke-width:1.8;opacity:.4;transform-box:fill-box;transform-origin:center;animation:obLock 6s ease-in-out infinite;}
.hero-observe .ob-pulse{fill:none;stroke:var(--cb-accent);stroke-width:1.4;transform-box:fill-box;transform-origin:center;animation:obPulse 6s ease-out infinite;}
.hero-observe .ob-dot{fill:var(--cb-accent);opacity:.55;}
.hero-observe .ob-glass{fill:none;stroke:currentColor;stroke-width:1.4;opacity:.2;}
@keyframes obScan{0%,100%{transform:translateX(0);opacity:.08;}15%,85%{opacity:.5;}50%{transform:translateX(500px);}}
@keyframes obLock{0%,100%{opacity:.08;transform:scale(.7);}50%{opacity:.6;transform:scale(1);}}
@keyframes obPulse{0%{opacity:.5;transform:scale(.6);}55%{opacity:.05;transform:scale(1.9);}100%{opacity:0;transform:scale(2.2);}}
@media (max-width:640px){.hero-observe{height:96px;}}
@media (prefers-reduced-motion:reduce){.hero-observe *{animation:none!important;}}
`,
  html: `    <div class="ob-band" aria-hidden="true"></div>
    <div class="hero-observe" aria-hidden="true">
      <svg viewBox="0 0 900 150" preserveAspectRatio="xMidYMax slice" role="presentation">
        <g class="ob-grid">
          <path d="M0 30H900M0 70H900M0 110H900"/>
          <path d="M100 0V150M250 0V150M400 0V150M550 0V150M700 0V150M850 0V150"/>
        </g>
        <path class="ob-rule" d="M60 118H840"/>
        <g class="ob-tick">
          <path d="M90 118v-9M150 118v-9M210 118v-9M270 118v-9M330 118v-9M390 118v-9M450 118v-9M510 118v-9M570 118v-9M630 118v-9M690 118v-9M750 118v-9M810 118v-9"/>
        </g>
        <path class="ob-scan" d="M200 24V126"/>
        <g class="ob-glass">
          <circle cx="450" cy="68" r="30"/>
          <path d="M472 90l18 18"/>
        </g>
        <g class="ob-target">
          <circle cx="450" cy="68" r="16"/>
          <path d="M450 40v12M450 84v12M422 68h12M466 68h12"/>
        </g>
        <circle class="ob-pulse" cx="450" cy="68" r="14"/>
        <circle class="ob-dot" cx="450" cy="68" r="3.5"/>
      </svg>
    </div>`,
  mirror: false
};
