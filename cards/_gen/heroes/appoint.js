'use strict';
/* 眉头：appoint —— split 皮肤（已关掉自带斜线）。左侧深色块上一把空着的主位高背椅，
   右侧白底上一位正装的人伸手朝它走；中间一条虚线把人引向座位。
   一方「被指定到某个位置」，单幅横贯，不镜像。字母动画：字母先悬空，再逐个落座。 */
module.exports = {
  css: `
.hero::before{display:none!important;}
.ap-band{position:absolute;top:0;left:0;right:0;height:12px;z-index:3;pointer-events:none;background:linear-gradient(90deg,var(--cb-accent) 0 59%,var(--cb-2) 59% 100%);opacity:.75;}
.hero-appoint{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-appoint svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;opacity:.95;}
.hero-appoint .ap-chair{fill:none;stroke:var(--cb-accent);stroke-width:2.8;stroke-linejoin:round;opacity:.92;}
.hero-appoint .ap-chair.seat{fill:var(--cb-accent);fill-opacity:.2;stroke:var(--cb-accent);}
.hero-appoint .ap-pad{fill:var(--cb-2);fill-opacity:.55;stroke:var(--cb-2);stroke-width:1.6;}
.hero-appoint .ap-man{fill:var(--cb-accent);fill-opacity:.28;stroke:var(--cb-accent);stroke-width:2.2;}
.hero-appoint .ap-arm{fill:none;stroke:var(--cb-accent);stroke-width:2.4;stroke-linecap:round;}
.hero-appoint .ap-dash{fill:none;stroke:var(--cb-2);stroke-width:2;stroke-dasharray:6 9;opacity:.75;animation:apLead 3.8s linear infinite;}
.hero-appoint .ap-floor{fill:none;stroke:var(--cb-accent);stroke-width:1.4;opacity:.25;}
.hero-appoint .ap-halo{fill:none;stroke:var(--cb-2);stroke-width:1.8;stroke-dasharray:4 8;opacity:.5;transform-box:fill-box;transform-origin:center;animation:apHalo 5.4s ease-in-out infinite;}
@keyframes apLead{to{stroke-dashoffset:-60;}}
@keyframes apHalo{0%,100%{transform:scale(1);opacity:.4;}50%{transform:scale(1.09);opacity:.68;}}
/* —— 专属字母动画：字母先浮在上方，再一个一个坐定，最后一个稳稳压住 —— */
.word-anim .letter{opacity:0;animation:apSeat 1.05s cubic-bezier(.3,1.16,.48,1) forwards;}
.word-anim .l1{animation-delay:.02s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.11s;color:var(--ink);}
.word-anim .l3{animation-delay:.20s;color:var(--ink);}
.word-anim .l4{animation-delay:.29s;color:var(--cb-2);}
.word-anim .l5{animation-delay:.38s;color:var(--ink);}
.word-anim .l6{animation-delay:.47s;color:var(--cb-3);}
.word-anim .l7{animation-delay:.60s;color:var(--ink);}
@keyframes apSeat{0%{opacity:0;transform:translateY(-34px) scale(.95);}50%{opacity:.85;transform:translateY(3px) scale(1.01);}74%{transform:translateY(-1.6px) scale(1);}90%{transform:translateY(.6px);}100%{opacity:1;transform:translateY(0) scale(1);}}
@media (max-width:640px){.hero-appoint svg{width:158%;bottom:-2px;}}
@media (prefers-reduced-motion:reduce){.hero-appoint *{animation:none!important;}.hero-appoint .ap-dash{stroke-dasharray:none;opacity:.6;}.hero-appoint .ap-halo{opacity:.55;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="ap-band" aria-hidden="true"></div>
    <div class="hero-appoint" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ap-floor" d="M0 188H900"/>
        <g class="ap-chair">
          <path d="M66 188V78q0-11 11-11h58q11 0 11 11v110"/>
          <path d="M78 188v-42M134 188v-42"/>
          <path d="M58 146h100"/>
          <path d="M58 146v-18M158 146v-18"/>
        </g>
        <path class="ap-chair seat" d="M76 132h60v14H76z"/>
        <path class="ap-pad" d="M86 114h40v16H86z"/>
        <circle class="ap-halo" cx="108" cy="94" r="35"/>
        <g class="ap-man">
          <circle cx="772" cy="84" r="13"/>
          <path d="M752 188v-62q0-16 20-16t20 16v62z"/>
        </g>
        <path class="ap-arm" d="M744 126l-18 10"/>
        <path class="ap-arm" d="M712 138l-14 4"/>
        <path class="ap-dash" d="M330 158H690"/>
        <g class="ap-floor" style="opacity:.18"><path d="M340 194h96M500 194h96M660 194h96"/></g>
      </svg>
    </div>`,
  mirror: false
};
