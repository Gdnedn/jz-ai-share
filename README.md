# AI Share

一个基于 Vite、Vue 3 与 JavaScript 的纯前端静态网站，用简洁说明和真实截图分享实用的 AI 网站、工具与 Skills。

## 本地开发

建议使用 Node.js 22 或更高版本。

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
npm run preview
```

## 内容与图片

- 完整推荐清单与项目说明统一维护在本 README 中。
- 图片位于 [`src/assets/share-list`](./src/assets/share-list)，由 Vite 处理并写入构建产物。
- 网站数据集中维护在 [`src/data/shareData.js`](./src/data/shareData.js)。

## 发布到 GitHub Pages

仓库内已包含 `.github/workflows/deploy-pages.yml`。推送到 `main` 分支后，工作流会自动构建并发布 `dist`。

首次发布前，在 GitHub 仓库中打开 **Settings → Pages**，将 **Source** 设置为 **GitHub Actions**。

`vite.config.js` 使用相对资源路径，因此不依赖仓库名称，也兼容自定义域名。

## AI 使用好物分享清单

这里收录我在使用 AI 过程中发现的实用网站、工具与 Skills。每个条目先说明它能解决什么问题；网站和工具配有代表性图片，Skills 则用易读的文字讲清作用与适用场景。

> 说明：简介均依据条目所列源网址整理；网页截图采集于 2026 年 8 月 10 日至 12 日。排行榜、价格与评测结果会持续变化，请以源网站的实时信息为准。

### 网站与数据

#### Artificial Analysis

**一句话介绍：** 面向模型选型的独立数据分析平台，用统一指标比较 AI 模型与服务商的能力、速度、价格和任务成本。

**它的特点：** 不只回答“哪个模型更强”，还把质量、推理速度、上下文、API 价格和单次任务成本放在一起比较。图表可以帮助你寻找性能与成本的平衡点，适合做相对理性的模型或 API 供应商选型。

**适合：** 选模型、选 API 服务商、估算调用成本，或比较不同模型在标准化评测中的效率。

**源网址：** [artificialanalysis.ai](https://artificialanalysis.ai/)

![Artificial Analysis 首页与模型指标卡片](./src/assets/share-list/artificial-analysis.webp)

_截图来源：Artificial Analysis 官网。_

![Artificial Analysis 模型智能指数与单任务成本对比](./src/assets/share-list/artificial-analysis-intelligence-cost.webp)

_补充截图：智能指数与单任务成本的关系；越靠近左上方，通常代表效果更强、单任务成本更低。_

#### Arena · Text Arena Coding

**一句话介绍：** 面向真实使用偏好的社区投票排行榜，通过模型回答之间的对比投票，观察用户更喜欢哪些编程模型。

**它的特点：** 排名来自大量用户对模型回答的实际选择，更接近“哪一个回答更好用、更符合人的偏好”。Coding 分类聚焦编程对话，同时展示排名、分数、票数、价格和上下文窗口。

**适合：** 查看用户实际偏好、发现新模型，或横向比较不同模型在编程问答中的综合体验。

**源网址：** [arena.ai/leaderboard/text/coding](https://arena.ai/leaderboard/text/coding)

![Arena 编程类文本模型排行榜](./src/assets/share-list/arena-coding.webp)

_截图来源：Arena 官网；排名与票数会实时变化。_

##### Artificial Analysis 与 Arena 怎么选？

| 对比维度 | Artificial Analysis | Arena · Text Arena Coding |
| --- | --- | --- |
| 核心问题 | 模型的能力、速度和成本是否适合我的任务？ | 实际用户更喜欢哪个模型给出的编程回答？ |
| 主要依据 | 独立评测、性能指标、价格与任务成本 | 社区对模型回答的对比投票 |
| 最大特点 | 指标完整，适合做性能与成本之间的量化权衡 | 贴近人的主观体验，能反映真实回答偏好 |
| 更适合 | 模型选型、预算估算、API 服务商比较 | 观察口碑、比较编程对话体验、发现热门模型 |

简单来说：**Artificial Analysis 更像模型选型的数据仪表盘，Arena 更像由真实用户投票形成的体验排行榜。** 两者搭配使用，可以先用 Arena 找到回答体验较好的候选模型，再用 Artificial Analysis 判断它的速度和成本是否适合长期使用。

#### App Store Price · ChatGPT 全球价格对比

**一句话介绍：** 按国家或地区对比 ChatGPT 在 iOS App Store 的订阅价格，并换算成指定货币寻找低价区。

**适合：** 了解 ChatGPT 各档订阅在不同 App Store 地区的价格差异。

**源网址：** [appstoreprice.org/zh/apps/6448311069](https://appstoreprice.org/zh/apps/6448311069)

![ChatGPT App Store 全球订阅价格对比](./src/assets/share-list/app-store-price-chatgpt.webp)

_截图来源：App Store Price；页面并非 Apple 或 OpenAI 官方，价格仅供参考，实际价格以 App Store 为准。_

#### 分布式雷达 Codex 站

**一句话介绍：** 通过分布式众测，实时汇总不同模型在 DeepSWE 编程和壁画视觉推理任务上的表现、耗时与成本。

**适合：** 观察模型在真实开源仓库任务中的能力，并比较不同推理档位的效果和花费。

**源网址：** [deng.codexradar.com](https://deng.codexradar.com/)

![分布式雷达 Codex 站实时评测看板](./src/assets/share-list/codex-radar.webp)

_截图来源：分布式雷达 Codex 站；榜单数据会持续更新。_

### 工具

#### CodexBar

**一句话介绍：** 一款 macOS 菜单栏应用，集中显示多种 AI 编程服务的额度、重置倒计时与使用花费。

**适合：** 同时使用 Codex、Claude、Cursor、Gemini、Copilot 等服务，并希望随时掌握剩余额度的人。

**平台：** 菜单栏应用需要 macOS 14 或更高版本；CLI 另有 macOS 与 Linux 版本。

**源网址：** [github.com/steipete/CodexBar](https://github.com/steipete/CodexBar)

![CodexBar 菜单栏额度与花费面板](./src/assets/share-list/codexbar.webp)

_图片来源：CodexBar 官方仓库。_

![CodexBar 实际使用中的额度、费用与 Token 用量面板](./src/assets/share-list/codexbar-real-usage.webp)

_补充截图：实际使用中的 CodexBar，可直接查看周额度、近期费用、Token 用量和重置时间。_

### AI Skills

#### grill-me

**一句话介绍：** 对计划或设计持续追问，直到关键分支都被考虑清楚，帮助你在动手前暴露盲点。

它会扮演一个不轻易放过模糊回答的访谈者，围绕目标、用户、边界条件、失败场景和取舍不断追问。它不是替你直接生成方案，而是逼着你把隐含假设说出来，把“感觉差不多”的想法整理成更完整、可执行的设计。

**适合：** 需求澄清、技术方案评审、产品设计、项目计划，以及任何需要先把思路问透再开始执行的任务。尤其适合你已经有初步方案，却担心遗漏重要问题的时候。

**源网址：** [github.com/mattpocock/skills](https://github.com/mattpocock/skills)

#### Ponytail

**一句话介绍：** 让编码代理像一位克制的资深开发者，只写完成当前任务所需的最少且安全的代码。

Ponytail 用一套明确的优先顺序约束编码代理：先确认功能是否真的需要，再考虑复用现有代码、标准库、平台原生能力和已有依赖，最后才写新的实现。它重点抑制 AI 常见的过度设计，例如为了一个小需求创建新抽象、引入新依赖或顺手重构无关代码；但不会以“少写代码”为理由牺牲安全、验证和可访问性。

**适合：** 修复小问题、增加局部功能、维护成熟项目，或任何希望 AI 严格控制改动范围的编码任务。它能让代码审查更轻松，也能降低一次小改动意外扩散成大重构的概率。

**源网址：** [github.com/DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)

#### Caveman

**一句话介绍：** 让编码代理用极简的“穴居人”风格回答，在保留代码、命令和错误信息准确性的同时压缩输出令牌。

Caveman 会删掉寒暄、重复总结和不必要的连接句，把回答压缩成短句、关键词和直接可执行的内容。它改变的是表达方式，不是技术要求：代码、命令、文件路径和错误信息仍需保持准确，因此特别适合已经熟悉开发流程、只想快速获取结论的人。它还提供不同强度的压缩风格，可以在可读性和令牌节省之间选择。

**适合：** 减少冗长解释、节省输出令牌、快速扫读代码建议，或让持续时间较长的编码会话保持紧凑。对于需要教学式解释、背景知识或细腻沟通的场景，则不一定合适。

**提醒：** 它只压缩输出，不减少输入或推理开销；对于本来就很短的任务，未必能节省总令牌。

**源网址：** [github.com/JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)

### 内容推荐

#### 开箱即用、快速高效、减少上下文腐烂的 Codex 子代理实践

**一句话介绍：** MotorwaySouth 撰写的 Codex 子代理实践指南，讲解 MultiAgent V2 的子代理配置、并发与等待策略，以及如何减少主代理上下文腐烂。

**适合：** 希望快速配置 Codex 子代理、提高并行协作效率，并控制长任务上下文质量的开发者。

**作者：** MotorwaySouth

**源网址：** [linux.do/t/topic/2578075](https://linux.do/t/topic/2578075)

![MotorwaySouth 发布的减少上下文腐烂的 Codex 子代理实践文章页面](./src/assets/share-list/codex-subagent-practice.webp)

_截图来源：Linux.do 文章页面。_

#### 橘鸦Juya

**一句话介绍：** 持续日更分享 AI 资讯博主。

**适合：** 希望通过短视频持续了解 AI 产品、模型与行业动态的人。

**平台：** 哔哩哔哩

**源网址：** [space.bilibili.com/285286947](https://space.bilibili.com/285286947)

![橘鸦Juya 的哔哩哔哩个人主页与 AI 资讯视频列表](./src/assets/share-list/juya-ai-news.webp)

_截图来源：橘鸦Juya 的哔哩哔哩主页。_

### 素材使用说明

以上图片仅用于介绍对应项目，版权与商标归各自权利人所有。正式发布网站前，应保留来源链接，并再次检查各项目的品牌规范、许可证与截图使用要求。
