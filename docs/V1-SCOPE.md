# V1 Product Scope

## Reader experience

The app is designed to feel like a publication product rather than a website wrapper. It has its own navigation, mobile article reader, saved library, search, appearance controls, print-edition entry point and ad inventory.

## Publishing workflow

Editors continue publishing on the existing Los Angeles Blade website. V1 reads the WordPress REST API and updates the app automatically. There is no duplicate editorial workflow.

## Advertising model ready on day one

Three placements are included:

1. Home-feed mobile partner
2. Section sponsorship
3. In-article membership or advertiser placement

Each rendered placement records an `ad_impression` event after at least half of the placement enters the viewport. Taps record an `ad_click` event. V1 keeps those events on the device for demonstration; the next phase can send them to a Cloudflare Worker, Supabase, Firebase or the Blade's chosen analytics service.

## Why pushes are not included yet

Push requires production Apple/Google credentials, a notification provider, permission language, topic preferences and a secure sending interface. Holding it for the next phase avoids pretending a demo push system is production-ready.

## White-label path

The UI and content adapter are already publication-configurable. A future MediaOS version would move brand colors, logos, category mapping, links and ad campaigns into per-publication configuration so the same core can serve other LGBTQ and independent publications.
