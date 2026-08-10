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

- 页面内容整理自 [`share-list.md`](./share-list.md)。
- 图片位于 [`src/assets/share-list`](./src/assets/share-list)，由 Vite 处理并写入构建产物。
- 网站数据集中维护在 [`src/data/shareData.js`](./src/data/shareData.js)。

## 发布到 GitHub Pages

仓库内已包含 `.github/workflows/deploy-pages.yml`。推送到 `main` 分支后，工作流会自动构建并发布 `dist`。

首次发布前，在 GitHub 仓库中打开 **Settings → Pages**，将 **Source** 设置为 **GitHub Actions**。

`vite.config.js` 使用相对资源路径，因此不依赖仓库名称，也兼容自定义域名。
