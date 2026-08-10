import artificialHome from '../../assets/share-list/artificial-analysis.jpg'
import artificialCost from '../../assets/share-list/artificial-analysis-intelligence-cost.png'
import arenaCoding from '../../assets/share-list/arena-coding.jpg'
import appStorePrice from '../../assets/share-list/app-store-price-chatgpt.jpg'
import codexRadar from '../../assets/share-list/codex-radar.jpg'
import codexBarOfficial from '../../assets/share-list/codexbar.png'
import codexBarUsage from '../../assets/share-list/codexbar-real-usage.png'

export const featuredTools = [
  {
    id: 'artificial-analysis',
    index: '01',
    name: 'Artificial Analysis',
    label: '数据选型',
    url: 'https://artificialanalysis.ai/',
    summary: '面向模型选型的独立数据分析平台，用统一指标比较模型与服务商的能力、速度、价格和任务成本。',
    detail:
      '它不只回答“哪个模型更强”，还把质量、推理速度、上下文、API 价格和单次任务成本放在一起，帮助你寻找性能与预算的平衡点。',
    bestFor: '模型选型、预算估算、API 服务商比较',
    image: artificialCost,
    imageAlt: 'Artificial Analysis 智能指数与单任务成本散点图',
    imageWidth: 1179,
    imageHeight: 674,
    tone: 'lime',
  },
  {
    id: 'arena',
    index: '02',
    name: 'Arena · Text Arena Coding',
    label: '用户偏好',
    url: 'https://arena.ai/leaderboard/text/coding',
    summary: '面向真实使用偏好的社区投票排行榜，通过回答之间的对比投票，观察用户更喜欢哪些编程模型。',
    detail:
      'Coding 分类聚焦编程对话，排名更接近“哪个回答更好用、更符合人的偏好”，并同步展示分数、票数、价格和上下文窗口。',
    bestFor: '观察口碑、比较编程体验、发现热门模型',
    image: arenaCoding,
    imageAlt: 'Arena 编程类文本模型排行榜',
    imageWidth: 1920,
    imageHeight: 934,
    tone: 'violet',
  },
]

export const dataTools = [
  {
    id: 'app-store-price',
    name: 'App Store Price',
    eyebrow: 'ChatGPT 全球价格对比',
    url: 'https://appstoreprice.org/zh/apps/6448311069',
    summary:
      '按国家或地区对比 ChatGPT 在 iOS App Store 的订阅价格，并换算成指定货币寻找低价区。',
    note: '页面并非 Apple 或 OpenAI 官方；价格仅供参考，实际价格以 App Store 为准。',
    image: appStorePrice,
    imageAlt: 'ChatGPT App Store 全球订阅价格对比页面',
    imageWidth: 1920,
    imageHeight: 934,
  },
  {
    id: 'codex-radar',
    name: '分布式雷达 Codex 站',
    eyebrow: '真实任务持续实测',
    url: 'https://deng.codexradar.com/',
    summary:
      '通过分布式众测，实时汇总不同模型在 DeepSWE 编程和壁画视觉推理任务上的表现、耗时与成本。',
    note: '适合观察模型在真实开源仓库任务中的能力；榜单数据会持续更新。',
    image: codexRadar,
    imageAlt: '分布式雷达 Codex 站实时评测看板',
    imageWidth: 1905,
    imageHeight: 871,
  },
]

export const codexBar = {
  name: 'CodexBar',
  url: 'https://github.com/steipete/CodexBar',
  summary: '一款 macOS 菜单栏应用，集中显示多种 AI 编程服务的额度、重置倒计时与使用花费。',
  detail:
    '如果你同时使用 Codex、Claude、Cursor、Gemini 或 Copilot，它能把分散的用量信息放进一个随时可见的入口。菜单栏应用需要 macOS 14 或更高版本，CLI 另有 macOS 与 Linux 版本。',
  officialImage: codexBarOfficial,
  officialAlt: 'CodexBar 官方菜单栏额度与花费面板',
  officialWidth: 716,
  officialHeight: 1418,
  usageImage: codexBarUsage,
  usageAlt: 'CodexBar 实际使用中的周额度、费用和 Token 用量',
  usageWidth: 328,
  usageHeight: 689,
}

export const skills = [
  {
    index: '01',
    name: 'grill-me',
    url: 'https://github.com/mattpocock/skills',
    tagline: '先把问题问透，再开始做。',
    description:
      '它会扮演一个不轻易放过模糊回答的访谈者，围绕目标、用户、边界条件、失败场景和取舍不断追问。它不替你仓促生成方案，而是把隐含假设转化成完整、可执行的设计。',
    bestFor: '需求澄清、方案评审、产品设计，以及已经有初步想法却担心遗漏重要问题的时刻。',
  },
  {
    index: '02',
    name: 'Ponytail',
    url: 'https://github.com/DietrichGebert/ponytail',
    tagline: '让 AI 像克制的资深开发者。',
    description:
      '它要求编码代理先判断功能是否真的需要，再依次考虑复用现有代码、标准库、平台能力和已有依赖，最后才写新实现。目标是抑制过度设计，同时保留安全、验证和可访问性。',
    bestFor: '小型修复、局部功能和成熟项目维护，让代码审查更轻，也避免小改动扩散成大重构。',
  },
  {
    index: '03',
    name: 'Caveman',
    url: 'https://github.com/JuliusBrussee/caveman',
    tagline: '同样的技术内容，更少的废话。',
    description:
      '它删掉寒暄、重复总结和不必要的连接句，把回答压缩成短句与直接可执行的内容，同时保持代码、命令、路径和错误信息准确。不同强度可在可读性与令牌节省之间取舍。',
    bestFor: '熟悉开发流程、想快速扫读结论的人；需要教学式解释或细腻沟通时则不一定合适。',
  },
]

export const visualReference = artificialHome
