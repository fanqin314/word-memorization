# 英语单词词卡项目 · 长期约定

## 文案分工与版面（2026-12-06 用户明确要求）

- **root-line 三段各司其职，不许互相复述**：`stem`=裸词根拆解（`contra + dict`）、`origin`=词根本义一句（`contra＝相反，dict＝说`）、`sense`=画面/引申一句（`说相反的话`）。`sense` 不要再罗列词典义项——那是 `gloss` 的活。
- **长文案不删，改显示位置**（用户原话「算了不删吧，把词卡显示改一下」）：
  - `origin > 40 字` → 用 `build.js` 的 `rootNote` 移出虚线框，渲染成框下方 `<p class="root-note">` 小字段落（左对齐、浅 accent 底、虚线边）。
  - `stem > 18 字`（一整句词源链）→ 加 `stem-long`，去掉胶囊改普通加粗字独占一行。胶囊只配 2~3 个词素的拆解。
  - 判据与阈值写在 `build.js` 的 `LIM`，超长只 warn 不报错。
- **`ic-sub` 只能"点破"，不能再念一遍词源**：main 写纯画面、sub 负责把画面接回词义；若 main 已自带「这条台阶今天走到顶了」，sub 就得换说法或者把点破交给 sub、main 收干净。
- **手机刷词卡正面不显示 `morph`（词根整行）**：正面固定高度，两三百字的词源会把插画挤掉。词根在背面「构词」块 + 词卡详情页。删掉后 `.art-frame` 的 `max-height` 要提到 `min(60vh,480px)`，否则底部空出 90px。
- `.root-line .stem` **不能加 `white-space:nowrap`**：长 stem 会直接溢出框被裁（2026-12-06 踩过）。
- 皮肤里 `.root-line .stem{color:...}` 会覆盖同名规则，新增 stem 变体选择器必须写成 `.root-line .stem.stem-long` 提特异性。

## 眉头/字母动画设计规范

### 字母出场动画必须「每词独特」（2026-12-04 用户明确要求）
- **规则**：新卡的大字字母出场动画要像早期老卡那样「每词一套专属设计」，不能所有卡都用生成器统一的 `mtLetter` + 固定递增延迟。
- **老卡的做法（参考范本）**：
  - 每张卡有专属 `@keyframes` 命名与运动方式：about=字母彩色上浮 `letterFloat`；advance=`letterDashIn`（带配色 electric/paper/gold…）；annual=`letterBloom`（春夏秋冬四色循环）；buckle=`letterThread`（皮革/黄铜配色）；comply=`letterStamp`（印章感）。
  - 每个字母用 `.l1`~`.lN` 单独设 `animation-delay` + `color`，节奏和配色跟着单词气氛走，不是机械的 .08s 递增。
- **生成器现状**：`_hero.css` 里 `.letter` 统一用 `mtLetter`，`.letter:nth-child(n)` 固定 .05/.13/.21… 递增——这是「没独特感」的根因。
- **执行**：以后新建/重做卡片时，在 `cards/_gen/heroes/<word>.js` 的 css 段里覆盖 `.word-anim .letter` 与 `.lN`，写该词专属的关键帧和逐字母配色/节奏（如同现在覆盖眉头一样）。已有 28 张优化过的卡不返工，用户明确说「之前没做的就不用改了，以后注意就行」。

### 眉头改用轻量档 hero-kit（2026-12-05 用户明确要求，优先于上一条的手绘部分）
- **用户原话**：「眉头以后做得简单点吧，感觉工作量比以前做意象还要多」。意象改成贴图后，眉头 40 行手绘 SVG 成了唯一重活，必须简化。
- **做法**：`cards/_gen/hero-kit.js` —— 一张卡 8 行：
  ```js
  const { hero } = require('../hero-kit');
  module.exports = hero({ word:'x', art:'horizon', letters:{ preset:'drop', colors:[...] } });
  ```
  - 8 个构型：`horizon`（默认，地平线+低丘）/`hills`/`ripple`/`arch`/`ribbon`/`beam`/`grid`/`frame`，全部内置，天然避开胶囊安全区。
  - 8 个字母动效原型：`rise`/`drop`/`type`/`pop`/`slide`/`stamp`/`tilt`/`fade`；keyframes 名带词前缀（`k`+word前3字母），逐字母 delay/配色仍可自定义 —— **「每词独特」收窄为：字母动效的配色与节奏保持专属，画面图案用构型库，不再每词手绘**。
  - 输出 CSS 约 25 行 / 1.7KB（原来手写 60~92 行）。
- **颜色铁律**：构型的线/淡填充一律 `currentColor`（继承 `--hero-ink`），这样深底主题（wine/neon/radio）自动米白、浅底（puzzle/seal/swiss）自动深墨，不用逐主题调。**`--cb-accent` 在深红底（wine）上等于隐形**，只能当面积块，不能画细线/角标——已在 ribbon/frame 上踩过一次。
- **mirror 固定 false**：构型本身横贯全宽，不需要 build.js 的镜像复制，也不再逐词判断镜像。build.js 未改动，靠 hero() 返回 `mirror:false` 生效。
- 存量 30 多张手绘眉头不返工；只有词义画面感强到构型表达不了时才手写全 SVG。说明写在 `cards/_gen/heroes/README.md`。
- 演示页工具：`.tmp/gen-kit-demo.js`（跑完即删），一次性把 8 个构型渲成真实 hero 截图对比。

### 眉头通用规范（已固化到生成器，见 build.js / heroes/*.js）
- 单词统一居中（`align:center`），去掉大字水印（`watermark`）。
- **镜像对称不是默认，必须按词义判断（2026-12-04 用户明确纠正）**：用户先要「图案铺满/对称」，但又指出「不能不论适合不适合都对称」。分两类：
  - **保留镜像（`mirror` 默认开）**：物件本身可成对/重复出现才自然——齿轮、拱桥、麦穗、火焰、群点、工具、换乘、飞轮、吊桥、竹、涟漪（construct/flexible/gregarious/judicious/kinetic/lucid/mitigate/persist/suspend/sustain/transfer/ubiquitous/unify/versatile/yield/zeal）。
  - **必须 `mirror:false`（单幅横贯）**：有方向性、唯一主体、线性过程的词——船离岸(abandon)、逆风船头(adverse)、时间线(predict)、远眺(prospect)、铺路(facilitate)、传送带(inspect)、尺子(meticulous)、配额格(quota)、盾牌(prevent)、光路折返(reflect)、重点圈(emphasize)、露珠(ephemeral)、冷墙(xenophobia)、太阳(anticipate)、剂量刻度(sufficient)、天平(evaluate)、单焦点(concentrate)、左右对峙气泡与岔路(contradict/dilemma)、幕布(expose)、扩散中心(expand)、放大镜(observe)、双向汇聚(compete)、资源条(consume)。
  - **做法**：关镜像后**不能只留左侧**（会空荡），要改成「环境元素横贯全宽 + 主体单份」：水波/地平线/桌面线/刻度/传送带延长到 x≈20~860，主体留在文字之外的安全区（viewBox 900 时，屏幕大字约覆盖 viewBox 225~675，安全区是 x<225 与 x>675），右侧用远方景物（小岛、远山、光晕、稀疏人群、散开气流）填满。
  - 辅助线在深色皮肤上别用 `currentColor`/低 opacity（会看不见），改用 `var(--cb-accent)`；浅色皮肤用 `var(--ink)` + opacity≥.3。
- **split 皮肤去斜线**：凡 JSON 里 `"hero":"split"`，hero.js 的 css 第一行必须写 `.hero::before{display:none!important}`（注意是 `.hero` 不是 `.hero-<word>`，已踩坑三次）。
- **dark 皮肤三条硬规则（2026-12-05 修全局 bug 后固化）**：
  1. `palette.accent` 别选亮的：hero 背景是「右上角 accent 58% → deep」的径向渐变，accent 一白就在右上糊出一块亮斑（program #8FBF8A、industry #C39A5F 都翻过车）。判据：先想 58% 铺在深底上会不会太白，暗一档即可。
  2. `.pos-anim` 默认是 `background:var(--deep);color:var(--paper)`，而 dark 的 palette.paper 本身是深色 → 深底深字隐形。已在 `skins.js` dark 分支加覆盖，勿再删。
  3. **字母色绝不能用 `--cb-accent`（2026-12-05 第三轮推翻旧结论）**：accent 为了压亮斑必须调暗，字母跟着变暗就直接糊进深底——congress / officer / represent / career 四张一起翻车，「officer」里的 ffi 几乎看不见。改用**实色浅色**：米白 `#FFF8EC`、浅金 `#DFBB7C`、浅青 `#9EC0CC`、浅绿 `#B6CAA3`、浅绯 `#D08E8E`。hero-kit 现在支持直接写色值（`#` / `rgb` / `hsl` 开头原样输出，其余当变量名包 `var()`）。
  4. 深底卡即使 accent 调暗，右上角仍会留一块淡雾；只要字母是浅实色就能压住，不必再往下压 accent。
  5. **palette 里的 `accentSoft / c2Soft / c3Soft` 必须当"浅纸上的淡块"来写，深底卡也不例外（2026-12-05 固化）**：这三个色被 `.root-line`、`.ipa-anim` 等浅纸区当背景用，父底是 #FFFCF5。深底卡若按"深色系"填实色深调，正文立刻变深底深字（power 词根块整块不可读，30 多张旧 dark 卡同病）。`skins.js` 已对 dark 强制 `rgba(c,.16)`，**不要在 JSON 里再写实色深调**。
  6. **`.root-line .stem` 词素胶囊字色按 accent 亮度自动定（同批修）**：base 写死 `accent 底 + ink 字`，只为中明度 accent 设计；`skins.js` 现在按 `lum(accent) > 0.42` 自动在 ink / 米白之间切。
  7. 深底卡的 `.ipa-anim` / `.spell-hint` / `.pos-anim` 三件套默认都靠 `*soft` 或 deep 做底，深底 hero 上全糊；`skins.js` dark 分支已统一覆盖成浅底深字，别再手写覆盖。
- **band 皮肤的字母配色**：会给 `.word-anim` 垫 accent 18% 底色块，字母不能掺 `--cb-3` 这类中明度色（在灰绿块上发灰），只用 `--hero-word` / `--cb-2` 才清楚。
- **`ribbon` 构型在浅底上一定发灰（第三次踩，2026-12-05）**：两侧 accent 面积块在米底上呈灰色抹布状，campaign / throw / control 全中招。浅底要「两侧有东西」改用 `grid` 或 `hills`，别用 ribbon。
- **长词（≥10 字母）**：颜色循环别超过 3 色，否则整词发花；`wordSize` 控制在 68~76，避免大字贴到 IPA 胶囊。
- 所有动画带 `@media (prefers-reduced-motion:reduce)` 降级；「生长/脉冲/呼吸」类动画最低态保持 ≥.7 存在感，避免截图/低点看不见。
- 「流动/扫描」类动画先画一条完整静态淡底轮廓再叠高亮流动段，避免静态截图只捕到残段。

### 意象卡 SVG 必须专属，不能回退默认刺球（2026-12-04 用户指出后固化）
- **规则**：新卡 JSON 的 `scene.template` 若写成词名（如 `"abandon"`），必须同时创建 `cards/_gen/scenes/<word>.js`（导出 `L => svg片段`，可用 scene-kit 的 chip/link/L1）；否则 scenes.js 的 `CUSTOM[name] || SCENES[name] || SCENES.gears` 会回退到默认 gears「带刺圆球」，跟 `scene.main` 文案完全不符。
- 生成后自检：意象卡里不应出现 `transform="rotate(45"`（默认刺球特征），且画面要能对上 `scene.main`。
- **有插画时不必写 scenes（2026-12-05 实测确认）**：`build.js` 用 `scenePhoto = fs.existsSync(mobile/img/atlas/<word>.webp)` 决定，为真时直接输出 `.ic-photo` + `<img>`，`renderScene()` 完全不调用，所以 `scenes/<word>.js` 是死代码、`scene.template` 填什么都无所谓。**两件套（JSON + hero.js）即可成卡。** 只有「无图」才需 scenes，且 template 填内置语义名（dew/prism/everywhere/gears/toolkit/shield/ripple/loop/bridge/magnify/spring/wave/scale/key/seed/orbit/arch/headwind/duel/gauges）时还能复用内置、连文件都不用写。
- 已加守门：build.js 现在会对「无图 + 无 scenes + template 非内置名」直接 `die` 报错，不再静默回退齿轮；有图且存在 scenes 文件时会打印一行「仅兜底」提示。`--dry` 已改为不受「文件已存在」限制（原来 dry 无法校验已生成的词）。
- `scenes/README.md` 写明了何时才需要建文件；目录里 41 个属于有图词的文件保留作图片失效时的兜底，不删（git 已全部提交，真要删可恢复）。
- 截图自检注意：playwright 连续 `goto` 多页后立刻截图，CSS 可能未加载完（截到浅米底裸 HTML），需每页单独 open + 等待 ≥2s 再截，避免误判配色问题。

### 意象卡改用插画（2026-12-05 用户更新规则，优先于上一条）
- **取图顺序不能颠倒**：① Word Atlas 开源插画（CC BY 4.0，索引 `https://raw.githubusercontent.com/designfuchen/word-atlas/main/public/atlas/index.json`，图 `.../img/<word>.webp`，现存 7298 词）→ ② 其它 CC0/CC BY 图库 → ③ AI 生成 512×512（裁右下角水印、转 WebP 20~60KB）→ ④ 才手绘 SVG。
- 图片一律存 `mobile/img/atlas/<word>.webp`。`build.js` 构建时检测到图就输出 `.ic-photo` + `<img>` + `.ic-credit`（AI_ART 集合里的词写「AI 生成」，其余写「Word Atlas Contributors / CC BY 4.0」），检测不到才回退 `renderSVG(scene)`。
- `.ic-photo` / `.ic-credit` 样式在 `card-base.css`，不要在卡里重写。
- 索引脚本只抓 `ic-svg`，因此图卡显示「意象卡=无」属正常；words-data.js / mobile index 本来就没有缩略图字段。
- 仍用手绘 SVG 的旧卡：buckle / correlate / ephemeral / gregarious / judicious / kinetic / lucid / reunite / revolve / ubiquitous / xenophobia（Word Atlas 均无对应图，需 AI 生成才能统一）。**用户 2026-12-05 明确：这些非四级词「其它的不用管」，优先只做四级考纲词。**
- 眉头图案安全区经验：释义胶囊在 hero 里大约压住 viewBox y 111~161、x 225~675，横贯底部的道具（日历、文件）会与胶囊打架，实体道具放两侧或 y>165 的底带。

### 四级词卡选词依据（2026-12-05 实测数据）
- **不能用索引词数当有图数**：索引 7298 词只是词表，抽样 60 词实测**仅 83% 真有图**（accommodate / accumulate / accuse / sneaker / united-kingdom 等都是 404）。判断某词能不能做，必须对 `.../public/atlas/img/<word>.webp` 发 HEAD 请求实测（注意路径里有 `atlas/`，漏了会全 404 误判）。
- **网络会整体挂（2026-12-05）**：`raw.githubusercontent.com`、`cdn.jsdelivr.net`、`gh-proxy`、`gitmirror` 同时 502/tunnel failed，`pip install` 也失败——此时**任何新图都下不了**。离线选词法：`mobile/img/atlas/*.webp` 与 `cards/*/*.html` 求差集，就是「有图但还没做卡」的词。2026-12-05 一次跑出 44 个，做完 25 个后剩 19 个：actually adopt aggressive alter alternative amaze apparent appreciate attain attend avoid benefit capable cease major per policy republican simply——网络恢复前只能靠这 19 个续命。
- CET-4 词表：`https://raw.githubusercontent.com/mahavivo/english-wordlists/master/CET4_edited.txt`（4615 行，解析出 4531 词）。
- CET-4 ∩ 索引 = 3959 词（87%）；按 83% 折算实际可做约 3300，其中已做 67 → 仍有 3200+ 可做，完全够用。
- 外部免费图库**不用**：unDraw / Open Peeps / Humaaans / ManyPixels / Storyset / DrawKit 都是 SaaS 场景导向，词义对不上且风格（极简扁平线性、黑白线稿）与现有复古厚涂编辑插画冲突。

## 移动端（mobile/）加载性能

- **瓶颈是往返延迟不是带宽**（2026-12-05 实测）：GitHub Pages 到本机 TLS 0.9s、TTFB 2.2s、单张 39KB 图 2.7s。优化只认「减少往返次数/串行台阶」，压字节收益极小。
- **`mobile/sw.js` 必须保留**：图片/音频 cache-first、`data/` network-first(2s)、页面脚本 SWR。删了就等于每次打开重付 2.2s×N。
  - 写缓存只能挂在 dispatch 同步阶段的 `event.waitUntil`；放 `await` 之后 SW 会提前退出、缓存静默写不进去。
  - 导航请求要用 `c.put(req.url, res)`（URL 字符串 key），用 Request 对象存不进。
  - 测 SW 是否真生效：unregister 后第一次 goto 不算，**必须再导航一次**；再断网 reload 验证。
- **`ART_IMG` 由索引 `WORDS_INDEX.img` 提供**（split-data.js 扫 `mobile/img/atlas`），不要再手写白名单——写白名单会让新卡有图也用不到。
- 音频同理：只有 `WORDS_INDEX.audio`（扫 audio 目录）里的词才预取 mp3，否则每卡 2 个 404，而 GitHub Pages 的 404 页自带 9KB 正文。
- favicon 用内联 SVG data URI，别再让浏览器去请求 `/favicon.ico`。
- 首次访问（无 SW）仍 4~5 秒，代码层到顶；要再快得换托管/上 CDN。

## 常用操作
- 生成卡片：`cd D:/apt/英语单词 && node cards/_gen/build.js <词...> --force`（`--dry` 可先校验契约；`--force` 覆盖生成）。
- 刷新索引（仅本地，不推送）：`& "D:\apt\英语单词\更新单词数据.ps1" -NoSync`。
- 截图自检：起 `python -m http.server 8765 --bind 127.0.0.1`，用 playwright-cli 以 msedge 打开 http 地址（file:// 被拦），截图后停服务并清理 `.playwright-cli/` 临时文件。
- 整页截图前必须让所有区块可见，否则中间大片空白：`playwright-cli eval "(()=>{const a=document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale');a.forEach(e=>e.classList.add('visible'));return a.length})()"`。`eval` 多语句要用 IIFE 包，分号分隔会报错。
- `/tmp` 在两次 Bash 调用之间不持久，临时文件放项目内 `.tmp/`。
- 例句 `{{w}}` 只替换原词，变形自己写后缀；y 结尾动词（accompany）不能写 `{{w}}ied`，改用 must/will/can + 原形。
- **占位符只有 `{{w}}` 一种（2026-12-05 又踩一次，共 8 处存量 bug）**：`{{s}}`/`{{d}}`/`{{ed}}`/`{{ing}}`/`{{ged}}`/`{{ly}}`/`{{t}}` 全部无效、会原样输出到页面。写完必跑 `grep -rho '{{[a-z]*}}' cards/_gen/words/*.json | sort | uniq -c`，结果只能有 `{{w}}`。
