'use strict';
/* 眉头：concentrate —— 四散光线从各方汇向一点，交点最亮。
   字母动画：字母从左右两侧向中心「聚拢」，像被吸向焦点。 */
module.exports = {
  css: `
.cc-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-concentrate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-concentrate svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.82;}
.hero-concentrate .cc-ray{fill:none;stroke:var(--cb-2);stroke-width:1.6;stroke-linecap:round;opacity:.5;stroke-dasharray:4 8;animation:ccFlow 3s linear infinite;}
.hero-concentrate .cc-ray.r2{animation-duration:3.8s;}
.hero-concentrate .cc-ray.r3{animation-duration:2.6s;}
.hero-concentrate .cc-focus{fill:var(--cb-accent);fill-opacity:.6;stroke:var(--cb-accent);stroke-width:1.6;animation:ccPulse 3s ease-in-out infinite;}
.hero-concentrate .cc-halo{fill:none;stroke:var(--cb-accent);stroke-width:1.2;opacity:.35;}
@keyframes ccFlow{to{stroke-dashoffset:-48;}}
@keyframes ccPulse{0%,100%{transform:scale(1);opacity:.85;}50%{transform:scale(1.15);opacity:1;}}
/* —— 专属字母动画：两侧向中心聚拢 —— */
.word-anim .letter{opacity:0;animation:ccGather 1.05s cubic-bezier(.3,.9,.4,1) forwards;transform-box:fill-box;transform-origin:center;}
.word-anim .l1{animation-delay:.14s;color:var(--cb-accent);--gx:-30px;}
.word-anim .l2{animation-delay:.22s;color:var(--cb-2);--gx:-24px;}
.word-anim .l3{animation-delay:.30s;color:var(--ink);--gx:-18px;}
.word-anim .l4{animation-delay:.38s;color:var(--cb-accent);--gx:-12px;}
.word-anim .l5{animation-delay:.46s;color:var(--cb-2);--gx:12px;}
.word-anim .l6{animation-delay:.54s;color:var(--ink);--gx:18px;}
.word-anim .l7{animation-delay:.62s;color:var(--cb-accent);--gx:24px;}
.word-anim .l8{animation-delay:.70s;color:var(--cb-2);--gx:30px;}
.word-anim .l9{animation-delay:.78s;color:var(--ink);--gx:34px;}
.word-anim .l10{animation-delay:.86s;color:var(--cb-accent);--gx:38px;}
@keyframes ccGather{0%{opacity:0;transform:translateX(var(--gx)) scale(.8);}60%{opacity:1;transform:translateX(calc(var(--gx) * -.12)) scale(1.06);}100%{opacity:1;transform:translateX(0) scale(1);}}
@media (max-width:640px){.hero-concentrate svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-concentrate *{animation:none!important;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="cc-band" aria-hidden="true"></div>
    <div class="hero-concentrate" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="cc-ray" d="M48 44L164 104"/>
        <path class="cc-ray r2" d="M48 164L164 104"/>
        <path class="cc-ray r3" d="M48 104H164"/>
        <path class="cc-ray" d="M110 36L164 104"/>
        <path class="cc-ray r3" d="M860 52L192 100" style="opacity:.4"/>
        <path class="cc-ray r3" d="M860 156L192 110" style="opacity:.34"/>
        <path class="cc-ray r2" d="M720 30L190 98" style="opacity:.26"/>
        <path class="cc-ray r2" d="M110 172L164 104"/>
        <circle class="cc-halo" cx="176" cy="104" r="26"/>
        <circle class="cc-halo" cx="176" cy="104" r="38" opacity=".2"/>
        <circle class="cc-focus" cx="176" cy="104" r="12" style="transform-box:fill-box;transform-origin:center;"/>
      </svg>
    </div>`,
  mirror: false
};
