# 英语单词词卡项目 · 长期约定

> 完整版（含举例、踩坑细节）已归档到 `.workbuddy/memory/detail/conventions-2026-12-06.md`，本文件只保留必守规则。

## 卡片流水线
- 两件套：`cards/_gen/words/<w>.json`（数据）+ `cards/_gen/heroes/<w>.js`（眉头，用 `hero-kit`）→ `node cards/_gen/build.js <w...> --force`。有 `mobile/img/atlas/<w>.webp` 就自动走插画，`scenes/<w>.js` 变死代码，不必写。
- JSON 契约（强校验）：family 6~8、collocations 5、examples 4、pitfalls 3、compare.rows 5~6、fills 5、review 4。
- **pitfalls 必须写成短语级对照**：`wrong` / `right` 两边都是英文短语（`much robot → many robots`）。写成"两词一样 → 有差别"这类概念判断不合规范（第 15 轮为此返工 167/300 条）。自查：`wrong`/`right` 里没有 `[A-Za-z]` 就是不合格。
- **每写完一批 25 词就立刻跑校验，别攒到最后**：第 16 轮四批分别退回 19 / 29 / 14 / 23 条不合格（全是「可数 / 不可数」「只指 A / 也指 B」），因为每批都攒着等到最后才发现。校验脚本要一次查四项：`scene.main` 上下限 34~49、pitfalls 两侧含英文、fills 每条含 `___`、每条 example 含 `{{w}}`。
- 例句占位符**只有 `{{w}}`**；变形自己写后缀（y 结尾动词用 must/will/can + 原形）。写完必跑 `grep -rho '{{[a-z]*}}' cards/_gen/words/*.json | sort | uniq -c`。
- **fills 的 5 句每条必须含 `___`**，漏一处 `build.js` 会报「填空题缺少 ___ 占位」并**中断整个 build**（后续词全部不生成）。批量写完先跑一遍检查脚本。
- `writeSample` 必须 >20 字符，短句最容易翻车（'What is your {{w}}?' 只有 18；`I have a {{w}} ache.` 恰好 20 也不算 >20）。写在 30 字符上下最稳，句首大写的词（Let/Ask/Think）要把 `{{w}}` 挪进句中，否则没有占位符。
- `writeSample` 里的 `{{w}}` 由 build 自动替换（2026-12-07 修，之前漏了，全库 844 张造句框 placeholder 直接露出 `{{w}}`）。自检时如果又看到 `placeholder` 里带 `{{w}}`，就是这里的替换被回退了。
- 文案必须**先看图再写**：词光图是通用场景插画，不针对词义生成，先写文案再套图必错位。且**只写图里确实出现的人/物**——凭想象补"站着的人""窗帘""水瓶"必返工（第 12 轮改了 3 张）。

## 意象卡文案：借图说词，不是图注（2026-12-07 用户要求）
- **`scene.main` 必须是"画面起头 → `——` → 落到词义"**，禁止清点物件（"旁边有两只杯子和一盘水果，背景是浅色墙"这种）。用户原话："不要是只对图片的描述，更多是借图片描述单词方便记忆"。
- 标准句式：`<图里那个最典型的形态/动作>——<这词指什么/干什么用/和别的词差在哪>`。例：`那只深蓝搪瓷壶肚子鼓、嘴往上翘，水一滚就从嘴里喷白汽——专管烧开水的就它，有盖有把手，不装别的`。
- 长度 **34~49 字（49 是硬线，34 是下限，两头都容易踩）**，中位控制在 40~43：`.ic-main` 22px 在 430 宽屏上正好 3 行；超 50 字会到 4 行，压扁首屏，不足 34 字则显得单薄、图片压过文字。**写完必须跑一遍上下限统计**——第 15 轮 39/100 超上限（最长 64），第 16 轮每批又有 2~6 条掉到 32~33。`build.js` 渲染时自动补句号，文案末尾不写句号。
- 抽象词/虚词照样这么写：抓图里的一个转折点落到词义——`however`="左边一片阳光、右边一片雨幕压下来——同一件事偏有两种说法"；`except`="只有一个女孩被留在圈外——它是圈里那些之外的那一个"。
- `scene.sub`=一句更口语的锚点/辨析（"烧水的那只，不是泡茶的杯"/"先划一堆，再把它划出去"），**不复述 main**。
- 中文引号用「」，不用 ASCII `"`。
- 改 `scene.main` 后**必须重跑 `更新单词数据.ps1`**：索引 `mobile/data/index.js` 存了 `scene` 全文，不刷新则移动端列表/搜索还是旧文案。
- `root.sense` 仍是旧写法（"画面里深蓝水壶正冒热气"），只在背面构词块 + 详情页出现，正面看不到。

## 文案分工与版面（2026-12-06 用户要求）
- root-line 三段各司其职不互相复述：`stem`=裸词根拆解、`origin`=词根本义一句、`sense`=画面引申一句。`ic-sub` 只点破、不再复述词源。
- 长文案不删只改显示（`build.js` 的 `LIM`）：`origin>40` → 移出虚线框成 `<p class="root-note">`；`stem>18` → 加 `stem-long` 去胶囊独占一行。超长只 warn。
- 手机刷词卡正面**不显示** `morph` 词根整行（词根在背面「构词」块 + 详情页）；删后 `.art-frame` max-height 提到 `min(60vh,480px)`。
- `.root-line .stem` 禁止 `white-space:nowrap`；新增 stem 变体选择器要写 `.root-line .stem.stem-long` 提特异性（皮肤同名规则会覆盖）。

## 眉头
- 轻量档：`hero({word, art:'horizon', letters:{preset:'drop', colors:[]}})`；8 构型 `horizon/hills/ripple/arch/ribbon/beam/grid/frame`，8 动效 `rise/drop/type/pop/slide/stamp/tilt/fade`。颜色仍逐词自定义保持独特性，不再手绘。存量手绘卡不返工。
- 颜色铁律：构型线条用 `currentColor`（跟 `--hero-ink` 走），`--cb-accent` 只能当面积块；深红底（wine）上 accent 等于隐形。
- **深底卡（wine/neon/radio/dark）**：① accent 别选亮的（会糊亮斑）；② 字母色绝不用 accent，用实色浅色 `#FFF8EC/#DFBB7C/#9EC0CC/#B6CAA3/#D08E8E`；③ `accentSoft/c2Soft/c3Soft` 永远按"浅纸上的淡块"写，不写深色实调；④ `.pos-anim/.ipa-anim/.spell-hint` 深底覆盖已在 `skins.js`，勿删。
- `ribbon` 在浅底一定发灰 → 浅底改 `grid`/`hills`。
- `split` 皮肤 hero.js css 第一行写 `.hero::before{display:none!important}`（是 `.hero` 不是 `.hero-<word>`）。
- 镜像（`mirror`）只在 hero-kit 里固定 false；手绘卡按词义判断：可成对/重复出现的物件才镜像，有方向性/唯一主体的必须单幅。
- 长词 ≥10 字母：配色别超 3 色、`wordSize` 68~76。
- **≥8 字母的词不要配 `font:'serif'`**：elephant 的 `ele` 衬线咬成一团，降字号无效，改 `sans` 才清楚。`frame` art 只画两道细线、几乎隐形；`vlines` 是 motif 不是 art 构型，写进 hero.js 会静默不画。
- 所有动画带 `prefers-reduced-motion` 降级；生长/脉冲类最低态 ≥.7 存在感。
- `skins.js` 的 motif 只有 `blueprint/confetti/contour/dots/grid/hazard/ripple/rules/stripe/vlines/waves/none`，写 `rays` 会静默失效。
- 释义胶囊压住 hero 的 y111~161 / x225~675，道具放两侧或 y>165。

## 选词与取图
- **选词必须对齐 `cards/_gen/data/cet4.txt`（四级大纲 4524 词）+ atlas 的 `cefr` 字段分层**，按 A1→A2→B1→B2 推进。**不要按 atlas 词库字母序挑**——前 9 轮那么做导致完成度倒金字塔（A1 61%/A2 10%/B1 14%/B2 8%）。
- **当前进度（第 16 轮后）**：卡片 1575 张、覆盖率 33.1%。A2 池 `.tmp/r12_pool.json` 已取到索引 532（末词 text），**只剩 75 词**，再做一轮 A2 就见底，之后要换 B1 池（按 atlas `cefr` 取 3 级）。
- 计覆盖率别直接读 cet4.txt 的行（首行有 UTF-8 BOM 和「大学英语四级词汇表」标题）：跳过 BOM/标题行、按空白与逗号切词、只留纯字母 token，再去和 `cards/*/*.html` 的文件名求交。
  - atlas 每条 `words[i] = [word_lower, word, zh, ipa, cefr(0~5), topic(索引), media]`；CEFR 映射 `['A1','A2','B1','B2','C1','C2']`，topic 查 `idx['topics']`。
  - 剔除：纯虚词/代词/数词（about/and/by/eighteen/first…）、专有名词（国名/语言/月份/星期）、助动词变体。
- 取图顺序：Word Atlas（`api.github.com/repos/designfuchen/word-atlas/contents/public/atlas/img/<w>.webp` 取 base64 `content`，最稳；raw/jsdelivr 常 502）→ 其它 CC0/CC BY → AI 生成 → 手绘。
- **批量下载 >50 张必须带 token**（`Authorization: Bearer <PAT>`，PAT 从 `git credential fill` 取），否则中途 GitHub API 403 限流。403 时退避 2/5/8 秒重试。
- 下载脚本路径一律写绝对路径（`D:/apt/英语单词/...`），否则从 `.tmp` 运行时图会落到 `.tmp/mobile/img/atlas`。
- 索引 7298 词 ≠ 有图数，实测约 83% 真有图。网络挂时用离线差集：`mobile/img/atlas/*.webp` 与 `cards/_gen/words/*.json`。
- 只做四级考纲词；非四级旧卡（手绘 SVG 那批）不管。

## 发音与音频（2026-12-07 补）
- `card-base.js` 早已实现**真人音频优先 + TTS 回落**：先请求 `mobile/audio/<word小写>.mp3`，404 或播放失败才走 `speechSynthesis`（en-US / rate .85），并置 `speechMiss` 下次直接 TTS。**卡片零改动即生效**——1176 张卡全引同一个 card-base.js，丢文件进目录即可，以后 build 的新卡自动继承。
- **发音已全自动，不用额外一步**：`build.js` 收尾会自动调 `cards/_gen/audio.js`，只给本次 build 的词补 mp3（已有则跳过）。断网/超时 45s 上限后放弃、不阻塞 build。手动全库补：`node cards/_gen/audio.js`（1170 词约 3s，全是本地 stat 跳过）。源 `raw.githubusercontent.com/designfuchen/word-atlas/main/public/atlas/audio/us/<w>.mp3`，raw 直连**不需要 token**；只写 `mobile/audio/`，不碰卡片。
- 现用**美音**（ElevenLabs Sarah），与 TTS 的 en-US 一致。全库 1560 词有真人音（第 16 轮补齐 100/100），约 16 MB，平均 8~10 KB/词。
- **build 自动补音频会大面积失败，属常态**：一批 100 词通常只成功 20 来个、失败七八十个（raw 连续请求后限流）。把失败的词按 **24 个一组**再喂 `node cards/_gen/audio.js <w...>`，每组 1~2 个失败，再补最后一小组即可；不要指望 build 一次补完。
- **15 个词 atlas 未收录**（anticipate/correlate/dilemma/emphasize/ephemeral/gregarious/judicious/kinetic/lucid/persist/reflect/suspend/sustain/ubiquitous/xenophobia），请求 404 自动回落 TTS，属正常行为，别去"修"。
- `mobile/sw.js` 的 `cacheFirst` 只缓存 `ok`/`opaque` 响应，404 不进缓存，补音频后不用升 CACHE 版本号。
- **atlas 的例句朗读 `audio/ex`、`ex2` 对本项目无用**：读的是 atlas 自己的例句，不是卡上自写的例句，用户已明确「例句不用管」。
- atlas 公开数据里**没有 `scene`**（画面描述），编译时被剔除，只留作者本地 `.local/forge/`；且其文档自述例句/插画"没有逐条人工审校"。所以看图写文案这步永远省不掉。
- atlas 还有没用的资源：`thumb/`（256px，10KB，列表页可省一半）、`public/sfx/`（correct/wrong/flip/tap/complete/streak + 7 环境音）、`senses`（1~3 义项）、`note`（拼写/俚语警告，1.3% 有）、`topic`（19 话题）。

## 移动端性能
- 瓶颈是往返延迟（GitHub Pages TLS 0.9s / TTFB 2.2s），只认减少往返次数，压字节收益极小。
- `mobile/sw.js` 必须保留；写缓存要挂 dispatch 同步阶段的 `event.waitUntil`；导航请求用 `c.put(req.url, res)`。
- `ART_IMG` / 音频清单只能来自 `WORDS_INDEX.img/audio`，不要手写白名单。
- favicon 用内联 SVG data URI。

## 常用操作
- 刷新索引（不推送）：`& "D:\apt\英语单词\更新单词数据.ps1" -NoSync`。
- 截图自检：`python -m http.server 8765 --bind 127.0.0.1` + playwright-cli（file:// 被拦），每页单独 open 等 ≥2s；必须 `browser().newContext()` 否则吃到旧 SW 缓存。整页截图用 `run-code` + `page.screenshot({fullPage:true})`，并先给 `.reveal*` 加 `.visible`。**视口必须 `page.setViewportSize({width:430,height:932})`**——`page.context().newPage()` 默认是 1200px 桌面宽，量出来的行数/间距全废。
- `playwright-cli run-code --filename=...` 只回显代码、**不打印 `console.log`**；要把测量值读出来就 `throw new Error('TAG::'+rows.join('|'))`，借错误信息回显。眉头/入场动画类截图要等 ≥2600ms，否则最后几个字母还在淡入，会被误判成"糊成一团"。
- 临时文件放项目 `.tmp/`（`/tmp` 两次调用不持久）。
- push 401 时用内联 URL：`git push "https://<PAT>@github.com/fanqin314/<repo>.git" main`。
