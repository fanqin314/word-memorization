'use strict';
/* 眉头：adverse —— 逆风：风浪从右向左涌来，一枚船头/尖角顶住不退。 */
module.exports = {
  css: `
.ad-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-adverse{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-adverse svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.62;}
.hero-adverse .av-wave{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:9 13;opacity:.26;animation:avWind 4.5s linear infinite;}
.hero-adverse .av-wave.w2{animation-duration:5.8s;opacity:.2;}
.hero-adverse .av-wave.w3{animation-duration:3.7s;opacity:.14;}
.hero-adverse .av-hull{fill:var(--cb-2);fill-opacity:.28;stroke:var(--cb-2);stroke-opacity:.5;stroke-width:2;}
.hero-adverse .av-gust{fill:none;stroke:var(--cb-2);stroke-width:2;stroke-linecap:round;stroke-dasharray:6 10;opacity:.32;animation:avWind 3s linear infinite;}
.hero-adverse .av-spark{fill:var(--cb-2);opacity:.45;}
@keyframes avWind{to{stroke-dashoffset:-88;}}
@media (max-width:640px){.hero-adverse svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-adverse *{animation:none!important;}}
`,
  html: `    <div class="ad-band" aria-hidden="true"></div>
    <div class="hero-adverse" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="av-wave" d="M900 60Q780 36 660 60T420 60T180 60T-60 60"/>
        <path class="av-wave w2" d="M900 104Q780 80 660 104T420 104T180 104T-60 104"/>
        <path class="av-wave w3" d="M900 148Q780 124 660 148T420 148T180 148T-60 148"/>
        <path class="av-gust" d="M880 76H700M860 120H690M890 164H720"/>
        <path class="av-hull" d="M410 92l-40 34 40 34z"/>
        <path class="av-hull" d="M410 92l40 34-40 34z" style="fill-opacity:.1"/>
        <circle class="av-spark" cx="386" cy="126" r="3"/>
      </svg>
    </div>`,
  mirror: false
};
