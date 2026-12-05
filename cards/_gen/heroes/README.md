# heroes/ —— 眉头怎么来

## 默认：用 hero-kit，8 行

复制 `_tpl.js` 改名成 `<word>.js`，只改三个字段：

```js
const { hero } = require('../hero-kit');
module.exports = hero({
  word: 'abundant',
  art: 'horizon',                                              // 8 选 1
  letters: { preset: 'drop', colors: ['--cb-accent', '--cb-3', '--hero-word'] }
});
```

- `art`（画面构型）：`horizon` 地平线+低丘（默认）/ `hills` 远山 / `ripple` 波纹 /
  `arch` 门拱 / `ribbon` 斜带 / `beam` 光束 / `grid` 刻度点阵 / `frame` 双线边框
- `letters.preset`（字母出场）：`rise` 上浮 / `drop` 下落压弹 / `type` 打字机 / `pop` 放大回弹 /
  `slide` 横滑 / `stamp` 盖章 / `tilt` 倾斜落下 / `fade` 呼吸淡入
- 可选：`bands: true` 顶部多色竖条；`drift: true` 极缓漂移（不必要就别开）

生成器会打印成品 CSS，约 25 行、1.7 KB，不用手写。

## 为什么可以简单了

1. 构型内置，天然避开释义胶囊安全区（viewBox `x225~675` / `y111~161`）：
   主体只落在两侧、顶部 `y<105`、底部 `y>168` 三条带里。
2. 构型本身横贯全宽，`mirror` 由 hero-kit 固定为 `false`，不用再逐词判断要不要镜像。
3. 颜色一律 `currentColor`（继承主题的 `--hero-ink`）：深底主题（wine / neon / radio）
   自动变米白，浅底主题（puzzle / seal / swiss）自动变深墨，不用逐主题调。
   **`--cb-accent` 别用在细线/角标上**——它在深红底上等于隐形；只适合当面积块（`ribbon` 那种）。

## 什么时候才手写全 SVG

只有一种情况：词义的画面感强到「不画出来就可惜」，而且构型库表达不了。
比如已有的 `abandon`（船离岸）、`adverse`（逆风船头）、`buckle`（皮带扣）、`comply`（印章）。
这类照旧写完整 `{ css, html }`，也不要求返工改造——**存量 30 多张手绘卡保持原样**。

## 契约

`<word>.js` 必须导出 `{ css, html, mirror? }`，`html` 非空，否则 build 直接报错。
供兜底的旧文件不要删：`scenes/` 下的手绘场景在插画缺失时会自动接上。
