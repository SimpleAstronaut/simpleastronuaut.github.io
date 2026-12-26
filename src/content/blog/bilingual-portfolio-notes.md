---
title: "Building a Bilingual Technical Portfolio for Global Roles & Graduate Applications"
description: "关于面向外企求职与港澳/海外高校申请的个人主页设计原则与 Markdown 写作实践。"
pubDate: 2026-12-25
tags: ["Career", "Graduate School", "Notes"]
lang: "EN/ZH"
draft: false
---

Whether a reader is a software engineering hiring manager at a multinational company or a professor reviewing M.Sc. / M.Phil. applications in Hong Kong, Macau, or overseas, they usually spend **30 to 90 seconds** on a first scan of a personal website.

## Core Principles / 核心原则

1. **Clarity over decoration (清晰大于花哨)**: Keep education, research interests, internships, and code links immediately scannable above the fold.
2. **Evidence-backed engineering (用证据说话)**: Link directly to GitHub repositories, reproducible benchmarks, or technical write-ups rather than listing buzzwords.
3. **Single source of truth for CV (简历数据单一来源)**: Updating `src/data/profile.ts` updates both the homepage and the ATS-friendly printable `/cv` page simultaneously.

## Example: Writing Mixed Chinese & English Notes

你可以直接用中文撰写课程笔记、论文精读或项目复盘。例如记录某个优化目标函数：

$$
\min_{w} \; \frac{1}{n} \sum_{i=1}^{n} \ell(w^\top x_i, y_i) + \frac{\lambda}{2} \|w\|_2^2
$$

也可以随时插入代码片段与命令行记录：

```bash
# 本地实时预览
npm run dev

# 新建一篇 Markdown 博客
npm run new-post "Paper Reading Notes"
```

当你完成编辑并推送到 GitHub `main` 分支后，网站会自动重新构建并上线。
