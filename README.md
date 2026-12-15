# supernova70.github.io

My personal site — practical guides, security writeups, blog posts, and projects. Built with [VitePress](https://vitepress.dev).

## Run locally

```sh
npm install
npm run dev      # http://localhost:5173
```

## Add or edit content

All content lives in `docs/` as plain markdown:

- Writeups → `docs/writeups/`
- Guides → `docs/guides/`
- Blog → `docs/blog/`
- Projects → `docs/projects/`

**To add a page:** create a dated `.md` file in the right folder. Section listings
and sidebars are generated from frontmatter. Dates are used for sorting and RSS,
but aren't displayed on the site.
Set `draft: true` or `listing: false` when a page should not appear in listings.

Reusable starting points live outside the published docs tree:

- Guide → `templates/guide.md`
- Lab writeup → `templates/lab.md`

**Labs** live under `docs/writeups/`. Use filenames like `htb-<slug>.md`. Tags:
platform (`htb`, `tryhackme`, …) and difficulty (`very-easy` | `easy` | `medium` | `hard`),
plus 1–3 technique tags (e.g. `sqli`, `ftp-anon`, `rsync`, `mongodb`, `port-forward`).

Change the homepage spotlight in `docs/index.md` under `featured`. Remove the block for an intro-only homepage.

## Deploy

Push to `main` — GitHub Actions builds the site and publishes it to GitHub Pages
automatically. Live at https://supernova70.github.io
