# Mohamed Zaky — Portfolio

Static site (HTML / CSS / JS), no build step.

- `index.html` — home page
- `project.html` — case study page (one template for every project)
- `js/projects.js` — **all projects and case study content** live here. Each project can have a `theme` (fonts + colours) so its case-study page wears the brand
- `css/styles.css` — design (colours and fonts are at the top)
- `js/home.js`, `js/project.js`, `js/common.js` — animations and behaviour
- `assets/` — images

Deployed on Vercel from the `main` branch.

- `js/glass.js` — the glass asterisk (three.js, vendored in `js/vendor/`)
- Splash headlines and Collections are at the bottom of `js/projects.js`

## Before / after publishing
- Contact form: paste the Web3Forms key in `js/contact.js`
- New domain: replace `mohamed-zaky-portfolio.vercel.app` in `index.html`, `scripts/build.mjs`, `robots.txt` (then run the build)
- After editing `js/projects.js` run `node scripts/build.mjs` (stats, counts, /work pages, sitemap, redirects)
