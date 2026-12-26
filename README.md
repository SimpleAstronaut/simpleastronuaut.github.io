# Mengchen Liu — Personal Academic & Engineering Website

Personal resume, academic portfolio, printable ATS-ready CV, and Markdown technical blog built with [Astro](https://astro.build/) and deployed automatically via GitHub Actions to GitHub Pages.

Designed for **international tech recruiting (外企求职)** and **Hong Kong / Macau / overseas postgraduate applications (港澳及海外高校申请)**.

---

## Quick Start / 本地运行

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser to preview locally.

---

## 1. Edit Your Resume & CV / 修改个人简历内容

All profile information on both the **Homepage (`/`)** and the **Printable CV (`/cv`)** is managed in a single file:

- `src/data/profile.ts`

Optional static assets in `public/`:
- **Profile Photo**: place your headshot at `public/avatar.jpg`, then set `avatar: '/avatar.jpg'` in `src/data/profile.ts`.
- **PDF Resume**: place your compiled resume at `public/cv.pdf`, then set `cvPdf: '/cv.pdf'` in `src/data/profile.ts`. (You can also open `/cv/` and click **Print / Save as PDF** directly.)

---

## 2. Publish a Markdown Blog Post / 通过 Markdown 发布博客

All blog posts live in `src/content/blog/` as standard `.md` files.

### Option A: Create via command (recommended)

```bash
npm run new-post "My New Post Title"
```

### Option B: Create a `.md` file manually in `src/content/blog/`

```markdown
---
title: "Understanding Transformer Attention Complexity"
description: "A concise breakdown of standard vs. linear attention mechanisms."
pubDate: 2026-12-26
tags: ["AI", "Research", "Notes"]
lang: "EN"        # "EN", "ZH", or "EN/ZH"
draft: false      # Set true to hide from production builds
pinned: false     # Optional: pin post to top of blog list
---

Your Markdown content here. Supports:
- GitHub Flavored Markdown (tables, task lists, blockquotes)
- Dual-theme syntax highlighting (Shiki) with 1-click Copy button
- LaTeX math via KaTeX: inline `$E = mc^2$` and block `$$...$$`
- Automatic Table of Contents (H2 / H3 headings) and RSS feed (`/rss.xml`)
```

Push to `main` and GitHub Actions will build and publish your new post automatically:

```bash
git add .
git commit -m "post: add new article"
git push
```

---

## 3. GitHub Pages Setup / 开启 GitHub Pages 部署

1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Wait 1–2 minutes for the **Deploy to GitHub Pages** workflow under the **Actions** tab to turn green.

> **Important Note on Repository Name (关于仓库拼写提示):**
> Your GitHub username is `SimpleAstronaut`, while the current repository is named `simpleastronuaut.github.io` (with an extra `u`).
> - As-is, GitHub Pages serves this site at `https://simpleastronaut.github.io/simpleastronuaut.github.io/`.
> - If you rename the repository in **Settings → General** to `simpleastronaut.github.io`, GitHub Pages will serve it cleanly at the root domain `https://simpleastronaut.github.io/`.
> - The deployment workflow automatically adapts `BASE_PATH` in both cases — no code changes are required!
