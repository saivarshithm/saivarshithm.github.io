# Saivarshith Mitukula’s portfolio

Engineering projects in processor architecture, digital circuits, and power electronics, alongside collaborative software work such as Kenset. Each project page describes the work and links to its repository. [Visit the portfolio](https://saivarshithm.dev) or [view the résumés](https://saivarshithm.dev/resume/).

## Run locally

Use Node.js 22 and pnpm 12 to match the GitHub Pages workflow. From the repository root, run:

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

Open the local URL printed by Astro. To test the static site before pushing, run:

```sh
pnpm run build
pnpm run preview
```

## Update the portfolio

| To change | Edit |
| --- | --- |
| Homepage profile, contact details, and social links | [Site configuration](src/config/site.ts) |
| Project descriptions, team credits, cover references, and repository links | [Project index](src/content/projects.ts) |
| Responsive project covers | [Cover sources](src/assets/covers) and the [asset generation script](scripts/generate-placeholders.mjs) |
| Digital and Electrical résumés | [Résumé links](src/pages/resume.astro) and [public PDFs](public/resumes/) |

Astro generates a detail page for each project in the index. After changing a cover, run `pnpm run assets` and commit the generated images in `public/images/`. Pushing to `main` runs the [deployment workflow](.github/workflows/deploy.yml), which builds and publishes `dist/` to GitHub Pages.

## Security and contributions

Dependabot is configured for security-fix pull requests for pnpm dependencies and GitHub Actions. Use the [security policy](SECURITY.md) to report a vulnerability privately. The [code of conduct](CODE_OF_CONDUCT.md) applies to issues, reviews, and pull requests.

## License

[MIT License](LICENSE) · Copyright 2026 Saivarshith Mitukula.

---

<p align="center">
  <a href="https://www.buymeacoffee.com/saivarshithm"><img src="https://raw.githubusercontent.com/saivarshithm/saivarshithm/8f33a518f0b2caa0934ffccdc1d9faa2c931bc00/assets/coffee-card.png" width="420" alt="Buy saivarshithm a coffee"></a>
</p>
