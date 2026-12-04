'use strict';
/* 眉头：ubiquitous —— 网格处处亮起点，此处灭了彼处又亮，无处不在。 */
module.exports = {
  css: `
.ub-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-ubiquitous{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-ubiquitous svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.8;}
.hero-ubiquitous .ub-grid{fill:none;stroke:currentColor;stroke-width:.9;opacity:.16;}
.hero-ubiquitous .ub-ring{fill:none;stroke:var(--cb-2);stroke-width:1.3;opacity:.34;}
.hero-ubiquitous .ub-dot{fill:var(--cb-accent);transform-box:fill-box;transform-origin:center;animation:ubBlink 4s ease-in-out infinite;}
.hero-ubiquitous .ub-dot.d2{animation-delay:.6s;}
.hero-ubiquitous .ub-dot.d3{animation-delay:1.2s;}
.hero-ubiquitous .ub-dot.d4{animation-delay:1.8s;}
.hero-ubiquitous .ub-dot.d5{animation-delay:2.4s;}
.hero-ubiquitous .ub-dot.d6{animation-delay:3s;}
@keyframes ubBlink{0%,100%{opacity:.9;transform:scale(1);}50%{opacity:1;transform:scale(.72);}}
@media (max-width:640px){.hero-ubiquitous svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-ubiquitous *{animation:none!important;}}
`,
  html: `    <div class="ub-band" aria-hidden="true"></div>
    <div class="hero-ubiquitous" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ub-grid" d="M40 44H304M40 80H304M40 116H304M40 152H304M72 24V172M132 24V172M192 24V172M252 24V172"/>
        <circle class="ub-ring" cx="72" cy="44" r="15"/>
        <circle class="ub-ring" cx="132" cy="80" r="15"/>
        <circle class="ub-ring" cx="192" cy="116" r="15"/>
        <circle class="ub-ring" cx="252" cy="152" r="15"/>
        <circle class="ub-dot" cx="72" cy="44" r="6"/>
        <circle class="ub-dot d2" cx="132" cy="80" r="5"/>
        <circle class="ub-dot d3" cx="192" cy="116" r="6"/>
        <circle class="ub-dot d4" cx="252" cy="152" r="5"/>
        <circle class="ub-dot d5" cx="192" cy="44" r="4"/>
        <circle class="ub-dot d6" cx="72" cy="152" r="4"/>
      </svg>
    </div>`
};
