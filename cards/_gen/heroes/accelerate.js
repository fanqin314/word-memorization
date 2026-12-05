'use strict';
/* 眉头：accelerate —— 有方向性，不能镜像。左侧树被风压弯，底部两条速度线贯穿全宽，
   右侧线条更长更密、直冲画外。字母动画：字母被「加速」甩入，越靠后拖影越长。 */
module.exports = {
  css: `.hero::before{display:none!important}
.ac-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,transparent 0 4px,var(--cb-accent) 4px 6px,transparent 6px 10px,var(--cb-2) 10px 12px,transparent 12px 18px,var(--cb-3) 18px 19px,transparent 19px 26px);opacity:.9;}
.hero-accelerate{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-accelerate svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.92;}
.hero-accelerate .ac-road{fill:none;stroke:var(--cb-3);stroke-width:1.6;opacity:.42;}
.hero-accelerate .ac-streak{fill:none;stroke:var(--cb-accent);stroke-width:3.4;stroke-linecap:round;opacity:.7;stroke-dasharray:78 240;animation:acStreak .9s linear infinite;}
.hero-accelerate .ac-streak.b{stroke:var(--cb-2);stroke-width:2.4;opacity:.55;stroke-dasharray:52 300;animation-duration:1.15s;}
.hero-accelerate .ac-streak.c{stroke:var(--cb-accent);stroke-width:1.6;opacity:.42;stroke-dasharray:34 420;animation-duration:1.5s;}
.hero-accelerate .ac-tree{fill:none;stroke:var(--cb-2);stroke-width:3.4;stroke-linecap:round;transform-box:fill-box;transform-origin:0% 100%;animation:acBend 2.2s ease-in-out infinite alternate;}
.hero-accelerate .ac-crown{fill:var(--cb-2-soft);stroke:var(--cb-2);stroke-width:1.8;opacity:.85;}
.hero-accelerate .ac-post{fill:none;stroke:var(--cb-3);stroke-width:2.4;opacity:.8;}
.hero-accelerate .ac-wheel{fill:none;stroke:var(--cb-accent);stroke-width:3;opacity:.88;}
.hero-accelerate .ac-spoke{fill:none;stroke:var(--cb-accent);stroke-width:1.6;opacity:.6;transform-box:fill-box;transform-origin:center;animation:acSpin .5s linear infinite;}
@keyframes acStreak{from{stroke-dashoffset:318;}to{stroke-dashoffset:0;}}
@keyframes acBend{from{transform:rotate(0deg);}to{transform:rotate(-6deg);}}
@keyframes acSpin{to{transform:rotate(360deg);}}
/* —— 专属字母动画：越靠后拖影越长，冲进来就减速落定 —— */
.word-anim .letter{opacity:0;animation:acRush .78s cubic-bezier(.16,.86,.3,1) forwards;}
.word-anim .l1{animation-delay:.02s;color:var(--ink);}
.word-anim .l2{animation-delay:.07s;color:var(--cb-accent);}
.word-anim .l3{animation-delay:.12s;color:var(--ink);}
.word-anim .l4{animation-delay:.17s;color:var(--cb-2);}
.word-anim .l5{animation-delay:.22s;color:var(--ink);}
.word-anim .l6{animation-delay:.27s;color:var(--cb-3);}
.word-anim .l7{animation-delay:.32s;color:var(--ink);}
.word-anim .l8{animation-delay:.37s;color:var(--cb-accent);}
.word-anim .l9{animation-delay:.42s;color:var(--ink);}
.word-anim .l10{animation-delay:.47s;color:var(--cb-2);}
@keyframes acRush{0%{opacity:0;transform:translateX(-46px) scaleX(1.45);}38%{opacity:.95;transform:translateX(6px) scaleX(.94);}62%{transform:translateX(-3px) scaleX(1.03);}82%{transform:translateX(1px) scaleX(.995);}100%{opacity:1;transform:translateX(0) scaleX(1);}}
@media (max-width:640px){.hero-accelerate svg{width:150%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-accelerate *{animation:none!important;}.hero-accelerate .ac-streak{stroke-dasharray:none;opacity:.45;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="ac-band" aria-hidden="true"></div>
    <div class="hero-accelerate" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ac-road" d="M0 178H900"/>
        <path class="ac-road" d="M0 194H900" style="opacity:.18"/>
        <g class="ac-tree">
          <path d="M82 176V104"/>
          <path d="M82 116L52 86"/>
          <path d="M82 124l30-26"/>
          <path d="M82 104V66"/>
        </g>
        <g class="ac-crown">
          <ellipse cx="48" cy="80" rx="24" ry="15" transform="rotate(-16 48 80)"/>
          <ellipse cx="114" cy="96" rx="23" ry="14" transform="rotate(14 114 96)"/>
          <ellipse cx="76" cy="60" rx="25" ry="15" transform="rotate(-6 76 60)"/>
        </g>
        <g class="ac-post"><path d="M168 176V88"/><path d="M168 88h44l-8 11 8 11h-44z"/></g>
        <g class="ac-wheel">
          <circle cx="742" cy="166" r="20"/>
          <circle cx="742" cy="166" r="12" opacity=".5"/>
        </g>
        <g class="ac-spoke">
          <path d="M742 146v40M722 166h40M728 152l28 28M756 152l-28 28"/>
        </g>
        <path class="ac-streak" d="M700 60H892" style="animation-delay:-.2s"/>
        <path class="ac-streak b" d="M726 92H896"/>
        <path class="ac-streak c" d="M756 32H898" style="animation-delay:-.6s"/>
        <path class="ac-streak" d="M14 156H420" style="animation-delay:-.4s"/>
        <path class="ac-streak b" d="M8 172H330" style="animation-delay:-.8s"/>
        <path class="ac-streak c" d="M18 138H212"/>
        <path class="ac-streak" d="M486 184H896" style="animation-delay:-.55s"/>
        <path class="ac-streak b" d="M560 196H900" style="animation-delay:-.95s"/>
        <path class="ac-streak c" d="M120 40H286" style="animation-delay:-1.1s"/>
        <path class="ac-streak c" d="M420 24H560" style="animation-delay:-1.5s"/>
        <path class="ac-streak b" d="M250 52H470" style="animation-delay:-.35s"/>
        <path class="ac-streak" d="M300 88H520" style="animation-delay:-.72s"/>
        <path class="ac-streak c" d="M180 120H380" style="animation-delay:-1.25s"/>
        <path class="ac-streak" d="M640 126H890" style="animation-delay:-.42s"/>
        <path class="ac-streak b" d="M600 44H842" style="animation-delay:-.66s"/>
        <path class="ac-streak" d="M232 144H416" style="animation-delay:-.9s"/>
        <path class="ac-streak b" d="M700 108H888" style="animation-delay:-.5s"/>
        <path class="ac-streak c" d="M330 68H500" style="animation-delay:-1.35s"/>
      </svg>
    </div>`,
  mirror: false
};
