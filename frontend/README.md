# 维护文章

在 `public/posts/<分类>/<文章目录>/index.md` 写 Markdown。图片和文章放在同一个目录，用相对路径引用。分类取自目录名，可以在 [构建脚本](scripts/build-posts-manifest.mjs) 的 `categoryNames` 中补充中文名称。

```markdown
---
title: 在 Windows 上运行 Bash 脚本
slug: bash-on-windows
date: 2026-01-01
status: published
tags:
  - Bash
  - Windows
---

正文

![运行结果](./example.png)
```

- 示例文章的地址是 `/blog/bash-on-windows`。建议指定唯一且稳定的 `slug`。已有文章未指定时，脚本会从目录推导地址。
- 可选的 `summary` 会参与搜索。省略时从正文提取摘要。
- `npm run dev` 和 `npm run build` 会自动生成 `public/posts/posts-manifest.json`。开发期间改动标题、日期、标签或新增文章后，运行 `npm run posts:manifest` 并刷新页面。
- 默认发布文章。使用 `status: draft` 会从索引和生产构建中排除整篇文章及同目录配图。开发服务器仍可直接访问这些文件，提交到公开仓库的源文件也可见。私人笔记请保存在仓库外。

[返回项目说明](../README.md)
