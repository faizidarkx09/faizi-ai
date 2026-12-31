# Flexo Downloader — Official Website

Static HTML/CSS/JS site (no build step). Dark matte-obsidian design, lime accent.

## Structure
- One folder per route (`download/`, `features/private-vault/`, ...), each with `index.html`.
- `assets/style.css` — design system. `assets/config.js` — central release config.
- `sitemap.xml`, `robots.txt`, `404.html`, `vercel.json`.

## Publish the APK (when the file is ready)
1. Upload the APK as a GitHub Release asset (do not commit the binary here).
2. In `assets/config.js` set `APK_DOWNLOAD_URL` to the direct asset URL, plus `APK_SIZE` and `APK_SHA256` computed from the real file.
3. Every Download button then starts the APK download directly (download attribute, no intermediate page), and `/download/latest/` redirects to it.
4. Update version/size/checksum text on `/download/` and add the release to `/updates/`.

## Deploy
Vercel static deploy of this folder. After the production domain is known, replace the site origin in canonical/OG/sitemap/robots if it changes, then submit `/sitemap.xml` in Google Search Console.

## Still needed from owner
APK file + SHA-256, real screenshots, support email, custom domain (optional), privacy retention details.
