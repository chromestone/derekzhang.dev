# TODO

Content and polish still to do. Search the code for `TODO` to find the inline placeholders.

## Content (Derek)

- [ ] **Bio** (`src/content/bio.md`): rewrite in your own voice. Add your role/team at JHU APL.
      DETR/FIRE is intentionally mentioned only in passing. Also decide first vs. third person (the draft uses first).
- [ ] **Hero tagline**: the eyebrow above your name says "Software developer" (`src/pages/index.astro`).
- [ ] **Closed Loop Control for Additive Manufacturing** (`src/content/projects/closed-loop-am.md`):
      write what's cleared for public release, confirm the year, and link the patent application when published.
- [ ] **InstructAR**: expand the write-up, add screenshots or a video, confirm the year.
      Is `instructar.org` still live, and should it be https?
- [ ] Confirm years marked `# TODO(derek)` in frontmatter (FIRE, CMSC320).
- [ ] Decide whether to keep CMSC320 and the 2015 webcam robot.
- [ ] Add 3D printing projects. The section currently shows only the closed-loop work.
- [ ] Contact: add email or LinkedIn to `site.links` in `src/data/site.ts` if wanted.

## Site

- [ ] Social preview image (`og:image`) and a nicer favicon.
- [ ] Sitemap (`@astrojs/sitemap`) and `robots.txt` once the domain is live.
- [ ] 3D model viewer for printing projects (e.g. `<model-viewer>` with GLB files) via MDX.
- [ ] After launch, replace `index.html` in the `chromestone.github.io` repo with a link to derekzhang.dev
      (leave `/OriginalBirds/` and `/CMSC320/` in place).
