'use strict';
/* 眉头装饰：consume —— 一排资源条由满渐空，细粒向上飘散；呼应「拿走用光」。 */
module.exports = {
  css: `
.hero-consume{position:absolute;left:0;right:0;bottom:0;height:140px;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-consume svg{display:block;width:100%;height:100%;}
.co-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-consume .co-base{fill:none;stroke:currentColor;stroke-width:1.2;opacity:.14;}
.hero-consume .co-cell{fill:currentColor;fill-opacity:.2;transform-box:fill-box;transform-origin:bottom;animation:coDrain 7s ease-in-out infinite;}
.hero-consume .co-sun{fill:none;stroke:var(--cb-accent);stroke-width:1.5;opacity:.22;}
.hero-consume .co-ray{stroke:var(--cb-accent);stroke-width:1.2;opacity:.18;stroke-linecap:round;}
.hero-consume .co-mote{fill:var(--cb-accent);opacity:0;animation:coFloat 5s ease-out infinite;}
@keyframes coDrain{0%,12%{transform:scaleY(1);fill-opacity:.22;}70%,100%{transform:scaleY(.16);fill-opacity:.06;}}
@keyframes coFloat{0%{opacity:0;transform:translateY(0);}20%{opacity:.5;}100%{opacity:0;transform:translateY(-70px);}}
@media (max-width:640px){.hero-consume{height:92px;}}
@media (prefers-reduced-motion:reduce){.hero-consume *{animation:none!important;}}
`,
  html: `    <div class="co-band" aria-hidden="true"></div>
    <div class="hero-consume" aria-hidden="true">
      <svg viewBox="0 0 900 140" preserveAspectRatio="xMidYMax slice" role="presentation">
        <g class="co-sun">
          <path d="M760 70a26 26 0 0 1 52 0"/>
          <path d="M760 70h52"/>
        </g>
        <g class="co-ray">
          <path d="M786 32v-9M748 44l-7-7M824 44l7-7"/>
        </g>
        <path class="co-base" d="M70 112H830"/>
        <g>
          <rect class="co-cell" style="animation-delay:0s"    x="90"  y="52" width="26" height="60" rx="4"/>
          <rect class="co-cell" style="animation-delay:-.6s"  x="150" y="52" width="26" height="60" rx="4"/>
          <rect class="co-cell" style="animation-delay:-1.2s" x="210" y="52" width="26" height="60" rx="4"/>
          <rect class="co-cell" style="animation-delay:-1.8s" x="270" y="52" width="26" height="60" rx="4"/>
          <rect class="co-cell" style="animation-delay:-2.4s" x="330" y="52" width="26" height="60" rx="4"/>
          <rect class="co-cell" style="animation-delay:-3s"   x="390" y="52" width="26" height="60" rx="4"/>
          <rect class="co-cell" style="animation-delay:-3.6s" x="450" y="52" width="26" height="60" rx="4"/>
          <rect class="co-cell" style="animation-delay:-4.2s" x="510" y="52" width="26" height="60" rx="4"/>
          <rect class="co-cell" style="animation-delay:-4.8s" x="570" y="52" width="26" height="60" rx="4"/>
          <rect class="co-cell" style="animation-delay:-5.4s" x="630" y="52" width="26" height="60" rx="4"/>
          <rect class="co-cell" style="animation-delay:-6s"   x="690" y="52" width="26" height="60" rx="4"/>
        </g>
        <circle class="co-mote" style="animation-delay:.2s" cx="150" cy="56" r="2.6"/>
        <circle class="co-mote" style="animation-delay:1.4s" cx="330" cy="60" r="2.2"/>
        <circle class="co-mote" style="animation-delay:2.6s" cx="510" cy="54" r="2.8"/>
        <circle class="co-mote" style="animation-delay:3.8s" cx="690" cy="58" r="2.4"/>
      </svg>
    </div>`,
  mirror: false
};
