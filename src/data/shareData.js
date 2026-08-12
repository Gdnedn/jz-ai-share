import artificialCost from '../assets/share-list/artificial-analysis-intelligence-cost.webp'
import arenaCoding from '../assets/share-list/arena-coding.webp'
import appStorePrice from '../assets/share-list/app-store-price-chatgpt.webp'
import codexRadar from '../assets/share-list/codex-radar.webp'
import codexBarOfficial from '../assets/share-list/codexbar.webp'
import codexBarUsage from '../assets/share-list/codexbar-real-usage.webp'
import codexSubagentPractice from '../assets/share-list/codex-subagent-practice.webp'
import juyaAiNews from '../assets/share-list/juya-ai-news.webp'

export const featuredTools = [
  {
    id: 'artificial-analysis',
    index: '01',
    name: 'Artificial Analysis',
    label: '数据选型',
    url: 'https://artificialanalysis.ai/',
    summary: '对比模型能力、速度、API 价格和单次任务成本。',
    bestFor: '选模型或 API 服务商，估算长期成本',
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
    summary: '根据用户对模型回答的对比投票，形成编程模型排名。',
    bestFor: '看实际回答偏好，比较编程对话体验',
    image: arenaCoding,
    imageAlt: 'Arena 编程类文本模型排行榜',
    imageWidth: 1200,
    imageHeight: 584,
    tone: 'violet',
  },
]

export const dataTools = [
  {
    id: 'app-store-price',
    name: 'App Store Price',
    eyebrow: 'ChatGPT 全球价格对比',
    url: 'https://appstoreprice.org/zh/apps/6448311069',
    summary: '对比 ChatGPT 在不同 App Store 地区的订阅价格，并换算成指定货币。',
    note: '页面并非 Apple 或 OpenAI 官方；价格仅供参考，实际价格以 App Store 为准。',
    image: appStorePrice,
    imageAlt: 'ChatGPT App Store 全球订阅价格对比页面',
    imageWidth: 1200,
    imageHeight: 584,
  },
  {
    id: 'codex-radar',
    name: '分布式雷达 Codex 站',
    eyebrow: '真实任务持续实测',
    url: 'https://deng.codexradar.com/',
    summary: '汇总不同模型在真实编程和视觉推理任务中的表现、耗时与成本。',
    note: '适合观察模型在真实开源仓库任务中的能力；榜单数据会持续更新。',
    image: codexRadar,
    imageAlt: '分布式雷达 Codex 站实时评测看板',
    imageWidth: 1200,
    imageHeight: 548,
  },
]

export const codexBar = {
  name: 'CodexBar',
  url: 'https://github.com/steipete/CodexBar',
  summary: '在 macOS 菜单栏集中查看 AI 编程服务的额度、重置时间和费用。',
  detail: '支持 Codex、Claude、Cursor、Gemini、Copilot 等服务。菜单栏应用需要 macOS 14 或更高版本。',
  officialImage: codexBarOfficial,
  officialAlt: 'CodexBar 官方菜单栏额度与花费面板',
  officialWidth: 716,
  officialHeight: 1418,
  usageImage: codexBarUsage,
  usageAlt: 'CodexBar 实际使用中的周额度、费用和 Token 用量',
  usageWidth: 328,
  usageHeight: 690,
}

export const skills = [
  {
    index: '01',
    name: 'grill-me',
    url: 'https://github.com/mattpocock/skills',
    tagline: '先把问题问透，再开始做。',
    description: '围绕目标、边界、失败场景和取舍持续追问，把模糊想法整理成可执行方案。',
    bestFor: '需求澄清、方案评审、产品设计',
  },
  {
    index: '02',
    name: 'Ponytail',
    url: 'https://github.com/DietrichGebert/ponytail',
    tagline: '让 AI 像克制的资深开发者。',
    description: '要求编码代理优先复用现有代码、标准库和已有依赖，减少过度抽象与无关重构。',
    bestFor: '小型修复、局部功能、成熟项目维护',
  },
  {
    index: '03',
    name: 'Caveman',
    url: 'https://github.com/JuliusBrussee/caveman',
    tagline: '同样的技术内容，更少的废话。',
    description: '删掉寒暄和重复总结，保留代码、命令、路径与错误信息，减少输出令牌。',
    bestFor: '熟悉开发流程、只想快速获取结论的人',
  },
]

export const contentRecommendations = [
  {
    id: "juya-ai-news",
    type: "资讯博主",
    name: "橘鸦Juya",
    meta: "哔哩哔哩",
    summary:
      "持续日更分享 AI 资讯博主，最新模型、codex 重置消息、AI 相关工具和应用。",
    url: "https://space.bilibili.com/285286947",
    linkLabel: "访问主页",
    image: juyaAiNews,
    imageAlt: "橘鸦Juya 的哔哩哔哩个人主页与 AI 资讯视频列表",
    imageWidth: 1600,
    imageHeight: 993,
  },
  {
    id: "codex-subagent-practice",
    type: "实践文章",
    name: "减少上下文腐烂的 Codex 子代理实践",
    meta: "作者 · MotorwaySouth",
    summary:
      "讲解 Codex MultiAgent V2 的子代理配置、并发与等待策略，以及如何减少主代理上下文腐烂。",
    url: "https://linux.do/t/topic/2578075",
    linkLabel: "阅读原文",
    image: codexSubagentPractice,
    imageAlt: "MotorwaySouth 发布的减少上下文腐烂的 Codex 子代理实践文章页面",
    imageWidth: 1448,
    imageHeight: 1394,
  },
];
