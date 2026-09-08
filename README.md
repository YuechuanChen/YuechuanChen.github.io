# YuechuanChen.github.io

Personal homepage of **Yuechuan Chen** — undergraduate in Microelectronic Engineering @ Sun Yat-sen University. Research interests: LLM, Agents, inference optimization, embedded AI.

## Live site

<https://YuechuanChen.github.io>

## Structure

```
index.html        Single-file site (inline CSS & JS, no build step)
assets/avatar.jpg GitHub avatar
```

## Features

- EN / 中文 language toggle (persisted in `localStorage`)
- Live GitHub stats pulled from the GitHub API (with static fallback)
- Fully responsive, respects `prefers-reduced-motion`
- No frameworks, no build tools — plain HTML/CSS/JS

## Edit

Everything lives in `index.html`:

- `I18N` object — all visible copy in both languages
- `.proj-card` blocks — project cards
- `.tl-item` blocks — timeline entries

## Deploy

Push to the `main` branch of this repo — GitHub Pages serves it automatically at `https://YuechuanChen.github.io`.

```
git init
git add .
git commit -m "Initial personal homepage"
git branch -M main
git remote add origin https://github.com/YuechuanChen/YuechuanChen.github.io.git
git push -u origin main
```

Then in the repo: **Settings → Pages → Source: Deploy from a branch → main / (root)** (user sites usually work automatically once the repo exists).
