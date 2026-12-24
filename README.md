# Ashmit Mukherjee — portfolio

Source for [ashmitmukherjee.com](https://ashmitmukherjee.com): research, project contributions, and selected coursework. Built with Astro and deployed through GitHub Pages.

## Develop

Use Node.js 24 (Node 22.12+ is supported).

```sh
npm ci
npm run dev
```

## Content

- `src/pages/index.astro` presents selected work and experience.
- `src/pages/work/index.astro` lists projects by area. Each entry in `src/content/work/` supplies a project page rendered by `src/pages/work/[id].astro`.
- `src/layouts/Layout.astro` and `src/styles/global.css` define the shared layout and appearance.
- `public/research/` contains the group earnings forecast note and FieldLens evaluation data. Files in this directory ship with the site.

The site distinguishes ongoing research, unpublished work, and coursework. Project descriptions identify my contribution and the scope of the available evidence. Application documents and internal working notes are maintained separately.

## Check and publish

```sh
npm run build
npm run check
npm run preview
```

The build runs Astro and TypeScript checks and generates `dist/`. Run `npm run check` after building to verify local links and assets, legacy anchors and redirects, metadata, project credits, evaluation methods and the separation of application documents. It also checks the light theme and email copy button. Use the local preview to review layout and usability.

Pull requests to `master` run the build and checks. Pushes to `master` deploy `dist/` through `.github/workflows/pages.yml`. The custom domain is set in `public/CNAME`.

Legacy research, publication, project, and CV URLs retain redirect pages. Application CVs and their LaTeX sources are kept off the public site.
