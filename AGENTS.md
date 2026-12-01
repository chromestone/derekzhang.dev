# AGENTS.md

Guidance for AI coding agents (and humans) working on this repo.

## What this is

Derek Zhang's personal site, **derekzhang.dev**. It's a static [Astro](https://docs.astro.build) site
hosted on Cloudflare Pages. It has a bio, featured projects, and project sections
(Software, 3D Printing, …), each linking to a page per project.

The design is a **document/ebook layout**: a sticky table-of-contents sidebar on the left (like a
PDF outline) and a single serif reading column. It uses a warm paper palette with one clay accent
and follows the OS light/dark setting.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node version in `.node-version`) |
| `npm run dev` | Dev server at http://localhost:4321. Agents: run it in the background, e.g. `npx astro dev --background`; manage with `astro dev stop/status/logs` |
| `npm run check` | Type-check `.astro`/`.ts` files and validate content against the schema |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Serve `dist/` locally |

**Before every commit, run `npm run check` and `npm run build`, and make sure both pass.**
`astro check` starts the TypeScript language server and needs about 1.5 GB of RAM. On a smaller machine
it gets OOM-killed (exit 137).

## Layout

```
src/
  data/site.ts           Site name, social links, project CATEGORIES, page sizes
  content.config.ts      Zod schema for the projects collection
  content/
    bio.md               Home page bio (Markdown)
    projects/*.md(x)     One file per project; file name = URL slug
  lib/projects.ts        Query helpers: getProjects (no drafts, newest first), featured, inCategory
  lib/toc.ts             TocItem type for the sidebar outline
  layouts/BaseLayout.astro  <head>, fonts, sidebar + main column shell
  components/
    Sidebar.astro        Outline nav; scroll-spy; collapses to a top bar at <= 900px
    FeaturedCard.astro   Card used in "Featured"
    ProjectList.astro    Project summaries with client-side pagination
  pages/
    index.astro          Home: About → Featured → one section per category
    projects/[id].astro  Project detail page
    404.astro
  styles/global.css      Design tokens (CSS custom properties) and base typography
public/                  Copied verbatim: favicon, files/ (PDFs etc.)
```

## Common tasks

### Add a project

Create `src/content/projects/<slug>.md`:

```yaml
---
title: My Project
summary: One or two sentences, shown in lists and cards.
categories: [software]        # one or more ids from src/data/site.ts
year: 2026
featured: 1                   # optional; lower shows first; at most MAX_FEATURED are shown
tags: [Tag A, Tag B]          # optional; first three appear in lists
links:                        # optional; shown on the project page
  - label: Source
    href: https://github.com/chromestone/...
cover: ./images/my-project.jpg  # optional; path relative to this file; optimized by astro:assets
coverAlt: Describe the image
draft: false                  # true hides it from the build
---

Markdown write-up. `##`/`###` headings show up in the sidebar outline.
```

Images belong next to the content (e.g. `src/content/projects/images/`) so Astro can optimize them.
Large downloadable files (PDFs) go in `public/files/`.
Use `.mdx` (after adding `@astrojs/mdx`) only if a page needs components, such as a 3D model viewer.

### Add a project category

Add an entry to `categories` in `src/data/site.ts` and nothing else. The schema enum, home page
section, and sidebar entry all come from that list. Then tag projects with the new id.

### Change the look

Use the tokens in `:root` in `src/styles/global.css` (colors, fonts, `--measure`, `--sidebar-w`).
Every color has a dark-mode counterpart in the `prefers-color-scheme: dark` block, so update both.
Keep text/background pairs at WCAG AA contrast (≥ 4.5:1).

## Conventions

- **Static only.** No SSR adapter and no server code. Output must stay plain files that Cloudflare Pages can serve.
- **Little JavaScript.** Pages must work with JS disabled. Scripts only enhance (scroll-spy,
  pagination). Add a UI framework only for a specific interactive island.
- **Self-host assets.** Fonts come from `@fontsource-variable/*`. Add no third-party CDNs, trackers, or analytics
  without asking. YouTube embeds use `youtube-nocookie.com`.
- **Content is Derek's voice.** Don't invent facts about Derek or his work (dates, roles, results).
  If something is unknown, write a visible placeholder (`<span class="todo">TODO</span>` in Markdown, or a
  `# TODO(derek): …` YAML comment in frontmatter) and add it to `TODO.md`.
- **Patent-pending work.** Say nothing about the Closed Loop Control for Additive Manufacturing project beyond what
  Derek has approved for public release.
- Formatting: 2-space indent, single quotes in TS. Keep components small and add a short header comment
  saying what each one is for.

## Git

- Commits are local. Derek reviews them and pushes to GitHub himself. **Don't add remotes or push.**
- Author: `Derek Zhang <chromestone@users.noreply.github.com>`, set in the repo's local git config.
- Make small, focused commits with an imperative subject line and a body explaining *why* when it's not obvious.
  Run `npm run check && npm run build` before each commit.
- Never commit `dist/`, `.astro/`, `node_modules/`, or secrets.

## Deployment (Cloudflare Pages; Derek handles it)

- Framework preset: Astro. Build command `npm run build`, output directory `dist`.
- Node version comes from `.node-version`.
- `site` in `astro.config.mjs` is `https://derekzhang.dev` and is used for canonical URLs.
- The old site at `chromestone.github.io` stays up because `/OriginalBirds/` and `/CMSC320/` are served from it.
  Don't attach a custom domain to that GitHub Pages repo.
