# Portfolio build

The Playground uses `site/play.mjs` for its markup and demo links, `demos.js` for browser-only sample simulations and `site/arcade.mjs` for the two snow scenes. The shared palette gets its projects from the same data as the archive. Rebuild before running `node site/play-card.cjs` to regenerate the Playground share image with the optional renderer below.

Run `node site/build.mjs` from the repository root with Node 22. Vercel serves the generated `dist` folder. Run `node site/preview.mjs` for a local preview at http://127.0.0.1:8142. Rebuild after editing.

The shared shell lives in `site/layout.html`. Edit the homepage in `site/home.html` and update case studies, tools and featured slugs in `site/projects.json`. The build emits the archive, research page, case studies and sitemap. Repository dates are creation dates, not completion dates. Leave a missing public repository or demo empty.

The artwork in `assets/covers` is pre-rendered. Only artwork regeneration needs `@resvg/resvg-js@2.6.2` and local Georgia, Arial and Consolas fonts. Run `node site/art.cjs` with that module available. Inspect the generated share images after changing names or stacks.
