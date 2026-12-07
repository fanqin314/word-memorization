# Tasks

- [ ] Task 1: 选定并落地 CC0 音效样本
  - [ ] SubTask 1.1: 试听 uisfx `soft` 与 `zen` 包，确定主包（默认 `soft`），按 spec 映射表核对 18 个 cue 的文件名
  - [ ] SubTask 1.2: 从 `https://unpkg.com/uisfx@0.4.0/sounds/<pack>/<cue>.mp3` 下载样本，校验可解码、时长 ≤1.5s；必要时用 ffmpeg 转单声道 96kbps 并去掉首尾静音
  - [ ] SubTask 1.3: 落到 `mobile/audio/sfx/`，命名与 cue 一致（如 `rate2.mp3`），在 `mobile/js/deck.js` 头部注释写明「uisfx · 音频 CC0 1.0 · 代码 MIT」与来源链接
  - [ ] SubTask 1.4: 确认总体积约 100 KB，不新增构建步骤与运行时依赖

- [ ] Task 2: 重构音效播放层（`mobile/js/deck.js`）
  - [ ] SubTask 2.1: 增加样本加载与解码缓存（`Map`），页面空闲时预取；失败记入 miss，不重复请求
  - [ ] SubTask 2.2: `sfxPlay(name)` 改为样本优先、合成兜底；主增益与限幅器沿用，补一张逐 cue 增益表
  - [ ] SubTask 2.3: `rate2` 的连击升调改用 `BufferSource.playbackRate`，保留 `sfxStreak` 计数与振动
  - [ ] SubTask 2.4: 兜底合成音收敛：降低方波与高频噪声、统一短包络，避免兜底时又回到刺耳音色

- [ ] Task 3: 接入新增音效
  - [ ] SubTask 3.1: `mobile/js/stat.js` 两只计划滚轮落档时播放 `tick`，加 60ms 节流，惯性滚动不连发
  - [ ] SubTask 3.2: `mobile/js/deck.js` 的 `undoLast()` 成功撤回后播放 `undo`
  - [ ] SubTask 3.3: 连对第 5 张时叠加一次 `streak`（同一段连击只响一次，断开后重置）

- [ ] Task 4: 验证与发布
  - [ ] SubTask 4.1: `node --check` 检查 `mobile/js/deck.js` 与 `mobile/js/stat.js`
  - [ ] SubTask 4.2: 本地 8824 端口逐项触发 18 个 cue（评分 / 翻卡 / 拼写 / 面板 / 期末 / 滚轮 / 撤回 / 达标），确认无 404、无控制台报错
  - [ ] SubTask 4.3: 验证静音开关（不发声、不振动）、离线二次进入可播、首屏未被音频预取拖慢
  - [ ] SubTask 4.4: 提交并推送，确认线上资源可访问

# Task Dependencies

- Task 2 依赖 Task 1（需要样本文件与映射）
- Task 3 依赖 Task 2（新 cue 走同一播放层）
- Task 4 依赖 Task 1–3
