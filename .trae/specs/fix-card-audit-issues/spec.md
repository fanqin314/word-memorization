# 修复卡片与移动端审计问题 Spec

## Why
批量接入插画后，「哪些词有图」在 `deck.js` 里靠手工维护一份 `ART_IMG` 清单，与 `mobile/img/atlas/` 实际文件已经不同步：10 个词移动端意象区直接空白，另有 1 张图没有对应卡片。同时 71 张卡的 `ic-main` 仍然只描述画面、没有落到词义，与本项目已定的文案标准不符。

## What Changes
- **BREAKING（内部接口）**：`ART_IMG` 手工清单取消，改由 `split-data.js` 扫描 `mobile/img/atlas/` 生成 `mobile/data/photos.js`，`deck.js` 读取 `window.PHOTO_SET`
- 补齐 abundant、accelerate、accompany、accomplish、accurate、assemble、glimpse、illustrate、negotiate、postpone 的移动端插画
- 处理孤儿图片 `acquire.webp`（无卡片、不在移动端数据）
- 按「画面描述 + 词义收束」句式重写 71 张卡的 `ic-main`，并同步移动端 `scene` 文案
- 清理 104 张卡 `<style>` 里已无对应元素的 `.ic-svg` 纠偏规则
- `check.js` 增加四类校验：图片↔清单↔卡片↔移动端数据一致性、`ic-main` 句式、`section` 数量、孤儿资源

## Impact
- 影响能力：插画渲染、文案一致性、构建校验
- 影响代码：`cards/_gen/split-data.js`、`cards/_gen/check.js`、`mobile/js/deck.js`、`mobile/data/`、`words-data.js`、`cards/**/*.html`、`cards/_gen/words/*.json`（仅涉及重写文案的词）

## ADDED Requirements

### Requirement: 插画清单自动生成
系统 SHALL 在生成移动端数据时扫描 `mobile/img/atlas/` 目录，输出图片清单 `mobile/data/photos.js`；移动端 SHALL 只依据该清单决定是否渲染插画。

#### Scenario: 新增插画无需改 JS
- **WHEN** 把 `<word>.webp` 放进 `mobile/img/atlas/` 并重建数据
- **THEN** 该词在刷词页显示插画与对应署名，开发者不需要编辑 `deck.js`

#### Scenario: 清单与文件一致
- **WHEN** 图片被删除而卡片仍引用
- **THEN** `check.js` 报错并指出具体词

### Requirement: 资源一致性校验
`check.js` SHALL 校验以下四项，任一不满足即返回非零：
- 每张卡片引用的本地图片文件存在
- 每张 webp 都有对应卡片
- 每张 webp 都在移动端数据中
- `mobile/data/art/` 覆盖所有有 `mst` 的词

#### Scenario: 检出孤儿图片
- **WHEN** `mobile/img/atlas/` 存在没有卡片的图
- **THEN** 输出「孤儿图片：<word>」并失败

### Requirement: 意象句统一句式
每张卡 `.ic-main` SHALL 采用「先描述画面，结尾点出词义」的句式（用「——」或「：」收束，或直接落到词义词），移动端 `scene` 与之保持一致。

#### Scenario: 校验句式
- **WHEN** 运行 `check.js`
- **THEN** 不存在「ic-main 未落到词义」告警

### Requirement: 清理死样式
卡片 `<style>` 中 SHALL 不保留已无对应元素的样式规则。

#### Scenario: ic-svg 规则
- **WHEN** 某卡意象区已改为 `.ic-photo`
- **THEN** 该卡不再包含 `.image-card .ic-svg` 等纠偏规则，渲染结果不变

## MODIFIED Requirements

### Requirement: 意象图来源与署名
（原规则见 README「三、意象图：先搜，再画」）
取图顺序不变：词光 → 其它 CC0/CC BY → AI 生成 → 手绘 SVG。修改点在于：有插画时**只需放图并重建数据**，清单由脚本产出；署名仍按来源区分「插画 · Word Atlas Contributors / CC BY 4.0」与「插画 · AI 生成」，由 `build.js` / `split-data.js` 自动带出，不再手工写进 JS。

## REMOVED Requirements

### Requirement: 手工维护 ART_IMG / ART_AI 清单
**Reason**：图片与清单两处维护，已导致 10 个词移动端意象空白、1 张孤儿图。
**Migration**：`split-data.js` 生成 `photos.js`；`ART_AI` 仅保留 AI 图来源标记，随 `build.js` 的 `AI_ART` 集合一并写入数据，`deck.js` 不再各自维护。
