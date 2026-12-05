'use strict';
/* 眉头：admit —— 左上角一只被碰倒的水壶，地上摊开一滩水并向外荡开涟漪，
   右下角一个低着头的小孩。单主体（一次认错），不镜像。
   字母动画：字母先低头下沉，再抬起来把话说清。 */
module.exports = {
  css: `
.ad-band{position:absolute;top:0;left:0;right:0;height:14px;z-index:3;pointer-events:none;border-bottom:2px solid var(--cb-accent);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 6px,transparent 6px 7px,var(--cb-accent) 7px 9px,transparent 9px 26px);opacity:.5;}
.hero-admit{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-admit svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.92;}
.hero-admit .ad-jug{fill:var(--cb-accent);fill-opacity:.22;stroke:var(--cb-accent);stroke-width:2.4;stroke-linejoin:round;transform-box:fill-box;transform-origin:100% 100%;}
.hero-admit .ad-spout{fill:none;stroke:var(--cb-accent);stroke-width:2;stroke-linecap:round;}
.hero-admit .ad-pour{fill:none;stroke:var(--cb-2);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:7 8;opacity:.7;animation:adPour 1.6s linear infinite;}
.hero-admit .ad-pool{fill:var(--cb-2);fill-opacity:.28;stroke:var(--cb-2);stroke-width:2;}
.hero-admit .ad-ripple{fill:none;stroke:var(--cb-2);stroke-width:1.6;opacity:.5;transform-box:fill-box;transform-origin:center;animation:adRing 4.2s ease-out infinite;}
.hero-admit .ad-ripple.b{animation-delay:-2.1s;}
.hero-admit .ad-kid{fill:var(--cb-accent);fill-opacity:.25;stroke:var(--cb-accent);stroke-width:2.2;}
.hero-admit .ad-arm{fill:none;stroke:var(--cb-accent);stroke-width:2.2;stroke-linecap:round;}
.hero-admit .ad-pool2{fill:none;stroke:var(--cb-2);stroke-width:1.4;opacity:.45;}
.hero-admit .ad-floor{fill:none;stroke:var(--cb-accent);stroke-width:1.4;opacity:.2;}
.hero-admit .ad-drop{fill:var(--cb-2);opacity:.6;animation:adDrop 2.6s ease-in infinite;}
@keyframes adPour{to{stroke-dashoffset:-45;}}
@keyframes adRing{0%{transform:scale(.55);opacity:.6;}70%{transform:scale(1.35);opacity:.12;}100%{transform:scale(1.5);opacity:0;}}
@keyframes adDrop{0%{opacity:0;transform:translateY(-6px);}30%{opacity:.7;}100%{opacity:0;transform:translateY(16px);}}
/* —— 专属字母动画：先低头沉下去，再抬起来，最后停在一个「认了」的位置 —— */
.word-anim .letter{opacity:0;animation:adSink 1.15s cubic-bezier(.3,1.06,.5,1) forwards;}
.word-anim .l1{animation-delay:.03s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.13s;color:var(--ink);}
.word-anim .l3{animation-delay:.23s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.33s;color:var(--ink);}
.word-anim .l5{animation-delay:.45s;color:var(--cb-accent);}
@keyframes adSink{0%{opacity:0;transform:translateY(-12px) rotate(-4deg);}42%{opacity:.8;transform:translateY(8px) rotate(1.6deg);}66%{opacity:1;transform:translateY(4px) rotate(.4deg);}84%{transform:translateY(1.4px) rotate(-.2deg);}100%{opacity:1;transform:translateY(0) rotate(0);}}
@media (max-width:640px){.hero-admit svg{width:158%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-admit *{animation:none!important;}.hero-admit .ad-pour{stroke-dasharray:none;opacity:.5;}.hero-admit .ad-ripple{opacity:.35;}.hero-admit .ad-drop{opacity:.4;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="ad-band" aria-hidden="true"></div>
    <div class="hero-admit" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ad-floor" d="M0 186H900"/>
        <g class="ad-jug">
          <path d="M34 84h54l-7 48a11 11 0 0 1-11 9H52a11 11 0 0 1-11-9z"/>
          <path d="M88 94h13l11-12"/>
        </g>
        <path class="ad-spout" d="M110 89l9-6"/>
        <path class="ad-pour" d="M114 88q10 16 8 34"/>
        <ellipse class="ad-pool" cx="150" cy="180" rx="70" ry="10"/>
        <ellipse class="ad-pool2" cx="150" cy="180" rx="50" ry="6.5"/>
        <ellipse class="ad-pool2" cx="150" cy="180" rx="34" ry="4"/>
        <ellipse class="ad-ripple" cx="152" cy="180" rx="40" ry="5.5"/>
        <ellipse class="ad-ripple b" cx="152" cy="180" rx="52" ry="7"/>
        <circle class="ad-drop" cx="120" cy="128" r="2"/>
        <circle class="ad-drop" cx="132" cy="140" r="1.6" style="animation-delay:-1.1s"/>
        <g class="ad-kid">
          <circle cx="776" cy="104" r="13"/>
          <path class="ad-arm" d="M769 96q7-7 14 0"/>
          <path d="M758 186v-52q0-15 18-15t18 15v52z"/>
        </g>
        <path class="ad-arm" d="M758 128l-9 13M794 128l9 13"/>
        <path class="ad-arm" d="M776 111v6"/>
      </svg>
    </div>`,
  mirror: false
};
