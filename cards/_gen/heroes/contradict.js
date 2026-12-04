'use strict';
/* 眉头：contradict —— 两个各执一词的气泡对峙，中间闪电劈开；对齐「说相反的话」。 */
module.exports = {
  css: `
.cd-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:4;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-contradict{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-contradict svg{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:min(780px,100%);height:auto;opacity:.72;}
.hero-contradict .cd-bubble{fill:currentColor;fill-opacity:.07;stroke:currentColor;stroke-opacity:.28;stroke-width:2;}
.hero-contradict .cd-mark{fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;opacity:.42;}
.hero-contradict .cd-side{transform-box:fill-box;transform-origin:center;}
.hero-contradict .cd-side.l{animation:cdNodL 3.6s ease-in-out infinite;}
.hero-contradict .cd-side.r{animation:cdNodR 3.6s ease-in-out infinite;}
.hero-contradict .cd-bolt{fill:none;stroke:var(--cb-accent);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;opacity:0;animation:cdFlash 3.6s ease-out infinite;}
@keyframes cdNodL{0%,100%{transform:rotate(0);}40%{transform:rotate(-3deg);}60%{transform:rotate(1deg);}}
@keyframes cdNodR{0%,100%{transform:rotate(0);}40%{transform:rotate(3deg);}60%{transform:rotate(-1deg);}}
@keyframes cdFlash{0%,58%{opacity:0;}66%{opacity:.9;}80%{opacity:.35;}100%{opacity:0;}}
@media (max-width:640px){.hero-contradict svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-contradict *{animation:none!important;}}
`,
  html: `    <div class="cd-band" aria-hidden="true"></div>
    <div class="hero-contradict" aria-hidden="true">
      <svg viewBox="0 0 780 190" preserveAspectRatio="none" role="presentation">
        <g class="cd-side l">
          <rect class="cd-bubble" x="50" y="40" width="210" height="90" rx="22"/>
          <path class="cd-bubble" d="M156 130l-12 22 42-22z"/>
          <path class="cd-mark" d="M112 86l18 18 34-36"/>
        </g>
        <g class="cd-side r">
          <rect class="cd-bubble" x="520" y="40" width="210" height="90" rx="22"/>
          <path class="cd-bubble" d="M624 130l12 22-42-22z"/>
          <path class="cd-mark" d="M578 68l36 36M614 68l-36 36"/>
        </g>
        <path class="cd-bolt" d="M394 22l-22 54h26l-20 64 48-74h-26l18-44z"/>
      </svg>
    </div>`,
  mirror: false
};
