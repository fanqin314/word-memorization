'use strict';
/* 眉头：mitigate —— 一阵剧烈冲击撞上层层软垫，振幅被一点点吸收，最后归于平缓。 */
module.exports = {
  css: `
.mg-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-mitigate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-mitigate svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.88;}
.hero-mitigate .mg-wave-base{fill:none;stroke:var(--cb-2);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;opacity:.32;}
.hero-mitigate .mg-wave{fill:none;stroke:var(--cb-2);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:160 300;opacity:.78;animation:mgWave 5s ease-in-out infinite;}
.hero-mitigate .mg-pad{fill:none;stroke:var(--cb-accent);stroke-width:1.8;stroke-linecap:round;opacity:.32;animation:mgPad 3.4s ease-in-out infinite;}
.hero-mitigate .mg-pad.p2{animation-delay:.4s;}
.hero-mitigate .mg-pad.p3{animation-delay:.8s;}
.hero-mitigate .mg-calm{fill:none;stroke:var(--cb-2);stroke-width:1;stroke-dasharray:2 7;opacity:.4;}
.hero-mitigate .mg-dot{fill:var(--cb-accent);opacity:.7;animation:mgDot 5s ease-in-out infinite;}
@keyframes mgWave{0%{stroke-dashoffset:150;}55%,100%{stroke-dashoffset:-330;}}
@keyframes mgPad{0%,100%{opacity:.2;}50%{opacity:.62;}}
@keyframes mgDot{0%,20%{opacity:0;transform:translateX(0);}60%,100%{opacity:.7;transform:translateX(130px);}}
@media (max-width:640px){.hero-mitigate svg{width:160%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-mitigate *{animation:none!important;} .hero-mitigate .mg-wave{stroke-dasharray:none;opacity:.7;}}
`,
  html: `    <div class="mg-band" aria-hidden="true"></div>
    <div class="hero-mitigate" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="mg-calm" d="M172 120H330"/>
        <path class="mg-wave-base" d="M36 120H56L74 48L92 188L110 72L128 158L146 104L162 132L180 120H310"/>
        <path class="mg-wave" d="M36 120H56L74 48L92 188L110 72L128 158L146 104L162 132L180 120H310"/>
        <path class="mg-pad" d="M156 64Q184 120 156 176"/>
        <path class="mg-pad p2" d="M168 80Q192 120 168 160"/>
        <path class="mg-pad p3" d="M180 94Q200 120 180 146"/>
        <circle class="mg-dot" cx="190" cy="120" r="4"/>
      </svg>
    </div>`
};
