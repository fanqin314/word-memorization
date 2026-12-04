'use strict';
/* 眉头：correlate —— 两条同相波形同步起伏，竖线把对应点连起来。 */
module.exports = {
  css: `
.cr-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-correlate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-correlate svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.66;}
.hero-correlate .cr-wave{fill:none;stroke:currentColor;stroke-width:2;stroke-dasharray:10 8;opacity:.3;animation:crFlow 4s linear infinite;}
.hero-correlate .cr-wave.b{stroke:var(--cb-2);stroke-opacity:.55;animation-delay:-.5s;}
.hero-correlate .cr-link{stroke:currentColor;stroke-width:1;stroke-dasharray:3 6;opacity:.2;}
.hero-correlate .cr-dot{fill:var(--cb-accent);opacity:.5;transform-box:fill-box;transform-origin:center;animation:crPulse 3s ease-in-out infinite;}
@keyframes crFlow{to{stroke-dashoffset:-72;}}
@keyframes crPulse{0%,100%{opacity:.2;transform:scale(.7);}50%{opacity:.8;transform:scale(1.25);}}
@media (max-width:640px){.hero-correlate svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-correlate *{animation:none!important;}}
`,
  html: `    <div class="cr-band" aria-hidden="true"></div>
    <div class="hero-correlate" aria-hidden="true">
      <svg viewBox="0 0 900 190" preserveAspectRatio="none" role="presentation">
        <path class="cr-wave" d="M0 60Q112 20 225 60T450 60T675 60T900 60"/>
        <path class="cr-wave b" d="M0 140Q112 100 225 140T450 140T675 140T900 140"/>
        <g class="cr-link">
          <path d="M225 60V140M450 60V140M675 60V140"/>
        </g>
        <circle class="cr-dot" cx="225" cy="60" r="6"/>
        <circle class="cr-dot" style="animation-delay:-1s" cx="450" cy="60" r="6"/>
        <circle class="cr-dot" style="animation-delay:-2s" cx="675" cy="60" r="6"/>
        <circle class="cr-dot" style="animation-delay:-.5s" cx="225" cy="140" r="6"/>
        <circle class="cr-dot" style="animation-delay:-1.5s" cx="450" cy="140" r="6"/>
        <circle class="cr-dot" style="animation-delay:-2.5s" cx="675" cy="140" r="6"/>
      </svg>
    </div>`,
  mirror: false
};
