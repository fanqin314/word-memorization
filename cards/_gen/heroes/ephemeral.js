'use strict';
/* 眉头：ephemeral —— 叶尖露珠渐次消散，细粒上飘即逝；贴「只存在一天」的词根。 */
module.exports = {
  css: `
.ep-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-ephemeral{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-ephemeral svg{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:min(820px,100%);height:auto;opacity:.7;}
.hero-ephemeral .ep-leaf{fill:var(--cb-accent);fill-opacity:.11;stroke:currentColor;stroke-opacity:.32;stroke-width:1.8;}
.hero-ephemeral .ep-vein{fill:none;stroke:currentColor;stroke-opacity:.18;stroke-width:1.2;}
.hero-ephemeral .ep-dew{fill:#5B8E7D;fill-opacity:.78;stroke:var(--ink);stroke-opacity:.35;stroke-width:1.6;transform-box:fill-box;transform-origin:center;animation:epFade 4.2s ease-in-out infinite;}
.hero-ephemeral .ep-glint{fill:#fff;opacity:.5;animation:epFade 4.2s ease-in-out infinite;}
.hero-ephemeral .ep-mote{fill:var(--cb-accent);opacity:0;animation:epFloat 4.2s ease-out infinite;}
@keyframes epFade{0%,45%{opacity:1;transform:scale(1);}80%,100%{opacity:.38;transform:scale(.62);}}
@keyframes epFloat{0%{opacity:0;transform:translateY(0);}25%{opacity:.55;}100%{opacity:0;transform:translateY(-60px) translateX(12px);}}
@media (max-width:640px){.hero-ephemeral svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-ephemeral *{animation:none!important;}}
`,
  html: `    <div class="ep-band" aria-hidden="true"></div>
    <div class="hero-ephemeral" aria-hidden="true">
      <svg viewBox="0 0 820 190" preserveAspectRatio="none" role="presentation">
        <path class="ep-leaf" d="M70 150Q250 46 470 110Q300 172 70 150z"/>
        <path class="ep-vein" d="M70 150Q270 106 470 110"/>
        <circle class="ep-dew" cx="200" cy="142" r="18"/>
        <path class="ep-vein" d="M300 130Q470 118 640 96T800 84" style="opacity:.22;stroke-dasharray:4 9"/>
        <circle class="ep-glint" cx="194" cy="136" r="4"/>
        <circle class="ep-mote" style="animation-delay:.4s" cx="210" cy="128" r="3"/>
        <circle class="ep-mote" style="animation-delay:1.3s" cx="240" cy="118" r="2.5"/>
        <circle class="ep-mote" style="animation-delay:2.2s" cx="270" cy="134" r="3"/>
        <circle class="ep-mote" style="animation-delay:3.1s" cx="300" cy="116" r="2.2"/>
        <circle class="ep-mote" style="animation-delay:.9s" cx="520" cy="104" r="4.4"/>
        <circle class="ep-mote" style="animation-delay:1.8s" cx="600" cy="132" r="3.8"/>
        <circle class="ep-mote" style="animation-delay:2.7s" cx="672" cy="98" r="4.6"/>
        <circle class="ep-mote" style="animation-delay:3.6s" cx="740" cy="126" r="3.6"/>
        <circle class="ep-mote" style="animation-delay:4.3s" cx="790" cy="92" r="4.2"/>
      </svg>
    </div>`,
  mirror: false
};
