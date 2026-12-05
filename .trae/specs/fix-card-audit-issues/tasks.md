# Tasks

- [ ] Task 1: 插画清单改为自动生成（根因修复）
  - [ ] SubTask 1.1: `cards/_gen/split-data.js` 扫描 `mobile/img/atlas/*.webp`，输出 `mobile/data/photos.js`（`window.PHOTO_SET` 数组 + `window.AI_PHOTO` 来源数组）
  - [ ] SubTask 1.2: `mobile/index.html` 引入 `data/photos.js`，位置在 `data/index.js` 之后、`js/deck.js` 之前
  - [ ] SubTask 1.3: `mobile/js/deck.js` 的 `artHtml()` / 插图标签改为读 `PHOTO_SET`，删除手工 `ART_IMG`、`ART_AI`
  - [ ] SubTask 1.4: 重跑 `更新单词数据.ps1 -NoSync` + `split-data.js`，`node --check mobile/js/deck.js` 通过

- [ ] Task 2: 补齐漏登记的 10 个词，处理孤儿图
  - [ ] SubTask 2.1: 确认 abundant、accelerate、accompany、accomplish、accurate、assemble、glimpse、illustrate、negotiate、postpone 在刷词页显示插画与「词光 CC BY」标签，不再空白
  - [ ] SubTask 2.2: `acquire.webp` 无卡片也无移动端数据，删除该图；若确需该词则改为补建整张卡片（默认删除，不新建内容）

- [ ] Task 3: 重写 71 张卡的意象句（画面 + 词义收束）
  - [ ] SubTask 3.1: 分批 1（a–c 段，约 18 词）：改 `cards/_gen/words/*.json` 的 `scene.main` 或直接改 HTML 的 `ic-main`，用 `——` 或 `：` 落到词义
  - [ ] SubTask 3.2: 分批 2（d–f 段，约 18 词），同上
  - [ ] SubTask 3.3: 分批 3（g–m 段，约 18 词），同上
  - [ ] SubTask 3.4: 分批 4（n–z 段，剩余约 17 词），同上
  - [ ] SubTask 3.5: 每批结束后跑 `更新单词数据.ps1 -NoSync` + `split-data.js`，确认移动端 `scene` 同步
  - [ ] SubTask 3.6: 11 个手绘 SVG 词（buckle、correlate、revolve、reunite、ephemeral、gregarious、judicious、kinetic、lucid、ubiquitous、xenophobia）同样补齐收束句

- [ ] Task 4: 清理死亡样式
  - [ ] SubTask 4.1: 删除 104 张照片卡 `<style>` 中的 `.image-card .ic-svg*` 纠偏规则（保留仍有 `ic-svg` 的 11 张卡）
  - [ ] SubTask 4.2: 抽查 2 张卡渲染前后一致（图片宽度、圆角、无塌陷）

- [ ] Task 5: 校验脚本增强与回归
  - [ ] SubTask 5.1: `cards/_gen/check.js` 增加：图片文件存在性、webp↔卡片↔移动端数据一致性、孤儿图片、`ic-main` 收束句式、`section` 数量
  - [ ] SubTask 5.2: 回归 `node cards/_gen/check.js` 全绿（既有的 consume / ephemeral 场景重复告警除外）
  - [ ] SubTask 5.3: 浏览器抽查：PC 卡片页 3 张（含 1 张新图词）、刷词页连续 3 张（含 abundant、negotiate），确认配色、插画、文案、控制台无报错

# Task Dependencies
- Task 2 依赖 Task 1（清单自动化后 10 个词才会显示）
- Task 5 依赖 Task 1、Task 2、Task 3、Task 4
- Task 3 与 Task 4 相互独立，可并行
