'use strict';
/* 眉头：versatile —— 一把工具展开成多种刀头，一物多用、样样在行。 */
module.exports = {
  css: `
.ve-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-versatile{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-versatile svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.84;}
.hero-versatile .ve-handle{fill:var(--cb-2);fill-opacity:.3;stroke:var(--cb-2);stroke-width:1.8;}
.hero-versatile .ve-pivot{fill:var(--cb-accent);fill-opacity:.55;stroke:var(--cb-accent);stroke-width:1.4;}
.hero-versatile .ve-tool{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;transform-box:fill-box;transform-origin:right center;animation:veUnfold 5s ease-in-out infinite;}
.hero-versatile .ve-tool.t2{animation-delay:.5s;}
.hero-versatile .ve-tool.t3{animation-delay:1s;}
.hero-versatile .ve-tool.t4{animation-delay:1.5s;}
.hero-versatile .ve-spark{fill:var(--cb-accent);opacity:.6;}
@keyframes veUnfold{0%,100%{transform:rotate(-8deg);opacity:.8;}50%{transform:rotate(0deg);opacity:1;}}
@media (max-width:640px){.hero-versatile svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-versatile *{animation:none!important;}}
`,
  html: `    <div class="ve-band" aria-hidden="true"></div>
    <div class="hero-versatile" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <rect class="ve-handle" x="150" y="98" width="110" height="16" rx="8"/>
        <circle class="ve-pivot" cx="264" cy="106" r="8"/>
        <g class="ve-tool"><path d="M264 100L330 54l14 8-66 46z"/></g>
        <g class="ve-tool t2"><path d="M264 104h78l10 8-10 8h-78z"/></g>
        <g class="ve-tool t3"><path d="M264 110l72 40-8 12-64-40z"/></g>
        <g class="ve-tool t4"><path d="M264 106l60-56 12 6-58 58z"/></g>
        <circle class="ve-spark" cx="352" cy="50" r="3"/>
        <circle class="ve-spark" cx="356" cy="130" r="2.5"/>
        <circle class="ve-spark" cx="340" cy="42" r="2"/>
      </svg>
    </div>`
};
