<div align="center">

<img src="public/og/en.png" alt="Ata Bayraktar, Front-End Developer" width="100%" />

# ata@os:~$

**My portfolio: a terminal-flavoured one-pager with a GPU-rendered ASCII universe in the background.**

[**atabayraktar.com**](https://atabayraktar.com) · [Türkçe](https://atabayraktar.com/tr) · [LinkedIn](https://www.linkedin.com/in/ata-bayraktar/)

![Next.js 16](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)
![WebGL2](https://img.shields.io/badge/WebGL2-shaders-990000?logo=webgl&logoColor=white)
![Firebase Hosting](https://img.shields.io/badge/Firebase-Hosting-ffca28?logo=firebase&logoColor=black)

</div>

---

## What's in here

- **An ASCII universe drawn on the GPU.** Planets, a ringed "Saturn", binary stars, an asteroid swarm and a sun float in the empty space beside the content. Each body is placed in a real gap on the page, measured at runtime, so nothing ever sits behind text. Scrolling through certain stretches sets off meteor showers, and the cursor gives Saturn a push before it springs back.
- **A working terminal in the hero.** Type `help`. It can list projects, open them, switch the language, hand you my CV and do a few things that aren't in `help` (try being polite, or asking for coffee). There's a game in there too.
- **Two languages, one page each.** `/en` and `/tr` are separate static pages. Switching language is a client-side navigation, so the WebGL scene and the scroll position stay where they are.
- **Static, fast and free to host.** It's a pure static export served from Firebase Hosting's free tier: no server, no edge functions, no image CDN.

## How the ASCII renderer works

Everything runs in one full-screen WebGL2 canvas behind the page ([`lib/asciiGl.ts`](lib/asciiGl.ts)), in three passes per frame:

```
 1. SCENE   flat-shaded 3D meshes  ──►  tiny offscreen target, one pixel per character cell
 2. CELL    per cell: luminance + coverage  ──►  glyph index in the ramp  " .:-=+*#%@"
 3. FINAL   per screen pixel: find its cell, sample that glyph from a font atlas, tint it purple
```

No per-character work happens on the CPU. A fixed timestep with interpolation keeps the motion smooth at any refresh rate. It also behaves itself:

- It only renders while the canvas is on screen and the tab is visible.
- It starts after the page has loaded, during idle time.
- `prefers-reduced-motion` gets a still frame.
- Machines without a GPU (software WebGL such as SwiftShader or llvmpipe) get 12 fps instead of 60, so a laptop on integrated graphics doesn't spin its fans for a background effect.

## Making a static export feel dynamic

Next.js `output: "export"` drops middleware, API routes and the image optimiser. Here is what replaced each of them:

| Usually needs a server | Here |
| --- | --- |
| Locale detection middleware | Locale in the URL (`/en`, `/tr`), a 301 from `/` in [`firebase.json`](firebase.json), and a shared root layout so a language switch keeps the WebGL context alive |
| `next/image` optimisation | A custom loader ([`lib/imageLoader.ts`](lib/imageLoader.ts)) plus [`scripts/postbuild.mjs`](scripts/postbuild.mjs), which writes every image at every `srcset` width as WebP with `sharp` and caches the results between builds |
| Contact form API route | [Web3Forms](https://web3forms.com) straight from the browser, falling back to a pre-filled Gmail draft |
| Per-locale `<html lang>` | The shared root layout can't know the locale, so the post-build step patches `lang="tr"` into the Turkish HTML |
| Dynamic OG images | [`scripts/og.mjs`](scripts/og.mjs) renders 1200×630 PNG cards once with Satori. The torus on the card is computed in plain JavaScript, so the share preview matches the site |

## Performance details

- **The logo font weighs 1.2 KB.** The "ata" logo uses Unbounded ExtraBold, subset to the two glyphs it needs (`a`, `t`) and inlined as a data URI, so it paints with the first frame instead of waiting on a 21 KB web font.
- **Heavy features load when used.** The Swiper gallery loads on the visitor's first interaction, and the terminal game loads when someone starts it.
- **Smooth scrolling only where it does something.** Lenis loads lazily and only for mouse and trackpad users. Touch devices keep native scrolling and skip the library entirely.
- **The hero image is never transparent.** The portrait slides in without fading, so the largest paint happens the moment the image arrives.
- **Lighthouse, measured locally on an HTTP/2 build:** mobile 98 performance, 100 SEO, 100 best practices.

## SEO and GEO

- **For search engines:** canonical URLs, `hreflang` alternates (`en`, `tr`, `x-default`), Open Graph and Twitter cards, and a JSON-LD graph (`Person`, `WebSite`, `ProfilePage`).
- **For AI search:** [`/llms.txt`](public/llms.txt) gives LLM-based search a clean summary, and `robots.txt` explicitly welcomes AI crawlers.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · next-intl · raw WebGL2 (no three.js) · Lenis · Swiper · sharp · Satori · Firebase Hosting

## Run it

```bash
npm install
npm run dev        # http://localhost:3000/en
npm run build      # static site in out/
npm run preview    # serve out/ on http://localhost:4173
```

Optional `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://atabayraktar.com    # canonical URLs, sitemap, share images
NEXT_PUBLIC_WEB3FORMS_KEY=...                     # contact form delivery
```

`npm run og` regenerates the share images. `npm run i18n:check` makes sure both languages have the same keys.

## Layout

```
app/                 root layout (WebGL + smooth scroll live here), [locale] page, sitemap, robots
components/          Hero, Terminal, Projects, Experience, ... (server components unless interactive)
content/             all site data: projects, experience, education, links
lib/asciiGl.ts       the WebGL2 ASCII renderer
messages/            en / tr strings
scripts/             post-build image pipeline, OG card renderer, i18n check
```

---

<div align="center">
Built by <a href="https://atabayraktar.com">Ata Bayraktar</a>, with Claude Code running my own multi-agent build pipeline.
</div>
