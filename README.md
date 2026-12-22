# Ata Bayraktar

My portfolio website: a terminal-flavoured one-pager with a GPU-rendered ASCII universe in the background.

**Live:** https://atabayraktar.com ([Türkçe](https://atabayraktar.com/tr))

<img src="public/og/ata.png" alt="Ata Bayraktar" width="100%" />

## What's in it

- **ASCII universe:** planets, a ringed "Saturn", binary stars, an asteroid swarm and a sun float in the empty space beside the content. Each body sits in a real gap on the page, measured at runtime, so nothing ends up behind text. Scrolling sets off meteor showers, and the cursor gives Saturn a push before it springs back
- **Working terminal in the hero:** type `help` to list and open projects, switch the language or get my CV. A few commands aren't in `help` (try being polite, or asking for coffee), and there's a game in there too
- **English and Turkish:** `/en` and `/tr` are separate static pages. Switching happens on the client, so the WebGL scene and the scroll position stay where they are
- **Fully static:** served from Firebase Hosting's free tier, with no server, edge functions or image CDN
- **SEO:** canonical URLs, `hreflang` alternates (`en`, `tr`, `x-default`), Open Graph and Twitter cards, and JSON-LD (`Person`, `WebSite`, `ProfilePage`)
- **AI search:** [`llms.txt`](public/llms.txt) gives LLM-based search a clean summary, and `robots.txt` welcomes AI crawlers

## How the ASCII renderer works

Everything runs in one full-screen WebGL2 canvas behind the page ([`lib/asciiGl.ts`](lib/asciiGl.ts)), in three passes per frame:

```
 1. SCENE   flat-shaded 3D meshes  ──►  tiny offscreen target, one pixel per character cell
 2. CELL    per cell: luminance + coverage  ──►  glyph index in the ramp  " .:-=+*#%@"
 3. FINAL   per screen pixel: find its cell, sample that glyph from a font atlas, tint it purple
```

No per-character work happens on the CPU, and a fixed timestep with interpolation keeps the motion smooth at any refresh rate.

- Renders only while the canvas is on screen and the tab is visible
- Starts after the page has loaded, during idle time
- Shows a still frame for visitors who prefer reduced motion
- Drops from 60 to 12 fps on machines without a GPU (software WebGL such as SwiftShader or llvmpipe), so the fans don't spin for a background effect

## Making a static export feel dynamic

Next.js `output: "export"` drops middleware, API routes and the image optimiser. Here is what replaced each of them:

| Usually needs a server | Here |
|---|---|
| Locale detection middleware | Locale in the URL (`/en`, `/tr`), a 301 from `/` in [`firebase.json`](firebase.json), and a shared root layout so a language switch keeps the WebGL context alive |
| `next/image` optimisation | A custom loader ([`lib/imageLoader.ts`](lib/imageLoader.ts)) plus [`scripts/postbuild.mjs`](scripts/postbuild.mjs), which writes every image at every `srcset` width as WebP with `sharp` and caches the results between builds |
| Contact form API route | [Web3Forms](https://web3forms.com) straight from the browser, falling back to a pre-filled Gmail draft |
| Per-locale `<html lang>` | The shared root layout can't know the locale, so the post-build step patches `lang="tr"` into the Turkish HTML |
| Dynamic OG images | [`scripts/og.mjs`](scripts/og.mjs) renders 1200×630 PNG cards once with Satori. The torus on the card is computed in plain JavaScript, so the share preview matches the site |

## Performance

- **1.2 KB logo font:** the "ata" logo uses Unbounded ExtraBold, subset to the two glyphs it needs (`a`, `t`) and inlined as a data URI, so it paints with the first frame instead of waiting on a 21 KB web font
- **Heavy features load when used:** the Swiper gallery loads on the first interaction, the terminal game when someone starts it
- **Smooth scrolling only where it helps:** Lenis loads lazily, for mouse and trackpad users only. Touch devices keep native scrolling and skip the library
- **Hero image is never transparent:** the portrait slides in without fading, so the largest paint happens the moment the image arrives
- **Lighthouse (mobile, measured locally on an HTTP/2 build):** 98 performance, 100 SEO, 100 best practices

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Graphics | Raw WebGL2 (no three.js) |
| Translations | next-intl |
| Scrolling | Lenis |
| Sliders | Swiper |
| Images | sharp, Satori (OG cards) |
| Hosting | Firebase Hosting (static export) |
| Tooling | Claude Code + my own agent pipeline |

## Running it

```bash
npm install
npm run dev          # http://localhost:3000/en
npm run build        # static output: out/
npm run preview      # serve out/ on http://localhost:4173
npm run og           # regenerate the share images
npm run i18n:check   # check that both languages have the same keys
```

Optional `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://atabayraktar.com    # canonical URLs, sitemap, share images
NEXT_PUBLIC_WEB3FORMS_KEY=...                    # contact form delivery
```

Site data (projects, experience, education, links) lives in `content/`, translations in `messages/`, components in `components/`, pages in `app/[locale]/`, build scripts in `scripts/`.
