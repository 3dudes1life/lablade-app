# Los Angeles Blade App — V1 Preview

A real mobile-first news app shell built for the Los Angeles Blade by **OutAt Inc.**

## What V1 includes

- Live WordPress article feed with embedded images, authors and categories
- Home feed with hero story, top stories, local news and culture
- California, National, World, Politics, Commentary, Arts + Entertainment and Events sections
- Search across headlines, writers, excerpts and sections
- Saved stories and recently read stories stored on-device
- Clean in-app article reader with adjustable text size
- Light, dark and system appearance modes
- Native share sheet support
- Latest print edition, newsletter, membership, events, contact, find-a-copy and advertising links
- Mobile ad inventory in the home feed, section feeds and article reader
- Local ad impression and click event instrumentation ready to connect to reporting later
- PWA install support and offline app shell
- Capacitor configuration for iOS and Android
- GitHub Pages workflow for an immediate web preview

## Intentionally held for V1.1 / V2

- Blade staff dashboard
- Push notifications
- Remote ad-campaign management
- Production analytics endpoint and advertiser reporting
- Reader accounts and cross-device sync

## Preview it locally

No install is required for the web preview:

```bash
python3 -m http.server 4173 -d www
```

Then open `http://localhost:4173`.

The app tries the live Los Angeles Blade WordPress API first. If the API is unavailable or blocks browser access, it automatically displays the included V1 sample feed so the design remains fully testable.

## Put the preview on GitHub Pages

1. Create a new GitHub repository.
2. Upload **everything in this folder**, including the hidden `.github` folder.
3. Push to the `main` branch.
4. In GitHub, open **Settings → Pages** and choose **GitHub Actions** as the source.
5. The included workflow publishes the `www` folder.

## Convert it into native iOS and Android projects

Install Node 20+ and run:

```bash
npm install
npm run cap:add:ios
npm run cap:add:android
npm run cap:sync
```

Open the native projects:

```bash
npm run cap:open:ios
npm run cap:open:android
```

The current bundle identifier is `com.outatinc.lablade`. Change that in `capacitor.config.json` before creating final App Store records if LA Blade wants a different legal owner or identifier.

## Easy edits

Most publication-level configuration lives in:

`www/app-config.json`

That file controls links, the latest print issue, WordPress API location and the three demo mobile ad placements. No application code needs to change for those items.

## Production notes

Before public launch, confirm permission to use all LA Blade logos/content in the store listing, review the final privacy policy, replace demo advertising text, select the correct App Store account owner, and confirm whether the WordPress API allows cross-origin requests from the deployed domain and native WebView. A small OutAt-controlled proxy can be added if needed.
