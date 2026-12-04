'use strict';
/* 眉头：xenophobia —— 一堵冷墙立起，外面的来者撞上被弹回，墙内的人缩作一团。 */
module.exports = {
  css: `
.xp-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-xenophobia{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-xenophobia svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.8;}
.hero-xenophobia .xp-wall{fill:var(--cb-2);fill-opacity:.16;stroke:var(--cb-2);stroke-width:1.6;opacity:.7;}
.hero-xenophobia .xp-brick{fill:none;stroke:var(--cb-2);stroke-width:1;opacity:.38;}
.hero-xenophobia .xp-outsider{fill:var(--cb-accent);fill-opacity:.42;stroke:var(--cb-accent);stroke-width:1.5;transform-box:fill-box;transform-origin:center;animation:xpBounce 4.5s ease-in-out infinite;}
.hero-xenophobia .xp-outsider.o2{animation-delay:1.5s;}
.hero-xenophobia .xp-bounce{fill:none;stroke:var(--cb-accent);stroke-width:1.4;stroke-linecap:round;stroke-dasharray:3 6;opacity:.5;}
.hero-xenophobia .xp-inside{fill:var(--cb-2);fill-opacity:.3;stroke:var(--cb-2);stroke-width:1.3;opacity:.55;}
@keyframes xpBounce{0%,100%{transform:translateX(0);opacity:.9;}45%{transform:translateX(30px);opacity:1;}70%{transform:translateX(10px);opacity:.9;}}
@media (max-width:640px){.hero-xenophobia svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-xenophobia *{animation:none!important;}}
`,
  html: `    <div class="xp-band" aria-hidden="true"></div>
    <div class="hero-xenophobia" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <rect class="xp-wall" x="176" y="52" width="22" height="128" rx="3"/>
        <path class="xp-brick" d="M176 84h22M176 116h22M176 148h22"/>
        <path class="xp-bounce" d="M66 116Q120 96 170 112"/>
        <path class="xp-bounce" d="M74 148Q126 132 170 144" opacity=".6"/>
        <circle class="xp-outsider" cx="60" cy="116" r="8"/>
        <circle class="xp-outsider o2" cx="70" cy="148" r="6"/>
        <circle class="xp-inside" cx="204" cy="118" r="7"/>
        <circle class="xp-inside" cx="216" cy="130" r="6"/>
        <circle class="xp-inside" cx="210" cy="102" r="5"/>
        <path class="xp-brick" d="M20 182H870" style="opacity:.22"/>
        <circle class="xp-inside" cx="330" cy="150" r="5" style="opacity:.5"/>
        <circle class="xp-inside" cx="392" cy="158" r="4" style="opacity:.42"/>
        <circle class="xp-inside" cx="560" cy="152" r="5" style="opacity:.34"/>
        <circle class="xp-inside" cx="640" cy="160" r="4" style="opacity:.3"/>
        <circle class="xp-inside" cx="740" cy="148" r="5" style="opacity:.26"/>
        <circle class="xp-inside" cx="820" cy="158" r="4" style="opacity:.22"/>
        <path class="xp-brick" d="M300 168h80M520 172h120M700 164h150" style="opacity:.16"/>
      </svg>
    </div>`,
  mirror: false
};
