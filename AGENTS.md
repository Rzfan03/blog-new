## Commands

- Requires Node `>=22.23.4`.
- `npm run dev`, `npm run build` (static output in `dist/`), `npm run preview`.
- Start the dev server in background mode: `astro dev --background`. Manage it with `astro dev stop`, `astro dev status`, and `astro dev logs [--follow]` (or `npm run astro -- dev ...` if `astro` is not on PATH).
- No test, lint, typecheck, or format scripts exist, and `@astrojs/check` is not installed. Verify changes with `npm run build`.

## Stack and UI rules

- Astro 7 static blog with Tailwind CSS v4 (`@tailwindcss/vite`, registered in `astro.config.mjs`), GSAP + ScrollTrigger, and Astro `ClientRouter` view transitions. No React/Vue/Svelte integration is installed.
- `src/styles/global.css` imports Tailwind, defines design tokens (`--bg`, `--fg`, `--muted`, `--surface`, `--line`) and exposes them through `@theme inline`. Theme is managed by `transition-theme-toggle` (`<ThemeScript />` in `BaseHead.astro` sets `data-theme="light|dark"` and the `dark` class on `<html>` before paint, and handles `astro:after-swap`). The toggle button in `Header.astro` is wired in `src/scripts/site.ts` via `handleToggleClick` with a reduced-motion-aware circle reveal.
- Icons use Font Awesome SVG icons (`@fortawesome/fontawesome-svg-core` + free solid icon set) rendered by `src/components/Icon.astro`; do not load the Font Awesome webfont CSS.
- Pages use `src/layouts/BaseLayout.astro`; `Header` and `Footer` sit outside page content. `BaseHead.astro` owns canonical/OG/Twitter meta, local `<Font>` loading, `ClientRouter`, and JSON-LD.
- ClientRouter replaces the body on navigation. Scripts must listen for `astro:page-load` and clean up on `astro:before-swap`; follow the pattern in `src/scripts/site.ts` (theme click handling uses a `window` readiness guard to avoid duplicate listeners).
- Keep motion subtle and skip it under `prefers-reduced-motion: reduce`; content is visible by default and GSAP reveals use `clearProps`.
- Never use monospace fonts anywhere on the site, including code blocks. `code`, `pre`, `kbd`, and `samp` inherit the Atkinson sans font; do not add `font-mono` or a mono font stack.
- Follow `rules.md`: the article title (`h1`) must always align left with the content below it (date, hero photo, `.prose`) on both mobile and desktop. Apply the glyph side-bearing optical compensation via `opticalTitleStyle()` from `src/lib/optical.ts` on page titles so the first glyph lines up with the content edge. Do not add any other padding, margin, or `max-width` to the title or article header that shifts it away from the content column.

## Routes and content

- `/` is the blog list (`src/pages/index.astro`), `/blog/<id>/` renders posts via `src/pages/blog/[...slug].astro` and `src/layouts/BlogPost.astro`, `/about/` is the about page. `/blog` redirects to `/` through `astro.config.mjs`.
- Also generated: `/rss.xml`, `/robots.txt`, `/og/<id>.png` and `/og/default.png` (sharp). Sitemap integration excludes `/og/`.
- Blog collection is defined in `src/content.config.ts` (not `src/content/config.ts`) with the `glob` loader over `src/content/blog/**/*.{md,mdx}`. Frontmatter requires `title`, `description`, `pubDate`; optional `seoTitle`, `updatedDate`, `tags` (default `[]`), `heroImage` (local `image()`), `heroImageAlt`, `heroImageCaption`. Route slug is `post.id` (filename without extension). Related posts are matched by shared tags.
- Article photos are authored by the user (do not source or generate them). Put photos in `src/assets/blog/` and reference them from frontmatter: `heroImage: ../../assets/blog/<file>`, `heroImageAlt`, `heroImageCaption` (see `src/assets/blog/README.md`). `BlogPost.astro` renders it after the title and date via `Figure.astro`; if `heroImage` is omitted the post renders without a photo. Inline figures in MDX use `src/components/Figure.astro` with an imported image. `Figure.astro` uses Astro `<Image>` with responsive widths and grayscale styling defined in `global.css`.
- Content is Indonesian (`<html lang="id">`) and branded `Rzfan03` (`src/consts.ts`). `src/assets/fonts/` holds the local Atkinson woff files.

## SEO constraints

- `src/lib/seo.ts` builds WebSite, Blog, BlogPosting, and BreadcrumbList JSON-LD.
- Post OG images use the article's `heroImage`, cropped to a 1200x630 JPEG at `/og/<id>.jpg` by `src/pages/og/[...slug].jpg.ts` with `sharp` (helpers in `src/lib/og.ts`; also used in BlogPosting JSON-LD). Posts without `heroImage` fall back to the generated text card at `/og/<id>.png` from `src/pages/og/[...slug].png.ts`. `BaseHead.astro` accepts `image`, `imageAlt`, and `imageType` and emits matching `og:image` and `twitter:image` tags.
- `astro.config.mjs` reads `SITE_URL`, then platform build URLs (`VERCEL_PROJECT_PRODUCTION_URL`, `CF_PAGES_URL`, `URL`, `DEPLOY_PRIME_URL`, `VERCEL_URL`), and falls back to `https://rzfan-blogs.netlify.app`. Set `SITE_URL` on other hosts or when using a custom domain so canonical URLs, sitemap, robots.txt, RSS, and OG image URLs use the real domain.
- Keep content edits aligned with SEO: one `h1` per page, Indonesian titles/descriptions, and internal links between related posts.
