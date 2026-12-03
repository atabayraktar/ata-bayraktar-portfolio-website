# Ata Bayraktar — portfolio

Next.js 16 (App Router) as a **static export**, hosted on **Firebase Hosting** (free Spark plan).
Two pages: `/en` and `/tr`; `/` redirects to `/en`.

## Develop

```bash
npm install
npm run dev          # http://localhost:3000/en
```

## Build and preview

```bash
npm run build        # next build -> out/, then scripts/postbuild.mjs (resized images, <html lang="tr">)
npm run preview      # serves out/ on http://localhost:4173
```

## Deploy (first time)

```bash
npx firebase-tools login
npx firebase-tools use --add      # pick or create the Firebase project
npm run deploy                    # build + firebase deploy --only hosting
```

Add the custom domain in the Firebase console (Hosting → Add custom domain).

## Environment (`.env.local`, read at build time)

| Variable | What |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Live URL, e.g. `https://atabayraktar.com`. Used for canonical links, sitemap and share-preview image URLs. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Free access key from web3forms.com for the contact form. Without it the form opens a ready Gmail draft instead. |

## Other scripts

- `npm run og` regenerates the share-preview images `public/og/en.png` and `public/og/tr.png` (1200×630).
- `npm run i18n:check` checks that `messages/tr.json` and `messages/en.json` have the same keys.
