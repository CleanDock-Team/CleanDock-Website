# CleanDock website

Navigation arrows and download icons use locally embedded Lucide SVGs from https://lucide.dev. Their license is included in public/assets/LUCIDE-LICENSE.txt.

An animated, responsive showcase for CleanDock, built as a static site. Legal pages use bundled Markdown rendering dependencies. Product claims and download URLs come from the official CleanDock README. Screenshots and the icon are copied from that repository. The hero dock and mode selector are illustrative demos.

## Development

Run `npm ci`, then `npm run dev` and visit port 4173. Edit files in `public/`. For the Python development server, open /terms.html and /privacy.html. Cloudflare Pages serves these at /terms and /privacy.

## Live legal documents

The Terms and Privacy links open local pages that fetch the official CleanDock repository's main branch on each visit. The exact filenames are `Terms of Service.md` and `Privacy Policy.md`. Edit these in the application repository to update the website without rebuilding it. GitHub CDN caching may briefly delay changes.

Marked renders GitHub-flavored Markdown and DOMPurify sanitizes its HTML. GitHub Markdown CSS provides document styling. These dependencies and their licenses are bundled locally during the build. Headings, lists, tables, links, blockquotes and fenced code blocks are supported. Full GitHub features such as Mermaid diagrams and language-specific code highlighting are not included. A retry button and original GitHub link remain available if fetching fails. JavaScript and public access to the source repository are required.

## Cloudflare Workers static assets

The default Wrangler configuration supports the connected Workers build workflow. Use deploy command `npx wrangler deploy`. Wrangler runs `npm run build` automatically and uploads `dist` as static assets. No Worker script is needed. The HTML handling serves /terms and /privacy from their HTML files.

For a separate Cloudflare Pages project, use framework preset None, build command `npm run build`, and output directory `dist`. Do not use `wrangler deploy` for Pages. Use Node.js 22 or newer and the repository root as the build root.

The download buttons use the official latest-release web-installer URL. Offline and portable downloads link to official releases. Google Fonts is optional and has local system fallbacks. Reduced-motion preferences disable animation. No analytics are included.

Run `npm run build` to generate the deployable site. Publishing to Cloudflare and changing DNS are separate steps.
