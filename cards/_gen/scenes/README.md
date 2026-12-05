# scenes/ — 手绘意象 SVG（仅图片缺失时使用）

## 什么时候需要在这里写文件

**只有当该词没有插画时。** 判断方法：

```bash
ls ../../mobile/img/atlas/<word>.webp
```

- **有图** → 什么都不用写。`build.js` 会输出 `.ic-photo` + `<img>`，
  `renderScene()` 根本不会被调用，本目录下同名文件是死代码。
- **无图** → 才需要，且分两种情况：
  - JSON 的 `scene.template` 填的是**内置语义名**（`dew` / `prism` / `everywhere` /
    `arch` / `gears` / `toolkit` / `shield` / `ripple` / `loop` / `bridge` /
    `magnify` / `spring` / `wave` / `scale` / `key` / `seed` / `orbit` /
    `headwind` / `duel` / `gauges`）→ 直接复用内置，**也不用写文件**。
  - `scene.template` 填的是**词名**（如 `"ephemeral"`）→ 必须建 `scenes/<word>.js`，
    否则回退逻辑 `CUSTOM[name] || SCENES[name] || SCENES.gears` 会掉到默认的
    「带刺圆球」，跟文案完全不符。

## 文件格式

```js
// 导出 L => svg 片段；L 是 scene-kit 的零件工具
module.exports = L => `
  <path d="..."/>
`;
```
可用零件见 `../scene-kit.js`（`chip` / `link` / `L1` 等）。
注意结尾是单个分号 `;`，不是 `};`。

## 目录现状（2026-12-05）

- 46 个文件中，**41 个属于已有插画的词**，按现行逻辑不再被调用，
  保留作为图片失效时的兜底。
- 真正在生效的只有 5 个：`correlate` `gregarious` `judicious` `kinetic` `xenophobia`。

## 历史遗留

早期 11 张卡（buckle / correlate / ephemeral / gregarious / judicious / kinetic /
lucid / reunite / revolve / ubiquitous / xenophobia）在 Word Atlas 查不到图，
它们各有手绘 SVG。将来若要统一风格，这一批需要走 AI 生成（512×512、转 WebP）。
