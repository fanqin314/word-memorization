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
- 图案左右对称铺满：build.js 的 `mirrorHeroSVG()` 自动把 hero SVG 水平翻转复制到右侧（`opacity=.5`，`data-hero-mirror` 幂等）；自带对称/铺满的卡在 hero.js 导出 `mirror:false`。
- 每张卡一套专属动态 SVG 画面，贴合词义和原皮肤，主体放左侧（镜像补右），带顶部三色彩条。
- **split 皮肤去斜线**：凡 JSON 里 `"hero":"split"`，hero.js 的 css 第一行必须写 `.hero::before{display:none!important}`（注意是 `.hero` 不是 `.hero-<word>`，已踩坑三次）。
- 所有动画带 `@media (prefers-reduced-motion:reduce)` 降级；「生长/脉冲/呼吸」类动画最低态保持 ≥.7 存在感，避免截图/低点看不见。
- 「流动/扫描」类动画先画一条完整静态淡底轮廓再叠高亮流动段，避免静态截图只捕到残段。

### 意象卡 SVG 必须专属，不能回退默认刺球（2026-12-04 用户指出后固化）
- **规则**：新卡 JSON 的 `scene.template` 若写成词名（如 `"abandon"`），必须同时创建 `cards/_gen/scenes/<word>.js`（导出 `L => svg片段`，可用 scene-kit 的 chip/link/L1）；否则 scenes.js 的 `CUSTOM[name] || SCENES[name] || SCENES.gears` 会回退到默认 gears「带刺圆球」，跟 `scene.main` 文案完全不符。
- 生成后自检：意象卡里不应出现 `transform="rotate(45"`（默认刺球特征），且画面要能对上 `scene.main`。
- 截图自检注意：playwright 连续 `goto` 多页后立刻截图，CSS 可能未加载完（截到浅米底裸 HTML），需每页单独 open + 等待 ≥2s 再截，避免误判配色问题。

## 常用操作
- 生成卡片：`cd D:/apt/英语单词 && node cards/_gen/build.js <词...> --force`（`--dry` 可先校验契约；`--force` 覆盖生成）。
- 刷新索引（仅本地，不推送）：`& "D:\apt\英语单词\更新单词数据.ps1" -NoSync`。
- 截图自检：起 `python -m http.server 8765 --bind 127.0.0.1`，用 playwright-cli 以 msedge 打开 http 地址（file:// 被拦），截图后停服务并清理 `.playwright-cli/` 临时文件。
