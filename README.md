# derekzhang.dev

Source for Derek Zhang's personal site: bio, featured work, and project write-ups
(software, 3D printing, and more). It's built with [Astro](https://astro.build) as a static site
and hosted on Cloudflare Pages.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # types + content schema
npm run build    # -> dist/
```

To add a project, add a Markdown file to `src/content/projects/`. See [AGENTS.md](AGENTS.md)
for the frontmatter fields, how to add a category, and the project conventions.
Open content items are tracked in [TODO.md](TODO.md).
