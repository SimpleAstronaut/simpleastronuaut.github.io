---
title: "Welcome & How I Publish Technical Posts in Markdown"
description: "An overview of this personal site's Markdown publishing workflow, including syntax highlighting, tables, and KaTeX math support."
pubDate: 2026-12-26
tags: ["Meta", "Engineering", "Markdown"]
lang: "EN"
pinned: true
draft: false
---

Welcome to my personal website and technical blog. I built this space as a clean, fast home for my academic background, software engineering portfolio, curriculum vitae, and technical writing.

## Publishing Workflow

Every blog post on this site is a plain `.md` file inside `src/content/blog/`. To publish a new article:

1. Create a new Markdown file manually in `src/content/blog/`, or run:
   ```bash
   npm run new-post "My Technical Deep Dive"
   ```
2. Fill in the YAML frontmatter (`title`, `description`, `pubDate`, `tags`, `lang`).
3. Push to GitHub — GitHub Actions automatically builds and deploys the updated site to GitHub Pages.

## Technical Writing Features

### 1. Syntax-Highlighted Code Blocks

Code blocks support dual light/dark themes and one-click copying:

```python
from dataclasses import dataclass

@dataclass
class BenchmarkResult:
    name: str
    latency_ms: float
    throughput_qps: float

def speedup(baseline: BenchmarkResult, candidate: BenchmarkResult) -> float:
    return baseline.latency_ms / candidate.latency_ms
```

### 2. LaTeX Math Rendering (KaTeX)

Research notes and algorithm derivations support both inline math (e.g., scaled dot-product attention with dimension $d_k$) and block equations:

$$
\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{Q K^\top}{\sqrt{d_k}}\right) V
$$

### 3. Structured Tables

| Feature | Implementation | Benefit |
| :--- | :--- | :--- |
| Authoring | Standard Markdown (`.md`) | Portable, Git-versioned writing |
| Math | `remark-math` + `rehype-katex` | Fast, server-rendered equations |
| Deployment | GitHub Actions → GitHub Pages | Zero manual build steps |

> **Tip:** Set `draft: true` in frontmatter while writing an unfinished article — drafts are excluded from production builds automatically.
