# darrenfung.ca

Single-page site for Darren Fung Consulting Inc. Next.js 16 (App Router, static export), Tailwind v4, Motion, Phosphor icons, Geist via `next/font`.

## Develop

```bash
yarn
yarn dev
```

`yarn build` writes a fully static site to `out/`; `yarn lint` runs ESLint.

## Where things live

- `src/lib/site.ts` - email, metadata copy, nav, and the shared "Get in touch" label
- `src/app/globals.css` - colour tokens (light and dark via `prefers-color-scheme`) and the stack marquee
- `src/components/` - one file per section; `reveal.tsx` is the only animation wrapper
- `public/images/` - hero and practice photography (placeholders from picsum.photos, replace with your own)
- `public/logos/` - stack logos from Simple Icons, rendered as masks so they follow the theme
- `netlify.toml` - build settings and 301 redirects from the old Squarespace URLs (`/contact-us`, `/about`, `/areas-of-practice`)

## Deploy

Hosted on the Netlify project `darrenfung` (https://darrenfung.netlify.app). Netlify runs `yarn build` and publishes `out/`.

## Analytics

Umami tracks page views plus these events:

- `cta-click`: the "Get in touch" and "How I work" buttons, with a `location` property (`nav`, `hero`, `hero-secondary`)
- `contact-submit`: the contact form was sent
- `contact-error`: the contact form failed to send

The tracker is added at build time only when both of these are set in Netlify's environment variables:

- `NEXT_PUBLIC_UMAMI_SCRIPT_URL`: the tracker URL, e.g. `https://<your-umami-host>/script.js`
- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`: the website ID from Umami

It only records visits on `darrenfung.ca` and `www.darrenfung.ca`, so deploy previews and local builds aren't counted. Setup lives in `src/lib/analytics.ts`.
