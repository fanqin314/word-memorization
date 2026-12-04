'use strict';
/* 眉头：inspect —— 货物沿传送带逐件通过检测门，过关的箱子亮起对勾。 */
module.exports = {
  css: `
.in-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-inspect{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-inspect svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.76;}
.hero-inspect .in-belt{fill:none;stroke:currentColor;stroke-width:1.2;stroke-dasharray:5 7;opacity:.2;}
.hero-inspect .in-roller{fill:currentColor;opacity:.16;}
.hero-inspect .in-gate{fill:none;stroke:var(--cb-accent);stroke-width:2;stroke-linecap:round;stroke-opacity:.65;animation:inGate 1.5s ease-in-out infinite;}
.hero-inspect .in-scan{stroke:var(--cb-accent);stroke-width:1.6;stroke-linecap:round;opacity:.5;animation:inScan 1.5s linear infinite;}
.hero-inspect .in-item{animation:inMove 6s linear infinite;}
.hero-inspect .in-box{fill:var(--cb-2);fill-opacity:.1;stroke:var(--cb-2);stroke-opacity:.5;stroke-width:1.6;}
.hero-inspect .in-check{fill:none;stroke:var(--cb-accent);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;animation:inCheck 6s linear infinite;}
@keyframes inMove{from{transform:translateX(60px);}to{transform:translateX(836px);}}
@keyframes inCheck{0%,53%{opacity:0;}58%,84%{opacity:.95;}88%,100%{opacity:0;}}
@keyframes inGate{0%,100%{stroke-opacity:.45;}50%{stroke-opacity:.9;}}
@keyframes inScan{0%{transform:translateY(0);opacity:0;}20%{opacity:.5;}80%{opacity:.5;}100%{transform:translateY(46px);opacity:0;}}
@media (max-width:640px){.hero-inspect svg{width:165%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-inspect *{animation:none!important;}}
`,
  html: `    <div class="in-band" aria-hidden="true"></div>
    <div class="hero-inspect" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="in-belt" d="M60 148H840M60 176H840"/>
        <circle class="in-roller" cx="80" cy="162" r="3.5"/><circle class="in-roller" cx="150" cy="162" r="3.5"/>
        <circle class="in-roller" cx="220" cy="162" r="3.5"/><circle class="in-roller" cx="290" cy="162" r="3.5"/>
        <circle class="in-roller" cx="360" cy="162" r="3.5"/><circle class="in-roller" cx="430" cy="162" r="3.5"/>
        <circle class="in-roller" cx="500" cy="162" r="3.5"/><circle class="in-roller" cx="570" cy="162" r="3.5"/>
        <circle class="in-roller" cx="640" cy="162" r="3.5"/><circle class="in-roller" cx="710" cy="162" r="3.5"/>
        <circle class="in-roller" cx="780" cy="162" r="3.5"/><circle class="in-roller" cx="850" cy="162" r="3.5"/>
        <g class="in-item" style="animation-delay:0s">
          <rect class="in-box" x="0" y="106" width="46" height="38" rx="3"/>
          <path class="in-check" style="animation-delay:0s" d="M11 125l8 9 17-20"/>
        </g>
        <g class="in-item" style="animation-delay:-1.5s">
          <rect class="in-box" x="0" y="106" width="46" height="38" rx="3"/>
          <path class="in-check" style="animation-delay:-1.5s" d="M11 125l8 9 17-20"/>
        </g>
        <g class="in-item" style="animation-delay:-3s">
          <rect class="in-box" x="0" y="106" width="46" height="38" rx="3"/>
          <path class="in-check" style="animation-delay:-3s" d="M11 125l8 9 17-20"/>
        </g>
        <g class="in-item" style="animation-delay:-4.5s">
          <rect class="in-box" x="0" y="106" width="46" height="38" rx="3"/>
          <path class="in-check" style="animation-delay:-4.5s" d="M11 125l8 9 17-20"/>
        </g>
        <path class="in-gate" d="M438 148V98Q438 92 444 92H486Q492 92 492 98V148"/>
        <path class="in-scan" d="M444 104H486"/>
      </svg>
    </div>`,
  mirror: false
};
