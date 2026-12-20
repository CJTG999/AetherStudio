# AetherStudio

AetherStudio is a lightweight, browser-based visual website builder made with **plain HTML, CSS, and JavaScript**. There is no compiler, package manager, bundler, or build command.

## Use it

Open the deployed GitHub Pages site, then:

1. Add elements from the left panel (headings, paragraphs, buttons, images, spacers, and dividers).
2. Select an element on the canvas or in Page Layers.
3. Edit its content and settings in the Inspector.
4. Change the preview width with the desktop, tablet, and mobile controls.
5. Use **Preview** to see the page without editor controls.
6. Use **Export HTML** to download a standalone HTML page.

Your current project is automatically saved in the browser's local storage. This is local to the browser and device; it is not cloud sync.

## Project structure

- `site/index.html` — app markup
- `site/styles.css` — app styling
- `site/app.js` — editor behavior and HTML export
- `.github/workflows/release.yml` — deploys the `site/` folder to GitHub Pages

## Deployment

Every push to `main` automatically deploys the static `site/` folder to GitHub Pages. You can also run the workflow manually from the Actions tab.

There is **no build step**. GitHub Actions checks out the repository, uploads the existing static files, and deploys them. In repository Settings → Pages, choose **GitHub Actions** as the source if it is not already selected.

## Notes

- The editor runs entirely in the browser.
- Project data is saved in local storage.
- Export creates a standalone `aetherstudio-site.html` file.
- The exported website is plain HTML with embedded CSS; no AetherStudio runtime is required.
