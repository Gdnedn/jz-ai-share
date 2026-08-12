# Repository Guidelines

## 项目结构与模块组织

本仓库是 Vue 3 + Vite 的纯前端静态站点。`src/main.js` 负责挂载应用，`src/App.vue` 包含主要页面结构与交互，`src/styles.css` 维护全局样式。展示内容集中在 `src/data/shareData.js`，配套 WebP 图片放在 `src/assets/share-list/`；无需经 Vite 处理的文件放在 `public/`。根目录的 `index.html` 和 `vite.config.js` 分别定义页面入口与构建配置，GitHub Pages 发布流程位于 `.github/workflows/deploy-pages.yml`。`dist/` 和 `node_modules/` 均为生成内容，不要提交。

## 构建、测试与开发命令

使用 Node.js 22 或更高版本。首次开发运行 `npm install`，CI 或锁文件已存在时使用 `npm ci`。

- `npm run dev`：启动 Vite 本地开发服务器。
- `npm run build`：生成生产构建到 `dist/`，提交前必须通过。
- `npm run preview`：本地预览生产构建，检查资源路径和页面行为。

仓库暂未配置自动化测试、lint 或 format 命令；不要在文档或 PR 中声称这些检查已运行。

## 编码风格与命名约定

沿用现有 JavaScript ES Modules 与 Vue `<script setup>` 风格：两空格缩进、单引号、不写分号、对象和多行列表保留尾逗号。变量与函数使用 `camelCase`，组件文件使用 `PascalCase`，CSS 类使用 `kebab-case`。内容条目应保留稳定、语义明确的 `id`，图片文件名使用小写连字符。中文界面遵循现有排版：正文行高约 `1.7`，字体优先 `"PingFang SC", "Microsoft YaHei"`，避免负字距和固定高度文本容器。交互元素需保留键盘焦点、替代文本及必要的 ARIA 标签。

## 测试与人工验收

当前没有测试框架。修改后至少执行 `npm run build`，再用 `npm run preview` 检查桌面与窄屏布局、导航锚点、弹窗、外链和图片加载。新增测试时建议使用 `*.spec.js`，并同步补充 `package.json` 脚本及本指南。

## 提交与拉取请求

历史提交采用简短中文动作式摘要，例如“压缩站点图片至 50KB 以下”；保持单一主题，说明完成了什么，不强制 Conventional Commits 前缀。拉取请求应包含变更目的、主要实现、人工验证步骤和关联 issue；视觉改动附桌面及移动端截图。若调整内容数据，同时核对来源链接、图片尺寸、替代文本和构建结果。
