'use strict';
/* 眉头：dilemma —— 岔路口，两条路各一块路牌，人犹豫不决。
   字母动画：字母左右「分家」后回到中间——两难拉扯的质感。 */
module.exports = {
  css: `
.dl-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero::before{display:none!important;}
.hero-dilemma{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-dilemma svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.82;}
.hero-dilemma .dl-road{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;opacity:.4;}
.hero-dilemma .dl-dash{fill:none;stroke:var(--cb-2);stroke-width:1.2;stroke-dasharray:4 8;opacity:.55;animation:suTrail 3s linear infinite;}
.hero-dilemma .dl-sign{fill:var(--cb-3);fill-opacity:.3;stroke:var(--cb-3);stroke-width:1.5;}
.hero-dilemma .dl-post{stroke:currentColor;stroke-width:1.6;opacity:.5;}
.hero-dilemma .dl-foot{fill:none;stroke:var(--cb-accent);stroke-width:1.5;stroke-linecap:round;opacity:.7;}
@keyframes suTrail{to{stroke-dashoffset:-48;}}
/* —— 专属字母动画：左右拉扯、最终回到中间 —— */
.word-anim .letter{opacity:0;animation:dlTug 1.15s cubic-bezier(.3,.85,.4,1) forwards;}
.word-anim .l1{animation-delay:.10s;color:var(--cb-3);--dx:-24px;}
.word-anim .l2{animation-delay:.20s;color:var(--ink);--dx:22px;}
.word-anim .l3{animation-delay:.30s;color:var(--cb-2);--dx:-20px;}
.word-anim .l4{animation-delay:.40s;color:var(--ink);--dx:18px;}
.word-anim .l5{animation-delay:.50s;color:var(--cb-3);--dx:-16px;}
.word-anim .l6{animation-delay:.60s;color:var(--ink);--dx:16px;}
.word-anim .l7{animation-delay:.70s;color:var(--cb-2);--dx:-18px;}
@keyframes dlTug{0%{opacity:0;transform:translateX(var(--dx)) scale(.85);}45%{opacity:1;transform:translateX(var(--dx));}70%{transform:translateX(calc(var(--dx) * -.18)) rotate(3deg);}100%{opacity:1;transform:translateX(0) rotate(0);}}
@media (max-width:640px){.hero-dilemma svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-dilemma *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="dl-band" aria-hidden="true"></div>
    <div class="hero-dilemma" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="dl-road" d="M450 192V150Q450 118 396 96T250 66"/>
        <path class="dl-road" d="M450 150Q450 118 504 96T650 66"/>
        <path class="dl-dash" d="M450 186V150Q450 118 398 98T256 70"/>
        <path class="dl-dash" d="M450 150Q450 118 502 98T644 70"/>
        <path class="dl-post" d="M250 66v-38M650 66v-38" fill="none"/>
        <rect class="dl-sign" x="196" y="8" width="88" height="24" rx="3"/>
        <rect class="dl-sign" x="616" y="8" width="88" height="24" rx="3" style="fill-opacity:.2;"/>
        <path class="dl-foot" d="M436 186l-8-12m28 12 8-12m-16-6-8-12m24 12 8-12"/>
        </svg>
    </div>`,
  mirror: false
};
