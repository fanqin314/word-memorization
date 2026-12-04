'use strict';
/* 眉头：zeal —— 一簇火焰向上窜，火舌翻卷，火星不断升腾。 */
module.exports = {
  css: `
.ze-band{position:absolute;top:0;left:0;right:0;height:16px;z-index:3;pointer-events:none;border-bottom:2.5px solid var(--ink);background:repeating-linear-gradient(90deg,var(--cb-accent) 0 20px,transparent 20px 22px,var(--cb-2) 22px 42px,transparent 42px 44px,var(--cb-3) 44px 64px,transparent 64px 66px);}
.hero-zeal{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;color:var(--hero-ink,var(--ink));}
.hero-zeal svg{position:absolute;left:0;right:0;bottom:6px;width:100%;height:auto;opacity:.8;}
.hero-zeal .ze-flame{fill:var(--cb-accent);fill-opacity:.34;stroke:var(--cb-accent);stroke-width:1.7;transform-box:fill-box;transform-origin:center bottom;animation:zeFlicker 3.2s ease-in-out infinite;}
.hero-zeal .ze-flame.inner{fill-opacity:.52;animation-duration:2.4s;}
.hero-zeal .ze-spark{fill:var(--cb-accent);transform-box:fill-box;transform-origin:center;animation:zeRise 4s ease-out infinite;}
.hero-zeal .ze-spark.s2{animation-delay:1.2s;}
.hero-zeal .ze-spark.s3{animation-delay:2.4s;}
.hero-zeal .ze-spark.s4{animation-delay:3.1s;}
@keyframes zeFlicker{0%,100%{transform:scaleY(1) rotate(0deg);}50%{transform:scaleY(1.08) rotate(-3deg);}}
@keyframes zeRise{0%{transform:translateY(0) scale(1);opacity:.9;}100%{transform:translateY(-46px) scale(.5);opacity:.25;}}
@media (max-width:640px){.hero-zeal svg{width:150%;bottom:2px;}}
@media (prefers-reduced-motion:reduce){.hero-zeal *{animation:none!important;}}
`,
  html: `    <div class="ze-band" aria-hidden="true"></div>
    <div class="hero-zeal" aria-hidden="true">
      <svg viewBox="0 0 900 200" preserveAspectRatio="none" role="presentation">
        <path class="ze-flame" d="M170 180Q128 148 146 108Q152 128 164 120Q152 88 178 58Q176 96 196 106Q210 120 198 148Q192 174 170 180Z"/>
        <path class="ze-flame inner" d="M170 174Q152 152 164 124Q172 138 178 124Q184 144 180 156Q176 170 170 174Z"/>
        <circle class="ze-spark" cx="140" cy="92" r="3.5"/>
        <circle class="ze-spark s2" cx="204" cy="86" r="3"/>
        <circle class="ze-spark s3" cx="186" cy="66" r="2.5"/>
        <circle class="ze-spark s4" cx="158" cy="74" r="2.5"/>
      </svg>
    </div>`
};
