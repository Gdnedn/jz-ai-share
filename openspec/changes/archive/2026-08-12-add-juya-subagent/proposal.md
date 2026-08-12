## Why

当前站点只收录模型对比、数据网站、桌面工具和 Skills，缺少值得持续关注的实践文章与 AI 内容创作者。新增内容推荐可以补全从“工具是什么”到“如何实践、去哪里持续获取资讯”的使用链路；同时将分散在 `share-list.md` 的清单整合进 `README.md`，避免项目说明与内容文档长期分离。

## What Changes

- 新增独立的“内容推荐”区块，并加入页面导航。
- 收录 MotorwaySouth 的《开箱即用、快速高效、减少上下文腐烂的 Codex 子代理实践》，展示用户提供的文章封面、作者、摘要及原文链接。
- 收录 B 站账号“橘鸦Juya”，展示用户提供的主页封面、平台、定位“持续日更分享 AI 资讯博主”及主页链接。
- 将两张用户提供的截图处理为本地 WebP 资源，避免依赖外部图片热链。
- 将页面精选数量从硬编码改为依据各内容集合自动计算，并使新增两项计入总数。
- 将 `share-list.md` 的完整推荐清单合并到 `README.md`，保留现有项目介绍、开发与发布说明，并补充本次新增的文章和资讯博主。
- 删除完成合并后的 `share-list.md`，使 `README.md` 成为项目说明与推荐清单的单一文档来源。

## Capabilities

### New Capabilities

- `content-recommendations`: 展示实践文章与 AI 资讯博主的图文推荐卡片，并将推荐项纳入页面导航和精选总数。

### Modified Capabilities

无。

## Impact

- 影响 `src/data/shareData.js` 的展示数据结构与导出。
- 影响 `src/App.vue` 的导航、精选数量计算和页面区块。
- 影响 `src/styles.css` 的内容推荐卡片及响应式样式。
- 在 `src/assets/share-list/` 新增两张经过压缩的 WebP 图片。
- 更新 `README.md` 的内容结构与推荐清单，并删除 `share-list.md`。
- 不新增运行时依赖，不改变外部 API 或发布流程。
