# arookieofc

[个人主页](https://arookieofc.site/) · [项目](https://arookieofc.site/projects) · [文章](https://arookieofc.site/blog) · [简历](https://arookieofc.site/resume)

个人站使用 React、TypeScript 和 Vite，在 GitHub Pages 上静态部署。

## 本地开发

使用 Node.js 24 和 npm，在仓库根目录运行以下命令。

```bash
cd frontend
npm ci
npm run dev
```

打开 [localhost:5173](http://localhost:5173)。在 `frontend` 目录下运行 `npm run lint` 和 `npm run build`，再用 `npm run preview` 检查构建结果。

## 维护内容

- 在 [siteContent.ts](frontend/src/siteContent.ts) 维护个人信息、简历和项目列表。带有 `artwork` 的项目会显示在首页。
- 在 [projectCases.ts](frontend/src/projectCases.ts) 维护项目详情和架构图。项目名用于生成详情页地址，修改时请保留旧地址的兼容性。
- 文章、配图和分类放在 [public/posts](frontend/public/posts)。[写作说明](frontend/README.md) 包含文章格式和预览方式。

## 部署

推送到 `main` 或手动触发 [Pages 工作流](.github/workflows/deploy-pages.yml) 后，GitHub Actions 安装依赖、检查代码、构建并部署 `frontend/dist`。自定义域名为 `arookieofc.site`，Vite 的 `base` 为 `/`。工作流复制入口到 `404.html`，供直接访问文章、项目等地址时加载客户端路由。
