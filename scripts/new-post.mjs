import fs from 'node:fs';
import path from 'node:path';

const rawTitle = process.argv.slice(2).join(' ').trim();

if (!rawTitle) {
  console.error('Usage: npm run new-post "Your Post Title"');
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const slug = rawTitle
  .toLowerCase()
  .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
  .replace(/^-+|-+$/g, '') || `post-${today}`;

const targetDir = path.resolve(process.cwd(), 'src/content/blog');
fs.mkdirSync(targetDir, { recursive: true });

const filePath = path.join(targetDir, `${slug}.md`);

if (fs.existsSync(filePath)) {
  console.error(`File already exists: ${filePath}`);
  process.exit(1);
}

const template = `---
title: "${rawTitle.replace(/"/g, '\\"')}"
description: "Write a concise one-sentence summary of this post."
pubDate: ${today}
tags: ["Notes"]
lang: "EN"
draft: false
---

## Overview

Write your Markdown content here. Inline math like $O(n \\log n)$ and display equations work out of the box:

$$
\\mathcal{L}(\\theta) = \\frac{1}{N} \\sum_{i=1}^{N} \\ell(f_\\theta(x_i), y_i)
$$

## Key Takeaways

- Point 1
- Point 2
`;

fs.writeFileSync(filePath, template, 'utf8');
console.log(`Created new blog post: ${filePath}`);
