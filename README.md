# ICFR-2027 website

Static site (HTML, CSS, JS). No build step or server needed.

## Go live
1. Upload the whole folder contents to your host (cPanel public_html, Netlify, GitHub Pages, Cloudflare Pages, etc.).
2. Open `index.html` to preview locally.

## Fill in the "Updating soon" details
Edit `js/config.js`: email, phone, address, submission portal link, registration link, Google Maps link.
They appear on every page automatically and the matching buttons switch on.

## Site visit counter
The footer counter records total page visits in Upstash Redis and is shared across all pages. In the Vercel project, connect an Upstash Redis database and make its REST URL and token available as either `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` or `KV_REST_API_URL` / `KV_REST_API_TOKEN`, then redeploy. The counter will not work in local-file previews or on static hosts that do not run the Vercel API function.

## Vercel Web Analytics
The plain HTML pages load Vercel's Web Analytics script directly. Enable Web Analytics in the Vercel project dashboard and redeploy; the React `<Analytics />` component is only for React/Next.js applications.

## Before launch
- Replace `https://www.example.org/` with your real domain in `sitemap.xml`, `robots.txt` and the `canonical` / `og:` tags (search and replace across the HTML files).
- Add dates in `important-dates.html` and `index.html` (search for "Updating soon"), the programme in `schedule.html`, and speaker talk topics in `speakers.html`.
- Optional: replace the hero photo in `index.html` with your own campus image.
