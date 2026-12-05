'use strict';
/* 眉头：abundant —— 左右各一篮满到溢出的果子、枝条从顶角垂下，中间地平线横贯。
   适合成对：果实/枝叶本身就是重复出现的物件，镜像后更「满」。
   字母动画：字母像果子一颗颗落进篮子，触底压扁再回弹。 */
module.exports = {
  css: `
.ab-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 18px,transparent 18px 20px,var(--cb-2) 20px 38px,transparent 38px 40px,var(--cb-3) 40px 58px,transparent 58px 60px);}
.hero-abundant{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-abundant svg{position:absolute;left:0;right:0;bottom:2px;width:100%;height:auto;opacity:.92;}
.hero-abundant .ab-ground{fill:none;stroke:var(--cb-3);stroke-width:1.6;opacity:.4;}
.hero-abundant .ab-branch{fill:none;stroke:var(--cb-2);stroke-width:2.2;stroke-linecap:round;opacity:.85;animation:abSway 6s ease-in-out infinite;transform-origin:50% 0%;}
.hero-abundant .ab-leaf{fill:var(--cb-2-soft);stroke:var(--cb-2);stroke-width:1.4;opacity:.8;}
.hero-abundant .ab-fruit{fill:var(--cb-accent);stroke:var(--cb-accent);stroke-width:1.2;opacity:.92;}
.hero-abundant .ab-fruit.b{fill:var(--cb-3);stroke:var(--cb-3);}
.hero-abundant .ab-fruit.c{fill:var(--cb-accent-soft);stroke:var(--cb-accent);}
.hero-abundant .ab-basket{fill:none;stroke:var(--cb-3);stroke-width:2.6;opacity:.9;}
.hero-abundant .ab-weave{fill:none;stroke:var(--cb-3);stroke-width:1;opacity:.45;}
.hero-abundant .ab-fill{fill:var(--cb-accent);fill-opacity:.28;}
.hero-abundant .ab-drop{fill:var(--cb-accent);animation:abRoll 4.6s ease-in-out infinite;}
@keyframes abSway{0%,100%{transform:rotate(-1.2deg);}50%{transform:rotate(1.4deg);}}
@keyframes abRoll{0%,70%{transform:translateY(0);opacity:0;}75%{opacity:.9;}100%{transform:translateY(16px);opacity:0;}}
/* —— 专属字母动画：果子落篮，触底压扁回弹 —— */
.word-anim .letter{opacity:0;animation:abPile 1s cubic-bezier(.36,1.5,.5,1) forwards;}
.word-anim .l1{animation-delay:.03s;color:var(--cb-accent);}
.word-anim .l2{animation-delay:.10s;color:var(--ink);}
.word-anim .l3{animation-delay:.17s;color:var(--cb-2);}
.word-anim .l4{animation-delay:.24s;color:var(--ink);}
.word-anim .l5{animation-delay:.31s;color:var(--cb-3);}
.word-anim .l6{animation-delay:.38s;color:var(--ink);}
.word-anim .l7{animation-delay:.45s;color:var(--cb-2);}
.word-anim .l8{animation-delay:.52s;color:var(--ink);}
@keyframes abPile{0%{opacity:0;transform:translateY(-26px) scale(.86);}48%{opacity:1;transform:translateY(5px) scaleX(1.1) scaleY(.88);}70%{transform:translateY(-2px) scaleX(.97) scaleY(1.03);}86%{transform:translateY(1px) scale(1.01);}100%{opacity:1;transform:translateY(0) scale(1);}}
@media (max-width:640px){.hero-abundant svg{width:160%;bottom:0;}}
@media (prefers-reduced-motion:reduce){.hero-abundant *{animation:none!important;}.hero-abundant .ab-drop{opacity:.6;}.word-anim .letter{opacity:1;animation:none;}}
`,
  html: `    <div class="ab-band" aria-hidden="true"></div>
    <div class="hero-abundant" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ab-ground" d="M0 176H900"/>
        <path class="ab-ground" d="M0 188H900" style="opacity:.16"/>
        <g class="ab-branch">
          <path d="M52 6q26 16 40 36"/>
          <path d="M120 4q18 14 26 30"/>
        </g>
        <g class="ab-leaf">
          <ellipse cx="60" cy="40" rx="11" ry="5" transform="rotate(-28 60 40)"/>
          <ellipse cx="86" cy="52" rx="10" ry="4.6" transform="rotate(16 86 52)"/>
          <ellipse cx="132" cy="34" rx="10" ry="4.6" transform="rotate(-18 132 34)"/>
        </g>
        <g class="ab-fruit">
          <circle cx="76" cy="46" r="5.4"/><circle cx="108" cy="30" r="5"/><circle cx="146" cy="40" r="4.6"/>
        </g>
        <g class="ab-fruit b"><circle cx="96" cy="66" r="4.4"/></g>
        <g class="ab-basket">
          <path d="M36 140h152l-14 44H50z"/>
        </g>
        <path class="ab-fill" d="M44 148h136l-3 10H47z"/>
        <g class="ab-weave"><path d="M46 156h132M52 166h120M58 176h108"/></g>
        <g class="ab-fruit">
          <circle cx="58" cy="140" r="7"/><circle cx="82" cy="134" r="6.4"/><circle cx="108" cy="140" r="7.2"/><circle cx="134" cy="133" r="6"/><circle cx="160" cy="140" r="6.8"/>
        </g>
        <g class="ab-fruit b"><circle cx="70" cy="128" r="5.6"/><circle cx="122" cy="127" r="6.2"/><circle cx="148" cy="130" r="5"/></g>
        <g class="ab-fruit c"><circle cx="96" cy="124" r="5.4"/></g>
        <circle class="ab-drop" cx="196" cy="148" r="4.6"/>
        <g class="ab-fruit b" opacity=".8"><circle cx="248" cy="182" r="4"/><circle cx="276" cy="188" r="3.4"/></g>
        <g class="ab-branch">
          <path d="M848 6q-26 16-40 36"/>
          <path d="M780 4q-18 14-26 30"/>
        </g>
        <g class="ab-leaf">
          <ellipse cx="840" cy="40" rx="11" ry="5" transform="rotate(28 840 40)"/>
          <ellipse cx="814" cy="52" rx="10" ry="4.6" transform="rotate(-16 814 52)"/>
          <ellipse cx="768" cy="34" rx="10" ry="4.6" transform="rotate(18 768 34)"/>
        </g>
        <g class="ab-fruit">
          <circle cx="824" cy="46" r="5.4"/><circle cx="792" cy="30" r="5"/><circle cx="754" cy="40" r="4.6"/>
        </g>
        <g class="ab-fruit b"><circle cx="804" cy="66" r="4.4"/></g>
        <g class="ab-basket"><path d="M712 140h152l-14 44H726z"/></g>
        <path class="ab-fill" d="M720 148h136l-3 10H723z"/>
        <g class="ab-weave"><path d="M722 156h132M728 166h120M734 176h108"/></g>
        <g class="ab-fruit">
          <circle cx="734" cy="140" r="7"/><circle cx="758" cy="134" r="6.4"/><circle cx="784" cy="140" r="7.2"/><circle cx="810" cy="133" r="6"/><circle cx="836" cy="140" r="6.8"/>
        </g>
        <g class="ab-fruit b"><circle cx="746" cy="128" r="5.6"/><circle cx="798" cy="127" r="6.2"/><circle cx="824" cy="130" r="5"/></g>
        <g class="ab-fruit c"><circle cx="772" cy="124" r="5.4"/></g>
        <circle class="ab-drop" cx="612" cy="148" r="4.6" style="animation-delay:-2.3s"/>
        <g class="ab-fruit b" opacity=".8"><circle cx="648" cy="182" r="4"/><circle cx="622" cy="188" r="3.4"/></g>
      </svg>
    </div>`,
  mirror: false
};
