'use strict';
/* ==========================================================================
   scenes.js —— 意象卡场景库（贴纸风：浅色描边 + 三色填充 + 标注芯片）
   每个场景接收 labels 数组，按语义落位；JSON 里只写 template + labels，
   不写 SVG，单卡成本仍然很低。
   ========================================================================== */

const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const chip = (x, y, text, w) => {
  const t = String(text == null ? '' : text);
  const width = w || Math.max(40, 18 + t.length * 11);
  return `<g class="sc-label"><rect x="${x - width / 2}" y="${y - 11}" width="${width}" height="22" rx="11" fill="#FBF6EC" stroke="rgba(20,15,12,.18)"/>`
    + `<text x="${x}" y="${y + 4}" text-anchor="middle">${esc(t)}</text></g>`;
};
const link = (x1, y1, x2, y2) => `<path class="sc-link" d="M${x1} ${y1}L${x2} ${y2}"/>`;
const L1 = (L, i, d) => (L[i] == null ? d : L[i]);

const SCENES = {
  /* 支撑：拱桥托住重物 */
  arch: L => `
    <path class="sc-pop" d="M98 218V152a82 82 0 0 1 164 0v66" fill="none" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <rect class="sc-pop" style="animation-delay:-.4s" x="152" y="58" width="56" height="26" rx="6" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <rect class="sc-float" x="126" y="96" width="108" height="18" rx="5" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <g stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" fill="none">
      <path d="M150 24v16M210 24v16"/><path d="M150 40l-5-6M150 40l5-6M210 40l-5-6M210 40l5-6"/>
    </g>
    <line x1="72" y1="222" x2="288" y2="222" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    ${link(284,66,212,70)}${chip(312,60,L1(L, 0, '承重'))}
    ${chip(76,132,L1(L, 1, '托住'))}`,

  /* 逆风：帆船被风顶住 */
  headwind: L => `
    <g transform="rotate(-8 150 180)">
      <path d="M92 196h118l-18 30H112z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
      <line x1="152" y1="196" x2="152" y2="92" stroke="var(--sc-line)" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M157 98l62 86h-62z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    </g>
    <g class="sc-pop" stroke="var(--cb-accent)" stroke-width="3" fill="none" stroke-linecap="round">
      <path d="M300 96q-26-18-50-6"/><path d="M310 124q-30-20-58-6"/><path d="M298 152q-24-16-44-6"/>
    </g>
    <path class="sc-float" d="M64 236q20-13 40 0t40 0 40 0 40 0" fill="none" stroke="var(--sc-line)" stroke-width="2.5" opacity=".65" stroke-linecap="round"/>
    ${chip(292,72,L1(L, 0, '逆风'))}${link(276,84,252,96)}
    ${chip(78,96,L1(L, 1, '受阻'))}${link(94,106,112,120)}`,

  /* 统一：同轴齿轮 */
  gears: L => {
    const gear = (cx, cy, r, fill, delay) => `<g class="sc-pop" style="animation-delay:${delay}s">`
      + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="var(--sc-line)" stroke-width="3"/>`
      + [0, 45, 90, 135].map(a => `<rect x="${cx - 4}" y="${cy - r - 8}" width="8" height="16" rx="2.5" fill="${fill}" stroke="var(--sc-line)" stroke-width="2.5" transform="rotate(${a} ${cx} ${cy})"/>`
        + `<rect x="${cx - 4}" y="${cy + r - 8}" width="8" height="16" rx="2.5" fill="${fill}" stroke="var(--sc-line)" stroke-width="2.5" transform="rotate(${a} ${cx} ${cy})"/>`).join('')
      + `<circle cx="${cx}" cy="${cy}" r="${r * 0.36}" fill="var(--ink)" stroke="var(--sc-line)" stroke-width="2.5"/></g>`;
    return `
    <path class="sc-link" d="M180 104V58M142 140H120M218 140h22M180 196v34"/>
    ${gear(180, 148, 52, 'var(--cb-accent-soft)', 0)}
    ${gear(110, 92, 26, 'var(--cb-2-soft)', -.4)}
    ${gear(250, 92, 26, 'var(--cb-3-soft)', -.8)}
    ${gear(180, 230, 22, 'var(--cb-2-soft)', -1.2)}
    ${chip(180, 34, L1(L, 0, '统一'))}
    ${chip(74, 200, L1(L, 1, '同转'))}`;
  },

  /* 对立：两张对喊的嘴 */
  duel: L => `
    <g class="sc-pop">
      <rect x="30" y="70" width="118" height="64" rx="18" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M148 118l24 18-9-26z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
      <text x="89" y="115" text-anchor="middle" font-size="30" font-weight="900" fill="var(--ink)">东</text>
    </g>
    <g class="sc-pop" style="animation-delay:-.5s">
      <rect x="212" y="70" width="118" height="64" rx="18" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M212 118l-24 18 9-26z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
      <text x="271" y="115" text-anchor="middle" font-size="30" font-weight="900" fill="var(--ink)">西</text>
    </g>
    <g class="sc-float" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" fill="none">
      <path d="M126 178h62M126 178l11-6M126 178l11 6"/>
      <path d="M234 178h-62M234 178l-11-6M234 178l-11 6"/>
    </g>
    ${chip(89, 228, L1(L, 0, '相反'))}${link(89, 217, 89, 138)}
    ${chip(271, 228, L1(L, 1, '矛盾'))}${link(271, 217, 271, 138)}`,

  /* 相关：两根同步的温度计 */
  gauges: L => `
    <rect x="100" y="66" width="46" height="150" rx="23" fill="rgba(251,246,236,.08)" stroke="var(--sc-line)" stroke-width="3"/>
    <rect class="sc-float" x="106" y="152" width="34" height="58" rx="17" fill="var(--cb-accent)"/>
    <rect x="214" y="66" width="46" height="150" rx="23" fill="rgba(251,246,236,.08)" stroke="var(--sc-line)" stroke-width="3"/>
    <rect class="sc-float" style="animation-delay:-1.4s" x="220" y="118" width="34" height="92" rx="17" fill="var(--cb-2)"/>
    <path class="sc-link" d="M132 146L232 112"/>
    <circle cx="132" cy="146" r="4" fill="var(--cb-accent)"/><circle cx="232" cy="112" r="4" fill="var(--cb-2)"/>
    ${chip(128, 44, L1(L, 0, '同升'))}${link(128, 54, 128, 66)}
    ${chip(228, 246, L1(L, 1, '同降'))}${link(228, 236, 228, 216)}`,

  /* 多用途：三件工具平铺 */
  toolkit: L => `
    <g transform="rotate(-10 96 120)"><g class="sc-pop">
      <path d="M96 150L74 76M96 150l26-74" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle cx="78" cy="166" r="11" fill="none" stroke="var(--cb-accent)" stroke-width="3.5"/>
      <circle cx="112" cy="166" r="11" fill="none" stroke="var(--cb-accent)" stroke-width="3.5"/>
      <circle cx="96" cy="150" r="3" fill="var(--sc-line)"/>
    </g></g>
    <g class="sc-pop" style="animation-delay:-.45s">
      <rect x="168" y="146" width="20" height="52" rx="9" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
      <line x1="178" y1="146" x2="178" y2="94" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
      <rect x="171" y="84" width="14" height="12" rx="2" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2.5"/>
    </g>
    <g class="sc-pop" style="animation-delay:-.9s">
      <path d="M256 92a18 18 0 1 1 8 34h-8l-9 24" fill="none" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M250 118h10" stroke="var(--cb-accent)" stroke-width="4" stroke-linecap="round"/>
    </g>
    ${chip(90, 240, L1(L, 0, '一物'))}
    ${chip(178, 240, L1(L, 1, '多用'))}
    ${chip(262, 240, L1(L, 2, '多能'))}`,

  /* 阻挡：盾牌抵住飞来的箭头 */
  shield: L => `
    <path class="sc-pop" d="M180 54l62 20v56c0 44-26 76-62 94-36-18-62-50-62-94V74z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M180 86v70M152 118h56" stroke="var(--cb-accent)" stroke-width="5" stroke-linecap="round"/>
    <g class="sc-float" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" fill="none">
      <path d="M300 96h-32M268 96l10-6M268 96l10 6"/>
      <path d="M310 146h-38M272 146l10-6M272 146l10 6"/>
      <path d="M296 196h-26M270 196l10-6M270 196l10 6"/>
    </g>
    ${chip(302, 66, L1(L, 0, '挡住'))}
    ${chip(70, 210, L1(L, 1, '预防'))}
    ${link(84, 198, 116, 172)}`,

  /* 扩散：从中心一圈圈扩大 */
  ripple: L => `
    <circle class="sc-pop" cx="150" cy="150" r="24" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <circle class="sc-float" cx="150" cy="150" r="48" fill="none" stroke="var(--sc-line)" stroke-width="2.5" opacity=".8"/>
    <circle cx="150" cy="150" r="74" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".55"/>
    <circle cx="150" cy="150" r="100" fill="none" stroke="var(--sc-line)" stroke-width="1.5" opacity=".3"/>
    <g class="sc-pop" style="animation-delay:-.6s" stroke="var(--cb-accent)" stroke-width="3.5" stroke-linecap="round" fill="none">
      <path d="M282 88l14-10M296 78l-3 16"/>
      <path d="M298 206l-16-10M282 196l2 16"/>
      <path d="M56 72l-12 12M44 84l16 2"/>
    </g>
    ${chip(288, 58, L1(L, 0, '扩散'))}
    ${chip(66, 108, L1(L, 1, '扩大'))}
    ${link(78, 118, 106, 134)}`,

  /* 持续：不停绕圈的箭头 */
  loop: L => `
    <path class="sc-pop" d="M180 74a66 66 0 1 1-46-17" fill="none" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M134 57l-4 22 22-6" fill="none" stroke="var(--cb-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle class="sc-float" cx="180" cy="74" r="8" fill="var(--cb-accent)"/>
    <g stroke="var(--sc-line)" stroke-width="2.5" stroke-linecap="round" opacity=".55">
      <path d="M180 120v14M180 176v14M124 150h-14M250 150h-14"/>
    </g>
    ${chip(180, 238, L1(L, 0, '不停'))}
    ${chip(292, 92, L1(L, 1, '累积'))}`,

  /* 转移：桥把货箱送到对岸 */
  bridge: L => `
    <path d="M36 212h68M256 212h68" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round" opacity=".75"/>
    <path class="sc-pop" d="M104 212a76 76 0 0 1 152 0" fill="none" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M104 212v-24M180 136v76M256 212v-24" stroke="var(--sc-line)" stroke-width="2.5" opacity=".5"/>
    <g class="sc-float" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" fill="none">
      <path d="M96 180h150"/><path d="M246 180l-14-7M246 180l-14 7"/>
    </g>
    <rect class="sc-pop" style="animation-delay:-.5s" x="148" y="150" width="28" height="22" rx="4" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    ${chip(288, 76, L1(L, 0, '转移'))}
    ${chip(66, 88, L1(L, 1, '过渡'))}
    ${link(74, 100, 104, 122)}`,

  /* 朝露：叶上水珠被日头一点点晒散 */
  dew: L => `
    <path d="M104 192Q128 146 190 148Q206 176 176 198Q136 214 104 192Z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M112 196Q146 176 190 152" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".6"/>
    <path d="M100 196q-8 8-6 18" fill="none" stroke="var(--sc-line)" stroke-width="2.5" stroke-linecap="round"/>
    <g class="sc-float">
      <circle cx="154" cy="176" r="12" fill="#FBF6EC" stroke="var(--sc-line)" stroke-width="2.5"/>
      <circle cx="149" cy="171" r="3.5" fill="#FFFFFF" opacity=".9"/>
    </g>
    <circle cx="284" cy="64" r="19" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="3"/>
    <g stroke="var(--cb-accent)" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".85">
      <path d="M284 34v-8M284 102v-8M254 64h-8M314 64h8M263 43l-6-6M305 85l6 6M305 43l6-6M263 85l-6 6"/>
    </g>
    <g fill="var(--sc-line)">
      <circle cx="236" cy="152" r="5" opacity=".55"/>
      <circle cx="256" cy="140" r="4" opacity=".4"/>
      <circle cx="274" cy="131" r="3" opacity=".26"/>
      <circle cx="290" cy="124" r="2.2" opacity=".16"/>
    </g>
    <path d="M52 224h256" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    ${chip(84, 92, L1(L, 0, '朝露'))}
    ${chip(300, 186, L1(L, 1, '即逝'))}
    ${link(104, 104, 128, 152)}`,

  /* 无处不在：同一记号铺满每个格子 */
  everywhere: L => `
    <rect x="52" y="56" width="256" height="170" rx="16" fill="rgba(251,246,236,.06)" stroke="var(--sc-dim)" stroke-width="2" stroke-dasharray="5 7"/>
    <g stroke="var(--sc-dim)" stroke-width="1.8">
      <path d="M52 112h256M52 170h256M124 56v170M196 56v170M268 56v170"/>
    </g>
    <g fill="var(--cb-accent)">
      <circle cx="88" cy="86" r="5" opacity=".5"/>
      <circle cx="160" cy="86" r="5" opacity=".65"/>
      <circle cx="232" cy="86" r="5" opacity=".45"/>
      <circle cx="88" cy="140" r="5" opacity=".6"/>
      <circle cx="232" cy="140" r="5" opacity=".7"/>
      <circle cx="88" cy="196" r="5" opacity=".45"/>
      <circle cx="160" cy="196" r="5" opacity=".6"/>
      <circle cx="232" cy="196" r="5" opacity=".5"/>
    </g>
    <g class="sc-float">
      <circle cx="160" cy="140" r="15" fill="none" stroke="var(--cb-2)" stroke-width="3"/>
      <circle cx="160" cy="140" r="7" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2"/>
    </g>
    ${chip(86, 36, L1(L, 0, '处处'))}
    ${chip(300, 248, L1(L, 1, '皆在'))}
    ${link(104, 44, 140, 118)}`,

  /* 一丝不苟：放大镜压着小螺丝，钢尺核对分毫 */
  magnify: L => `
    <rect x="58" y="132" width="244" height="92" rx="10" fill="rgba(251,246,236,.07)" stroke="var(--sc-line)" stroke-width="3"/>
    <g stroke="var(--sc-line)" stroke-width="2.5" stroke-linecap="round">
      <path d="M78 132v18M110 132v12M142 132v18M174 132v12M206 132v18M238 132v12M270 132v18"/>
    </g>
    <g class="sc-pop">
      <path d="M196 146l15 9v18l-15 9l-15-9v-18z" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M187 164h18M196 155v18" stroke="var(--sc-line)" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <circle cx="190" cy="112" r="46" fill="rgba(251,246,236,.10)" stroke="var(--sc-line)" stroke-width="5"/>
    <path d="M222 144l34 34" stroke="var(--sc-line)" stroke-width="10" stroke-linecap="round"/>
    <path d="M246 168l12 12" stroke="var(--cb-accent)" stroke-width="6" stroke-linecap="round"/>
    <path d="M164 112h52M190 84v56" stroke="var(--cb-accent)" stroke-width="2" opacity=".75"/>
    <path d="M276 74l10 10 18-22" fill="none" stroke="var(--cb-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    ${chip(76, 64, L1(L, 0, '分毫'))}
    ${chip(298, 244, L1(L, 1, '核对'))}
    ${link(96, 76, 146, 104)}`,

  /* 清晰：白光穿过三棱镜，散成分明色带 */
  prism: L => `
    <path d="M150 200L198 104L246 200z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M38 156h132" stroke="#FBF6EC" stroke-width="9" stroke-linecap="round" opacity=".85"/>
    <g stroke-width="5" stroke-linecap="round" fill="none">
      <path d="M214 166l90-46" stroke="var(--cb-accent)"/>
      <path d="M211 178l99-20" stroke="var(--cb-2)"/>
      <path d="M205 190l103 8" stroke="var(--cb-3)"/>
    </g>
    <g fill="#FBF6EC" opacity=".85">
      <circle cx="306" cy="118" r="3"/><circle cx="312" cy="158" r="3"/><circle cx="310" cy="200" r="3"/>
    </g>
    <g class="sc-float" stroke="var(--sc-line)" stroke-width="2.5" fill="none" opacity=".7" stroke-linecap="round">
      <path d="M124 82l12 14M108 100l14 8M148 70l8 14"/>
    </g>
    ${chip(76, 72, L1(L, 0, '透光'))}
    ${chip(300, 66, L1(L, 1, '分明'))}
    ${link(94, 84, 122, 122)}`,

  /* 缓和：重物压下弹簧，冲击被一点点化开 */
  spring: L => `
    <rect x="118" y="196" width="124" height="14" rx="6" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M136 196L150 132L172 196L194 132L216 196L238 132L252 196" fill="none" stroke="var(--sc-line)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    <rect x="124" y="116" width="112" height="16" rx="6" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <rect x="140" y="54" width="80" height="44" rx="9" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M180 102v10M180 112l-6-8M180 112l6-8" stroke="var(--cb-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <g class="sc-float" stroke="var(--cb-accent)" stroke-width="3" fill="none" stroke-linecap="round">
      <path d="M104 74q-13 24 0 48"/><path d="M256 74q13 24 0 48"/>
    </g>
    <g stroke="var(--sc-line)" stroke-width="2" opacity=".5" stroke-linecap="round">
      <path d="M164 36v10M180 32v14M196 36v10"/>
    </g>
    ${chip(300, 72, L1(L, 0, '卸力'))}
    ${chip(70, 240, L1(L, 1, '缓冲'))}
    ${link(70, 230, 112, 208)}`,

  /* 相关：散点一路同向爬升，趋势线只说明一起走 */
  x_correlate: L => `
    <path d="M52 50v176h254" fill="none" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M78 212L272 100" fill="none" stroke="var(--cb-2)" stroke-width="2.5" stroke-dasharray="7 7" stroke-linecap="round" opacity=".9"/>
    <path d="M178 158H52M178 158v68" fill="none" stroke="var(--sc-dim)" stroke-width="1.8" stroke-dasharray="3 5"/>
    <g fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2.5">
      <circle cx="96" cy="204" r="5.5"/><circle cx="124" cy="186" r="5.5"/>
      <circle cx="150" cy="176" r="5.5"/><circle cx="178" cy="158" r="6.5"/>
      <circle cx="206" cy="142" r="5.5"/><circle cx="236" cy="120" r="5.5"/>
      <circle cx="262" cy="108" r="5.5"/>
    </g>
    ${chip(292, 60, L1(L, 0, '同向'))}${link(280, 70, 258, 100)}
    ${chip(78, 246, L1(L, 1, '非因果'))}${link(90, 234, 132, 226)}`,

  /* 评估：评分板上一项项打勾、量分 */
  x_evaluate: L => `
    <rect x="66" y="48" width="228" height="184" rx="12" fill="rgba(251,246,236,.07)" stroke="var(--sc-line)" stroke-width="3"/>
    <rect x="150" y="34" width="60" height="22" rx="7" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M164 41h32" stroke="var(--sc-line)" stroke-width="3" stroke-linecap="round"/>
    <rect x="86" y="72" width="20" height="20" rx="5" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M91 82l4 5 9-12" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="118" y="77" width="88" height="10" rx="5" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2"/>
    <rect x="86" y="116" width="20" height="20" rx="5" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M91 126l4 5 9-12" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="118" y="121" width="124" height="10" rx="5" fill="var(--cb-2)" stroke="var(--sc-line)" stroke-width="2"/>
    <rect x="86" y="160" width="20" height="20" rx="5" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M91 170l4 5 9-12" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="118" y="165" width="62" height="10" rx="5" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2"/>
    <g stroke="var(--sc-line)" stroke-width="2" stroke-linecap="round" opacity=".6">
      <path d="M248 72h12M248 96h12M248 120h12M248 144h12M248 168h12"/>
    </g>
    <path d="M86 206h132" stroke="var(--sc-dim)" stroke-width="3" stroke-linecap="round"/>
    <path d="M86 206h78" stroke="var(--cb-accent)" stroke-width="5" stroke-linecap="round"/>
    ${chip(60, 30, L1(L, 0, '打分'))}${link(76, 44, 96, 66)}
    ${chip(296, 250, L1(L, 1, '对照'))}${link(284, 240, 254, 216)}`,

  /* 权衡：天平微微倾斜，两边各压着砝码 */
  x_judicious: L => `
    <path d="M152 244h56" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M180 244V92" stroke="var(--sc-line)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M104 84L256 96" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="180" cy="90" r="7" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M104 84L88 114M104 84l16 30" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".8"/>
    <path d="M76 114h56a28 20 0 0 1-56 0z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <rect x="92" y="96" width="24" height="18" rx="4" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M256 96l-16 30M256 96l16 30" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".8"/>
    <path d="M228 126h56a28 20 0 0 1-56 0z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <rect x="244" y="106" width="24" height="20" rx="4" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="2.5"/>
    <path d="M140 252h80" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    ${chip(74, 46, L1(L, 0, '权衡'))}${link(90, 58, 108, 80)}
    ${chip(300, 62, L1(L, 1, '慎断'))}${link(288, 74, 264, 94)}`,

  /* 逆风：大旗被迎头顶向左侧，原本要去的方向只剩虚线 */
  x_adverse: L => `
    <path d="M252 52v182" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M234 234h36" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M252 56Q198 62 148 74q-10 12 4 20q-14 8-2 18Q208 116 252 124z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M250 70q-48 10-90 16M250 110q-46-10-86-6" fill="none" stroke="var(--sc-line)" stroke-width="2" opacity=".45"/>
    <g stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round" fill="none">
      <path d="M156 140q-30 4-58-2M98 138l12-5M98 138l11 6"/>
      <path d="M150 164q-32 6-62-2M88 162l12-5M88 162l11 6"/>
      <path d="M156 188q-30 4-58-2M98 186l12-5M98 186l11 6"/>
    </g>
    <path d="M92 216h108" stroke="var(--cb-2)" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round"/>
    <path d="M200 216l-12-6M200 216l-12 6" fill="none" stroke="var(--cb-2)" stroke-width="3" stroke-linecap="round"/>
    ${chip(70, 58, L1(L, 0, '逆风'))}
    ${chip(300, 214, L1(L, 1, '受阻'))}${link(288, 204, 210, 214)}`,

  /* 让路：路口立着倒三角让行牌，一条虚线箭头自己拐向侧边 */
  x_yield: L => `
    <path d="M120 66h120l-60 96z" fill="rgba(251,246,236,.10)" stroke="var(--cb-accent)" stroke-width="6" stroke-linejoin="round"/>
    <path d="M180 162v52" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M158 214h44" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 234h244" stroke="var(--sc-dim)" stroke-width="2.5" stroke-dasharray="16 12" stroke-linecap="round"/>
    <path d="M96 246v8M160 246v8M224 246v8" stroke="var(--sc-dim)" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <path d="M58 112q-20 50 22 74q26 14 70 10" fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-dasharray="8 8" stroke-linecap="round"/>
    <path d="M150 196l-14-7M150 196l-14 7" fill="none" stroke="var(--cb-accent)" stroke-width="3.5" stroke-linecap="round"/>
    ${chip(74, 40, L1(L, 0, '让路'))}
    ${chip(300, 250, L1(L, 1, '屈从'))}${link(288, 240, 236, 216)}`,

  /* 矛盾：两个气泡各说反话，中间劈下一道电光 */
  x_contradict: L => `
    <rect x="28" y="62" width="118" height="62" rx="16" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M62 122l-10 24 26-16z" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M50 93h62M112 93l-12-7M112 93l-12 7" fill="none" stroke="var(--cb-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="214" y="62" width="118" height="62" rx="16" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M298 122l10 24-26-16z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M310 93h-62M248 93l12-7M248 93l12 7" fill="none" stroke="var(--cb-2)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M186 40l-28 58h20l-14 52l46-64h-22l16-46z" fill="var(--cb-3)" stroke="var(--sc-line)" stroke-width="2.5" stroke-linejoin="round"/>
    ${chip(88, 206, L1(L, 0, '相反'))}${link(88, 195, 88, 146)}
    ${chip(272, 206, L1(L, 1, '矛盾'))}${link(272, 195, 272, 146)}`,

  /* 排外：砖墙和大门关着，墙外的记号全被挡在门前 */
  x_xenophobia: L => `
    <rect x="104" y="58" width="164" height="170" rx="6" fill="rgba(251,246,236,.07)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M104 96h164M104 134h164M104 172h164M104 210h164" stroke="var(--sc-dim)" stroke-width="1.8"/>
    <path d="M140 58v38M196 58v38M252 58v38M118 96v38M170 96v38M226 96v38M140 134v38M196 134v38M118 172v38M170 172v38M226 172v38" stroke="var(--sc-dim)" stroke-width="1.8"/>
    <rect x="152" y="128" width="68" height="100" rx="4" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M169 134v88M186 134v88M203 134v88" stroke="var(--sc-line)" stroke-width="2" opacity=".55"/>
    <circle cx="180" cy="182" r="4" fill="var(--cb-2)"/>
    <g fill="var(--cb-accent)">
      <circle cx="66" cy="132" r="5.5" opacity=".55"/><circle cx="66" cy="156" r="5.5" opacity=".7"/>
      <circle cx="66" cy="180" r="5.5" opacity=".5"/><circle cx="66" cy="204" r="5.5" opacity=".65"/>
    </g>
    <path d="M40 112h56M96 112l-11-6M96 112l-11 6" fill="none" stroke="var(--cb-accent)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M98 120l-40-32" fill="none" stroke="var(--cb-2)" stroke-width="2.5" stroke-dasharray="6 6" stroke-linecap="round"/>
    <path d="M58 88l13 2M58 88l1 13" fill="none" stroke="var(--cb-2)" stroke-width="2.5" stroke-linecap="round"/>
    ${chip(70, 40, L1(L, 0, '外来'))}
    ${chip(300, 246, L1(L, 1, '排斥'))}${link(288, 236, 268, 220)}`,

  /* 扩大：三层方框一圈圈撑开，四角还在往外顶 */
  x_expand: L => `
    <rect x="96" y="58" width="168" height="164" rx="18" fill="none" stroke="var(--sc-line)" stroke-width="2.5" opacity=".55"/>
    <rect x="124" y="86" width="112" height="108" rx="14" fill="none" stroke="var(--sc-line)" stroke-width="3" opacity=".8"/>
    <rect x="152" y="114" width="56" height="52" rx="10" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M180 96v-8M180 192v8M138 140h-8M230 140h-8" stroke="var(--sc-dim)" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 4"/>
    <g fill="none" stroke="var(--cb-accent)" stroke-width="3.5" stroke-linecap="round">
      <path d="M90 52l-18-18M72 34h13M72 34v13"/>
      <path d="M270 52l18-18M288 34h-13M288 34v13"/>
      <path d="M90 228l-18 18M72 246h13M72 246v-13"/>
      <path d="M270 228l18 18M288 246h-13M288 246v-13"/>
    </g>
    ${chip(180, 26, L1(L, 0, '扩散'))}
    ${chip(180, 254, L1(L, 1, '扩大'))}`,

  /* 热情：火把烧得正旺，火星一路飞向四周 */
  x_zeal: L => `
    <rect x="172" y="184" width="16" height="52" rx="7" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M164 186h32l-5-18h-22z" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M180 58q34 44 18 86q-8 24-18 24t-18-24q-16-42 18-86z" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M180 104q14 26 6 44q-3 8-6 8t-6-8q-8-18 6-44z" fill="var(--sc-line)" opacity=".55"/>
    <g fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="2">
      <circle cx="112" cy="74" r="4.5"/><circle cx="250" cy="66" r="5"/>
      <circle cx="98" cy="134" r="4"/><circle cx="264" cy="142" r="4.5"/>
    </g>
    <g fill="none" stroke="var(--cb-accent)" stroke-width="3" stroke-linecap="round">
      <path d="M134 96l-16-12"/><path d="M228 102l16-14"/><path d="M230 166l20 12"/>
    </g>
    ${chip(72, 42, L1(L, 0, '热情'))}
    ${chip(298, 232, L1(L, 1, '蔓延'))}${link(286, 222, 214, 196)}`,

  /* 成群：几只鸟排成人字，翅膀一开一合往同一处去 */
  x_gregarious: L => {
    const bird = (x, y, s) => `<path d="M${x - 20 * s} ${y}q${10 * s} ${-13 * s} ${20 * s} 0q${10 * s} ${-13 * s} ${20 * s} 0"/>`;
    return `
    <path d="M180 74L110 148M180 74l70 74" fill="none" stroke="var(--sc-dim)" stroke-width="1.5" stroke-dasharray="4 7"/>
    <g fill="none" stroke="var(--sc-line)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      ${bird(180, 68, 1)}
      ${bird(144, 108, .9)}
      ${bird(216, 108, .9)}
      ${bird(108, 148, .8)}
      ${bird(252, 148, .8)}
    </g>
    <g fill="var(--cb-3)">
      <circle cx="80" cy="184" r="2.6"/><circle cx="284" cy="184" r="2.6"/><circle cx="180" cy="196" r="2.6"/>
    </g>
    ${chip(72, 40, L1(L, 0, '成群'))}
    ${chip(298, 236, L1(L, 1, '亲近'))}${link(286, 226, 236, 160)}`;
  },

  /* 统一：四路箭头汇到一点，再拧成一股朝同一边推过去 */
  x_unify: L => `
    <circle cx="168" cy="140" r="17" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <circle cx="168" cy="140" r="5" fill="var(--cb-accent)"/>
    <g fill="none" stroke="var(--cb-accent)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M52 140h88M140 140l-12-7M140 140l-12 7"/>
      <path d="M168 52v62M168 114l-7-12M168 114l7-12"/>
      <path d="M168 228v-64M168 164l-7 12M168 164l7 12"/>
      <path d="M74 82l60 38M134 120l-3-12M134 120l-12 3"/>
    </g>
    <path d="M196 128h84v-15l32 27-32 27v-15h-84z" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    ${chip(72, 42, L1(L, 0, '统一'))}
    ${chip(298, 236, L1(L, 1, '同转'))}${link(286, 226, 234, 168)}`,

  /* 运动：小球顺着斜坡越滚越快，拖尾越来越长 */
  x_kinetic: L => `
    <path d="M52 66L306 206v26L52 92z" fill="rgba(251,246,236,.07)" stroke="var(--sc-line)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M110 118l-9 13M204 170l-9 13" stroke="var(--sc-dim)" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <g fill="none" stroke="var(--cb-2)" stroke-width="3.5" stroke-linecap="round">
      <path d="M77 69l14 8"/><path d="M137 101l22 12"/><path d="M199 135l35 19"/>
    </g>
    <g fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="3">
      <circle cx="105" cy="84" r="10"/>
      <circle cx="177" cy="123" r="10"/>
      <circle cx="257" cy="167" r="10"/>
    </g>
    ${chip(72, 40, L1(L, 0, '运动'))}
    ${chip(298, 54, L1(L, 1, '加速'))}`,

  /* 持续：一级级往上垒的台阶，刻痕一道道累加 */
  x_persist: L => `
    <g fill="rgba(251,246,236,.07)" stroke="var(--sc-line)" stroke-width="3">
      <rect x="50" y="192" width="48" height="32"/>
      <rect x="98" y="164" width="48" height="60"/>
      <rect x="146" y="136" width="48" height="88"/>
      <rect x="194" y="108" width="48" height="116"/>
      <rect x="242" y="80" width="48" height="144"/>
    </g>
    <path d="M52 194h44M100 166h44M148 138h44M196 110h44M244 82h44" stroke="var(--cb-accent)" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 140q22-26 50-20t50-16t50-18t50-20" fill="none" stroke="var(--cb-2)" stroke-width="2.5" stroke-dasharray="7 7" stroke-linecap="round"/>
    <path d="M252 66l-12 3M252 66l1 12" fill="none" stroke="var(--cb-2)" stroke-width="2.5" stroke-linecap="round"/>
    <g stroke="var(--sc-line)" stroke-width="2.5" stroke-linecap="round">
      <path d="M64 238v20M72 238v20M80 238v20M88 238v20M62 252l28-16"/>
    </g>
    ${chip(72, 36, L1(L, 0, '不停'))}
    ${chip(300, 246, L1(L, 1, '累积'))}`,

  /* 预防：道闸落下横在危险标前面，下坠的箭头被截在半空 */
  x_prevent: L => `
    <rect x="58" y="116" width="20" height="120" rx="6" fill="var(--cb-2-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M48 236h40" stroke="var(--sc-line)" stroke-width="4" stroke-linecap="round"/>
    <g transform="rotate(18 68 128)">
      <rect x="68" y="120" width="182" height="16" rx="8" fill="var(--cb-accent)" stroke="var(--sc-line)" stroke-width="3"/>
      <path d="M108 124v8M148 124v8M188 124v8M228 124v8" stroke="var(--sc-line)" stroke-width="3" opacity=".7"/>
    </g>
    <circle cx="252" cy="116" r="28" fill="var(--cb-accent-soft)" stroke="var(--sc-line)" stroke-width="3"/>
    <path d="M252 100v20" stroke="var(--cb-2)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="252" cy="130" r="3.5" fill="var(--cb-2)"/>
    <path d="M150 32v104M150 136l-8-13M150 136l8-13" fill="none" stroke="var(--cb-3)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M134 150l10-7M166 150l-10-7" fill="none" stroke="var(--cb-3)" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
    ${chip(72, 258, L1(L, 0, '挡住'))}
    ${chip(300, 44, L1(L, 1, '预防'))}${link(288, 58, 274, 88)}`,

  /* 定额：刻度条一路填到虚线画的上限，旁边摞着三枚筹码 */
  x_quota: L => `
    <rect x="104" y="56" width="58" height="168" rx="29" fill="rgba(251,246,236,.08)" stroke="var(--sc-line)" stroke-width="3"/>
    <rect class="sc-float" x="110" y="104" width="46" height="112" rx="23" fill="var(--cb-accent)"/>
    <path d="M96 98h84" stroke="var(--cb-3)" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round"/>
    <circle cx="96" cy="98" r="3.5" fill="var(--cb-3)"/>
    <g stroke="var(--sc-dim)" stroke-width="2" stroke-linecap="round">
      <path d="M92 130h10M92 160h10M92 190h10"/>
    </g>
    <path d="M256 132v16" stroke="var(--cb-2)" stroke-width="2.5" stroke-dasharray="5 5" stroke-linecap="round"/>
    <g stroke="var(--sc-line)" stroke-width="2.5">
      <ellipse cx="256" cy="164" rx="26" ry="10" fill="var(--cb-accent-soft)"/>
      <ellipse cx="256" cy="186" rx="26" ry="10" fill="var(--cb-2-soft)"/>
      <ellipse cx="256" cy="208" rx="26" ry="10" fill="var(--cb-accent-soft)"/>
    </g>
    <path d="M92 232h82" stroke="var(--sc-dim)" stroke-width="2.5" stroke-linecap="round"/>
    ${chip(70, 72, L1(L, 0, '上限'))}${link(84, 84, 96, 96)}
    ${chip(300, 250, L1(L, 1, '定额'))}${link(288, 240, 282, 218)}`
};

/* 旧主题名兼容：motif → template */
const ALIAS = {
  arch: 'arch',
  wave: 'headwind',
  scale: 'gauges',
  key: 'toolkit',
  seed: 'toolkit',
  orbit: 'gears'
};

function renderScene(scene) {
  scene = scene || {};
  const name = scene.template || ALIAS[scene.motif] || scene.motif || 'gears';
  const fn = SCENES[name] || SCENES.gears;
  const labels = Array.isArray(scene.labels) ? scene.labels : [];
  return `<svg viewBox="0 0 360 280" role="img" aria-hidden="true">`
    + `<circle cx="180" cy="142" r="112" fill="var(--cb-accent)" opacity=".13"/>`
    + `<circle cx="180" cy="142" r="104" fill="none" stroke="var(--sc-dim)" stroke-width="1.5" stroke-dasharray="3 8"/>`
    + fn(labels)
    + `</svg>`;
}

module.exports = { renderScene };
