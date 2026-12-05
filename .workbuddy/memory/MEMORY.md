# 英语单词词卡项目 · 长期约定

## 眉头/字母动画设计规范

### 字母出场动画必须「每词独特」（2026-12-04 用户明确要求）
- **规则**：新卡的大字字母出场动画要像早期老卡那样「每词一套专属设计」，不能所有卡都用生成器统一的 `mtLetter` + 固定递增延迟。
- **老卡的做法（参考范本）**：
  - 每张卡有专属 `@keyframes` 命名与运动方式：about=字母彩色上浮 `letterFloat`；advance=`letterDashIn`（带配色 electric/paper/gold…）；annual=`letterBloom`（春夏秋冬四色循环）；buckle=`letterThread`（皮革/黄铜配色）；comply=`letterStamp`（印章感）。
  - 每个字母用 `.l1`~`.lN` 单独设 `animation-delay` + `color`，节奏和配色跟着单词气氛走，不是机械的 .08s 递增。
- **生成器现状**：`_hero.css` 里 `.letter` 统一用 `mtLetter`，`.letter:nth-child(n)` 固定 .05/.13/.21… 递增——这是「没独特感」的根因。
- **执行**：以后新建/重做卡片时，在 `cards/_gen/heroes/<word>.js` 的 css 段里覆盖 `.word-anim .letter` 与 `.lN`，写该词专属的关键帧和逐字母配色/节奏（如同现在覆盖眉头一样）。已有 28 张优化过的卡不返工，用户明确说「之前没做的就不用改了，以后注意就行」。

### 眉头通用规范（已固化到生成器，见 build.js / heroes/*.js）
- 单词统一居中（`align:center`），去掉大字水印（`watermark`）。
- **镜像对称不是默认，必须按词义判断（2026-12-04 用户明确纠正）**：用户先要「图案铺满/对称」，但又指出「不能不论适合不适合都对称」。分两类：
  - **保留镜像（`mirror` 默认开）**：物件本身可成对/重复出现才自然——齿轮、拱桥、麦穗、火焰、群点、工具、换乘、飞轮、吊桥、竹、涟漪（construct/flexible/gregarious/judicious/kinetic/lucid/mitigate/persist/suspend/sustain/transfer/ubiquitous/unify/versatile/yield/zeal）。
  - **必须 `mirror:false`（单幅横贯）**：有方向性、唯一主体、线性过程的词——船离岸(abandon)、逆风船头(adverse)、时间线(predict)、远眺(prospect)、铺路(facilitate)、传送带(inspect)、尺子(meticulous)、配额格(quota)、盾牌(prevent)、光路折返(reflect)、重点圈(emphasize)、露珠(ephemeral)、冷墙(xenophobia)、太阳(anticipate)、剂量刻度(sufficient)、天平(evaluate)、单焦点(concentrate)、左右对峙气泡与岔路(contradict/dilemma)、幕布(expose)、扩散中心(expand)、放大镜(observe)、双向汇聚(compete)、资源条(consume)。
  - **做法**：关镜像后**不能只留左侧**（会空荡），要改成「环境元素横贯全宽 + 主体单份」：水波/地平线/桌面线/刻度/传送带延长到 x≈20~860，主体留在文字之外的安全区（viewBox 900 时，屏幕大字约覆盖 viewBox 225~675，安全区是 x<225 与 x>675），右侧用远方景物（小岛、远山、光晕、稀疏人群、散开气流）填满。
  - 辅助线在深色皮肤上别用 `currentColor`/低 opacity（会看不见），改用 `var(--cb-accent)`；浅色皮肤用 `var(--ink)` + opacity≥.3。
- **split 皮肤去斜线**：凡 JSON 里 `"hero":"split"`，hero.js 的 css 第一行必须写 `.hero::before{display:none!important}`（注意是 `.hero` 不是 `.hero-<word>`，已踩坑三次）。
- 所有动画带 `@media (prefers-reduced-motion:reduce)` 降级；「生长/脉冲/呼吸」类动画最低态保持 ≥.7 存在感，避免截图/低点看不见。
- 「流动/扫描」类动画先画一条完整静态淡底轮廓再叠高亮流动段，避免静态截图只捕到残段。

### 意象卡 SVG 必须专属，不能回退默认刺球（2026-12-04 用户指出后固化）
- **规则**：新卡 JSON 的 `scene.template` 若写成词名（如 `"abandon"`），必须同时创建 `cards/_gen/scenes/<word>.js`（导出 `L => svg片段`，可用 scene-kit 的 chip/link/L1）；否则 scenes.js 的 `CUSTOM[name] || SCENES[name] || SCENES.gears` 会回退到默认 gears「带刺圆球」，跟 `scene.main` 文案完全不符。
- 生成后自检：意象卡里不应出现 `transform="rotate(45"`（默认刺球特征），且画面要能对上 `scene.main`。
- 截图自检注意：playwright 连续 `goto` 多页后立刻截图，CSS 可能未加载完（截到浅米底裸 HTML），需每页单独 open + 等待 ≥2s 再截，避免误判配色问题。

### 意象卡改用插画（2026-12-05 用户更新规则，优先于上一条）
- **取图顺序不能颠倒**：① Word Atlas 开源插画（CC BY 4.0，索引 `https://raw.githubusercontent.com/designfuchen/word-atlas/main/public/atlas/index.json`，图 `.../img/<word>.webp`，现存 7298 词）→ ② 其它 CC0/CC BY 图库 → ③ AI 生成 512×512（裁右下角水印、转 WebP 20~60KB）→ ④ 才手绘 SVG。
- 图片一律存 `mobile/img/atlas/<word>.webp`。`build.js` 构建时检测到图就输出 `.ic-photo` + `<img>` + `.ic-credit`（AI_ART 集合里的词写「AI 生成」，其余写「Word Atlas Contributors / CC BY 4.0」），检测不到才回退 `renderSVG(scene)`。
- `.ic-photo` / `.ic-credit` 样式在 `card-base.css`，不要在卡里重写。
- 索引脚本只抓 `ic-svg`，因此图卡显示「意象卡=无」属正常；words-data.js / mobile index 本来就没有缩略图字段。
- 仍用手绘 SVG 的旧卡：buckle / correlate / ephemeral / gregarious / judicious / kinetic / lucid / reunite / revolve / ubiquitous / xenophobia（Word Atlas 均无对应图，需 AI 生成才能统一）。
- 眉头图案安全区经验：释义胶囊在 hero 里大约压住 viewBox y 111~161、x 225~675，横贯底部的道具（日历、文件）会与胶囊打架，实体道具放两侧或 y>165 的底带。

## 常用操作
- 生成卡片：`cd D:/apt/英语单词 && node cards/_gen/build.js <词...> --force`（`--dry` 可先校验契约；`--force` 覆盖生成）。
- 刷新索引（仅本地，不推送）：`& "D:\apt\英语单词\更新单词数据.ps1" -NoSync`。
- 截图自检：起 `python -m http.server 8765 --bind 127.0.0.1`，用 playwright-cli 以 msedge 打开 http 地址（file:// 被拦），截图后停服务并清理 `.playwright-cli/` 临时文件。
