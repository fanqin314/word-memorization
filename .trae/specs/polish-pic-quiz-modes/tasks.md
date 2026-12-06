# Tasks

- [ ] Task 1: 题头补齐模式标识与进度
  - [ ] SubTask 1.1: `picHeadHtml(list)` 输出模式名（`picModeLabel()`）+ 题号 + 进度条，混合练习保留分步标签
  - [ ] SubTask 1.2: `pic.css` 调整 `.pic-meta-row` 排版，保证四个模式文字宽度不抖动（等宽数字 + 固定行高）
  - [ ] SubTask 1.3: 验证四种模式顶栏文案与进度百分比正确

- [ ] Task 2: 选项入场与判题反馈动效
  - [ ] SubTask 2.1: 新题渲染时给每个 `.pic-opt` 加 `--i` 序号，CSS 用 `animation-delay: calc(var(--i) * 30ms)` 依次入场
  - [ ] SubTask 2.2: `.pic-opt.ok` 增加轻抬 + 勾号弹入关键帧；保留 `.bad` 抖动
  - [ ] SubTask 2.3: 与现有 `.pic-wrap` 的 `picIn/picOut` 串联，避免双重位移叠加
  - [ ] SubTask 2.4: `prefers-reduced-motion` 下关闭以上全部

- [ ] Task 3: 图片淡入与下一题预加载
  - [ ] SubTask 3.1: 图片加 `img-done` 类（`onload` 后）并用 CSS 透明度过渡代替直接出现
  - [ ] SubTask 3.2: `renderPic()` 末尾预取 `picQueue()[(picIdx+1)]` 的插画（`new Image().src`）
  - [ ] SubTask 3.3: 检查看词选图四张选项图的 `decoding="async"` 与尺寸占位，避免解码阻塞

- [ ] Task 4: 看图选中文的释义呈现
  - [ ] SubTask 4.1: 新增释义拆分函数：按 `·`、`|`、`、` 归一化后拆成「主义 + 次义」
  - [ ] SubTask 4.2: `picTextOptions` 仅在看图选中文时输出两段式 HTML（主义正常、次义更小更浅），英文选意保持原样
  - [ ] SubTask 4.3: 单行展示，超长时次义省略，卡片高度不变

- [ ] Task 5: 看图选中文的错题提示
  - [ ] SubTask 5.1: `picPaintHints` 的例句分支放开到 `type === 'zh'`，沿用 `WORDS_QZH` 的挖空 + 官方译文
  - [ ] SubTask 5.2: 确认提示区高度（`clamp` + `picFitHints`）在两句提示同时出现时不裁切

- [ ] Task 6: 性能细节
  - [ ] SubTask 6.1: `.pic-hints` 加 `contain:layout paint`，`.pic-stage` 加 `contain:layout`
  - [ ] SubTask 6.2: `resize` 监听去抖（`requestAnimationFrame` 或 120ms 定时）
  - [ ] SubTask 6.3: `picEnsureExamples` 保证只注入一次，重复进入模式不重复请求

- [ ] Task 7: 浏览器实测与回归
  - [ ] SubTask 7.1: 四种模式各答对/答错一轮，检查动效顺序、选项不被裁切、提示区不遮选项
  - [ ] SubTask 7.2: 连续快速答对 10 题，观察是否有白闪/明显掉帧
  - [ ] SubTask 7.3: 控制台零报错

# Task Dependencies
- Task 2 依赖 Task 1（题头结构确定后再调选项节奏）
- Task 5 依赖 Task 2（提示区高度在同一轮调整）
- Task 7 依赖 Task 1–6
