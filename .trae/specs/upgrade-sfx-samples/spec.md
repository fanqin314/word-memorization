# 音效升级 Spec

## Why

现有 15 个音效全部由 WebAudio 现场合成（正弦 / 三角 / 方波 + 滤波噪声）。在手机外放上偏尖、偏薄，`rate0`、`bad` 的方波低频和 `flip`、`skip` 的高频噪声连续出现时听感疲劳，用户明确反馈「有点难听」。同时，新增的数据页双滚轮、撤回上一张、连对里程碑还没有声音反馈。

## What Changes

- 引入开源音效库 [uisfx](https://github.com/romainsimon/uisfx) 的音色样本（代码 MIT、音频 CC0）：主选 `soft` 包（圆润、偏暖，适合移动学习），`zen` 包（纸张、木质感）作为试听备选。
- 取 18 个短样本落到 `mobile/audio/sfx/`，单个约 3–8 KB，整体约 100 KB；Service Worker 现有 `mp3` cache-first 规则直接覆盖，不改缓存策略。
- `sfxPlay(name)` 对外签名保持不变，内部改为「样本优先、合成兜底」；原有 cue 名称全部保留，60 余处调用点无需改动。
- 重新做响度与音色匹配：统一主增益与限幅器、逐 cue 增益表、`rate2` 连击用 `playbackRate` 升调；合成音仅作兜底，并收敛最刺耳的方波与高频噪声。
- 新增 3 个音效：`tick`（数据页计划双滚轮逐档）、`undo`（撤回上一张）、`streak`（连对 5 张的里程碑）。
- 音频在页面空闲时预取并解码；失败只记一次 miss、不重复请求、不阻塞交互。
- 不改 `wc_sound_v1` 开关、振动与 UI：关闭音效时仍然全部静音且不振动。

## Impact

- 受影响能力：全局音效播放、刷词评分、翻卡、拼写、面板开合、期末答题、数据页计划滚轮、撤回。
- 受影响代码：`mobile/js/deck.js`（音效层与撤回）、`mobile/js/stat.js`（滚轮 tick）、新增 `mobile/audio/sfx/*`。
- 不受影响：词库数据、队列逻辑、存储键结构、SW 缓存策略、电脑版工作站。

### Cue 映射

| cue | 触发场景 | uisfx cue |
| --- | --- | --- |
| `tap` | 切页、展开收起等通用轻点 | `select` |
| `pick` | 牌组 / 选项选中 | `press` |
| `rate2` | 认识（连击升调） | `reward` |
| `rate1` | 有点印象 | `info` |
| `rate0` | 不认识 | `warning` |
| `skip` | 跳过这张 | `skip-next` |
| `flip` | 翻面 / 翻句 | `swipe` |
| `drop` | 拼写落格 | `snap` |
| `ok` | 拼写完成、答对 | `success` |
| `bad` | 拼错、答错 | `error` |
| `nudge` | 排序点错等轻微阻止 | `blocked` |
| `done` | 一轮完成 | `complete` |
| `goal` | 今日达标 | `achievement` |
| `panelOpen` | 牌架 / 抽屉展开 | `open` |
| `panelClose` | 牌架 / 抽屉收起 | `close` |
| `tick`（新） | 计划双滚轮每过一档 | `progress-step` |
| `undo`（新） | 撤回上一张 | `undo` |
| `streak`（新） | 连对 5 张 | `streak` |

## ADDED Requirements

### Requirement: CC0 样本音效库

系统 SHALL 以 CC0 授权的短音频样本作为音效主音源，并在 `mobile/js/deck.js` 顶部注明来源与许可；不引入需要构建步骤的运行时依赖。

#### Scenario: 正常播放样本
- **WHEN** 用户点击「认识」触发 `rate2`
- **THEN** 播放 `reward` 样本而不是现场合成的铃音
- **AND** 连击第 2–6 张时通过 `playbackRate` 逐档升调，听感与旧版「珠子落碗」一致

#### Scenario: 样本不可用
- **WHEN** 音频尚未解码完成，或某个文件加载失败
- **THEN** 该次播放退回现有合成音，交互不中断、不报错
- **AND** 同一文件失败后不再重复请求（记入 miss 集合）

### Requirement: 响度一致且不刺耳

系统 SHALL 对 18 个 cue 做逐项增益归一，主输出经过限幅器，任何组合都不出现削波、爆音或明显响度跳变。

#### Scenario: 连续轻点
- **WHEN** 用户快速连续切换底部 tab 触发多次 `tap`
- **THEN** 声音重叠但不刺耳、不削波
- **AND** `tick` 在滚轮快速滑动时按最小间隔节流，不连成一片

### Requirement: 新交互音效

系统 SHALL 为计划滚轮、撤回、连对里程碑提供独立且克制的反馈。

#### Scenario: 调节计划滚轮
- **WHEN** 用户在数据页把「每天背单词」或「完成天数」滚过一档
- **THEN** 播放一次 `tick`，且两次 `tick` 间隔不小于约 60ms

#### Scenario: 撤回上一张
- **WHEN** 用户点「撤回」并成功退回上一张
- **THEN** 播放 `undo`，并保留原有 toast

#### Scenario: 连对里程碑
- **WHEN** 连续第 5 张点「认识」
- **THEN** 在 `rate2` 之上叠加一次 `streak`；同一段连击只在第 5 张响一次

### Requirement: 静音与离线不回归

系统 SHALL 保持音效开关、振动与离线行为的既有语义。

#### Scenario: 关闭音效
- **WHEN** 用户点音效开关关闭
- **THEN** 任何 cue 都不发声，`navigator.vibrate` 也不再触发

#### Scenario: 离线二次进入
- **WHEN** 页面已在线访问过一次（样本进入 SW 缓存），之后离线打开
- **THEN** 音效仍能正常播放
- **AND** 首屏脚本与交互不被音频预取阻塞

## MODIFIED Requirements

### Requirement: 原有音效音色

15 个既有 cue 的名称、触发时机与振动保持不变，仅替换音源与响度；`rate2` 的连击升调与 `goal` 的达标庆祝仍保留。

## REMOVED Requirements

无。所有 cue 名称继续可用，不做重命名或删除。
