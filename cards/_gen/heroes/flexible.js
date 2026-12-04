'use strict';
/* 眉头：flexible —— 竹竿压弯成弧而不断，多个角度可切换。
   字母动画：字母像柔韧的竹节一样左右弯一下再弹回——「能弯不断」的质感。 */
module.exports = {
  css: `
.fl-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-flexible{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-flexible svg{position:absolute;left:0;right:0;bottom:4px;width:100%;height:auto;opacity:.85;}
.hero-flexible .fl-rod{fill:none;stroke:var(--cb-accent);stroke-width:4;stroke-linecap:round;transform-box:fill-box;transform-origin:right center;animation:flBend 5s ease-in-out infinite;}
.hero-flexible .fl-node{fill:none;stroke:currentColor;stroke-width:1.4;opacity:.34;}
.hero-flexible .fl-anchor{fill:var(--cb-2);fill-opacity:.35;stroke:var(--cb-2);stroke-width:2;}
.hero-flexible .fl-slot{fill:none;stroke:currentColor;stroke-width:1.3;stroke-dasharray:3 6;opacity:.3;}
@keyframes flBend{0%,100%{transform:rotate(0deg);}50%{transform:rotate(-12deg);}}
/* —— 专属字母动画：竹节弯折后弹回 —— */
.word-anim .letter{opacity:0;animation:flSpring 1s cubic-bezier(.3,1.4,.5,1) forwards;}
.word-anim .l1{animation-delay:.08s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.18s;color:var(--ink);}
.word-anim .l3{animation-delay:.28s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.38s;color:var(--ink);}
.word-anim .l5{animation-delay:.48s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.58s;color:var(--ink);}
.word-anim .l7{animation-delay:.68s;color:var(--cb-accent);}
.word-anim .l8{animation-delay:.78s;color:var(--ink);}
@keyframes flSpring{0%{opacity:0;transform:translateX(-14px) rotate(-12deg) scaleX(.7);}60%{opacity:1;transform:translateX(6px) rotate(5deg) scaleX(1.08);}100%{opacity:1;transform:translate(0,0) rotate(0) scaleX(1);}}
@media (max-width:640px){.hero-flexible svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-flexible *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="fl-band" aria-hidden="true"></div>
    <div class="hero-flexible" aria-hidden="true">
      <svg viewBox="0 0 900 210" preserveAspectRatio="none" role="presentation">
        <path class="fl-slot" d="M96 190h180"/>
        <path class="fl-rod" d="M110 176q70-96 152-46"/>
        <path class="fl-node" d="M132 152l8 8M160 130l8 8M190 122l8 8M220 126l8 8"/>
        <rect class="fl-anchor" x="256" y="118" width="18" height="18" rx="4"/>
        <path class="fl-node" d="M110 190v-14M154 190v-10M198 190v-6"/>
      </svg>
    </div>`
};
