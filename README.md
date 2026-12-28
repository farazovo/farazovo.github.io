# Faraz Khalid's portfolio

This React and Vite site runs at [farazovo.github.io](https://farazovo.github.io/).

## Local development

Use Node.js 24 to match the deployment workflow. Run `npm ci` to install dependencies, then `npm run dev` to start Vite.

Edit `src/projects.json` to add or update projects. A project with `"github": null` displays “GitHub TBA”. Images and the CV live in `public/` and keep their existing URLs.

Run `npm run build` followed by `npm run preview` to check the production build.

## GitHub Pages

Before the first push of the React site, open [Pages settings](https://github.com/farazovo/farazovo.github.io/settings/pages) and select **GitHub Actions** under **Build and deployment → Source**. Serving the repository root directly would skip the JSX build.

Pushes to `main` run [the deployment workflow](.github/workflows/deploy.yml), which builds the site and publishes only `dist/`. Check the [Actions tab](https://github.com/farazovo/farazovo.github.io/actions) for deployment status.
