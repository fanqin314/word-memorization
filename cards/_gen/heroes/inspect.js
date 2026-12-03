'use strict';
/* 眉头装饰场景：inspect —— 3×3 方格，一道扫描线自上而下，格子依次被点亮。 */
module.exports = {
  css: `
.hero-inspect{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-inspect svg{position:absolute;left:4%;top:12%;width:clamp(100px,15vw,158px);height:auto;display:block;}
.hero-inspect .hi-cell{fill:none;stroke:currentColor;stroke-width:1;opacity:.14;animation:hiGlow 4s linear infinite;}
.hero-inspect .hi-c1{animation-delay:0s;}
.hero-inspect .hi-c2{animation-delay:.16s;}
.hero-inspect .hi-c3{animation-delay:.32s;}
.hero-inspect .hi-c4{animation-delay:1.35s;}
.hero-inspect .hi-c5{animation-delay:1.51s;}
.hero-inspect .hi-c6{animation-delay:1.67s;}
.hero-inspect .hi-c7{animation-delay:2.7s;}
.hero-inspect .hi-c8{animation-delay:2.86s;}
.hero-inspect .hi-c9{animation-delay:3.02s;}
.hero-inspect .hi-scan{fill:currentColor;opacity:.22;animation:hiScan 4s linear infinite;}
@keyframes hiGlow{
  0%{opacity:.14;stroke-width:1;}
  5%{opacity:.22;stroke-width:1.8;}
  16%{opacity:.14;stroke-width:1;}
  100%{opacity:.14;stroke-width:1;}
}
@keyframes hiScan{
  0%{transform:translateY(6px);opacity:0;}
  6%{opacity:.22;}
  88%{opacity:.22;}
  100%{transform:translateY(150px);opacity:0;}
}
@media (max-width:640px){.hero-inspect svg{left:4%;top:16%;}}
@media (prefers-reduced-motion:reduce){.hero-inspect *{animation:none!important;}}
`,
  html: `    <div class="hero-inspect" aria-hidden="true">
      <svg viewBox="0 0 170 170" role="presentation">
        <rect class="hi-cell hi-c1" x="10" y="10" width="40" height="40" rx="3"/>
        <rect class="hi-cell hi-c2" x="60" y="10" width="40" height="40" rx="3"/>
        <rect class="hi-cell hi-c3" x="110" y="10" width="40" height="40" rx="3"/>
        <rect class="hi-cell hi-c4" x="10" y="60" width="40" height="40" rx="3"/>
        <rect class="hi-cell hi-c5" x="60" y="60" width="40" height="40" rx="3"/>
        <rect class="hi-cell hi-c6" x="110" y="60" width="40" height="40" rx="3"/>
        <rect class="hi-cell hi-c7" x="10" y="110" width="40" height="40" rx="3"/>
        <rect class="hi-cell hi-c8" x="60" y="110" width="40" height="40" rx="3"/>
        <rect class="hi-cell hi-c9" x="110" y="110" width="40" height="40" rx="3"/>
        <rect class="hi-scan" x="6" y="0" width="158" height="1.5"/>
      </svg>
    </div>`
};
