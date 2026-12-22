# OneUI website

Navigation arrows and download icons use locally embedded Lucide SVGs from https://lucide.dev. Their license is included in public/assets/LUCIDE-LICENSE.txt.

An animated, responsive showcase for OneUI, built as a static site. Legal pages use bundled Markdown rendering dependencies. Product claims and download URLs come from the official OneUI README. Screenshots and the icon are copied from that repository. The hero dock is an illustrative demo.

## Development

Run `npm ci`, then `npm run dev` and visit port 4173. Edit files in `public/`. For the Python development server, open /terms.html and /privacy.html. Cloudflare Pages serves these at /terms and /privacy.

## Legal documents

The Terms and Privacy Policy pages show `public/legal/terms.md` and `public/legal/privacy.md`. Edit those files and redeploy to update the pages. Marked renders the Markdown and DOMPurify sanitizes it.

## Cloudflare Workers static assets

The default Wrangler configuration supports the connected Workers build workflow. Use deploy command `npx wrangler deploy`. Wrangler runs `npm run build` automatically and uploads `dist` as static assets. No Worker script is needed. The HTML handling serves /terms and /privacy from their HTML files.

For a separate Cloudflare Pages project, use framework preset None, build command `npm run build`, and output directory `dist`. Do not use `wrangler deploy` for Pages. Use Node.js 22 or newer and the repository root as the build root.

The download buttons use the official latest-release web-installer URL. Offline and portable downloads link to official releases. Google Fonts is optional and has local system fallbacks. Reduced-motion preferences disable animation. No analytics are included.

Run `npm run build` to generate the deployable site. Publishing to Cloudflare and changing DNS are separate steps.
## Showcase assets

The homepage includes a screenshot gallery under `public/assets/showcase/`. The images are captured UI references for the current Windows build; replace them when the dock, launcher, Control Center, or appearance settings change. The Chrome badge is a local SVG overlay used in the hover showcase.
