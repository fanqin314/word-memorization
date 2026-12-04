'use strict';
/* 眉头：quota —— 六格容量只填到第三条限额线，已满的格亮起，超出的那格被划掉。 */
module.exports = {
  css: `
.qt-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-quota{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-quota svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.9;}
.hero-quota .qt-cell{fill:none;stroke:var(--cb-2);stroke-width:1.6;opacity:.5;}
.hero-quota .qt-fill{fill:var(--cb-accent);fill-opacity:.42;stroke:var(--cb-accent);stroke-width:1.6;animation:qtFill 5s ease-out infinite;}
.hero-quota .qt-fill.f2{animation-delay:.5s;}
.hero-quota .qt-fill.f3{animation-delay:1s;}
.hero-quota .qt-limit{stroke:var(--cb-accent);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:5 4;opacity:.85;}
.hero-quota .qt-stop{fill:none;stroke:var(--cb-accent);stroke-width:2;opacity:.7;animation:qtStop 5s ease-in-out infinite;animation-delay:1.6s;}
.hero-quota .qt-base{fill:none;stroke:currentColor;stroke-width:1;stroke-dasharray:3 7;opacity:.22;}
@keyframes qtFill{0%,6%{opacity:0;}20%,100%{opacity:1;}}
@keyframes qtStop{0%,32%{opacity:0;}44%,78%{opacity:.8;}88%,100%{opacity:0;}}
@media (max-width:640px){.hero-quota svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-quota *{animation:none!important;} .hero-quota .qt-fill{opacity:.8;}}
`,
  html: `    <div class="qt-band" aria-hidden="true"></div>
    <div class="hero-quota" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="qt-base" d="M40 166H860"/>
        <rect class="qt-cell" x="60" y="110" width="90" height="42" rx="4"/>
        <rect class="qt-cell" x="170" y="110" width="90" height="42" rx="4"/>
        <rect class="qt-cell" x="280" y="110" width="90" height="42" rx="4"/>
        <rect class="qt-cell" x="390" y="110" width="90" height="42" rx="4"/>
        <rect class="qt-cell" x="500" y="110" width="90" height="42" rx="4"/>
        <rect class="qt-cell" x="610" y="110" width="90" height="42" rx="4"/>
        <rect class="qt-cell" x="720" y="110" width="90" height="42" rx="4"/>
        <rect class="qt-fill" x="60" y="110" width="90" height="42" rx="4"/><rect class="qt-fill f2" x="170" y="110" width="90" height="42" rx="4"/><rect class="qt-fill f3" x="280" y="110" width="90" height="42" rx="4"/>
        <path class="qt-limit" d="M380 92V166"/>
        <path class="qt-stop" d="M398 118l74 26M472 118l-74 26"/>
      </svg>
    </div>`,
  mirror: false
};
