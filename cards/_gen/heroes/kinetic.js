'use strict';
/* 眉头：kinetic —— 飞轮持续旋转，能量沿外圈甩出火花。 */
module.exports = {
  css: `
.kn-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-kinetic{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-kinetic svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.9;}
.hero-kinetic .kn-wheel{transform-box:fill-box;transform-origin:center;animation:knSpin 3.4s linear infinite;}
.hero-kinetic .kn-wheel *{fill:none;stroke:var(--cb-2);stroke-width:2;stroke-linecap:round;opacity:.7;}
.hero-kinetic .kn-hub{fill:var(--cb-accent);fill-opacity:.6;stroke:var(--cb-accent);stroke-width:1.6;opacity:.9;}
.hero-kinetic .kn-arc{fill:none;stroke:var(--cb-accent);stroke-width:1.8;stroke-linecap:round;stroke-dasharray:7 11;opacity:.5;animation:knArc 2.6s linear infinite;}
.hero-kinetic .kn-arc.a2{stroke:var(--cb-2);opacity:.3;animation-duration:3.8s;}
.hero-kinetic .kn-spark{fill:var(--cb-accent);animation:knSpark 2.4s ease-out infinite;}
@keyframes knSpin{to{transform:rotate(360deg);}}
@keyframes knArc{to{stroke-dashoffset:-72;}}
@keyframes knSpark{0%{transform:translate(0,0);opacity:0;}18%{opacity:.95;}100%{transform:translate(var(--sx),var(--sy));opacity:0;}}
@media (max-width:640px){.hero-kinetic svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-kinetic *{animation:none!important;}}
`,
  html: `    <div class="kn-band" aria-hidden="true"></div>
    <div class="hero-kinetic" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="kn-arc" d="M170 30A78 78 0 1 1 92 108"/>
        <path class="kn-arc a2" d="M248 108A78 78 0 0 1 170 186"/>
        <g class="kn-wheel">
          <circle cx="170" cy="108" r="48"/>
          <circle cx="170" cy="108" r="36" opacity=".45"/>
          <path d="M170 60V156M122 108H218M136 74L204 142M204 74L136 142"/>
        </g>
        <circle class="kn-hub" cx="170" cy="108" r="9"/>
        <circle class="kn-spark" style="--sx:-44px;--sy:-40px;animation-delay:0s" cx="212" cy="76" r="3.5"/>
        <circle class="kn-spark" style="--sx:48px;--sy:-26px;animation-delay:.6s" cx="206" cy="146" r="3"/>
        <circle class="kn-spark" style="--sx:-38px;--sy:44px;animation-delay:1.2s" cx="128" cy="76" r="3.5"/>
        <circle class="kn-spark" style="--sx:40px;--sy:38px;animation-delay:1.8s" cx="132" cy="146" r="3"/>
      </svg>
    </div>`
};
