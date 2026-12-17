# Social links page

`/links/` is a standalone Astro page. Cloudflare's existing trailing-slash handling also accepts `/links` and retains the query string. It deliberately does not use `SiteLayout`, so the regular header, navigation and footer are absent. No existing page links to it.

The page reuses Archivo, the shared `--pink` color and Rachel's approved silver-jacket headshot. Astro generates small WebP versions of the existing photo; no new media, packages, embeds or third-party scripts are needed.

## Search settings

- The page explicitly passes `noindex` to `Seo.astro`, producing `noindex, follow`.
- The new optional prop defaults to false. Existing gallery-only noindex behavior is preserved.
- The sitemap filter excludes `/links` and `/links/` alongside the existing wedding photo exclusion.
- `robots.txt`, security headers, existing canonical URLs, navigation and page metadata are unchanged.

## Destinations

Edit page-specific labels and URLs in `src/data/links.ts`. The booking label/form URL and Instagram/Facebook profiles are shared in `src/data/business.ts` so the links page, regular pages, footer, About widget and business metadata stay consistent. The corporate/private-events disclosure opens two existing service links without inventing a combined service URL. All links use normal same-window navigation, including external destinations, for predictable behavior inside mobile apps.

| Button or profile | Destination / verification source |
| --- | --- |
| Check My Availability | Direct HoneyBook inquiry form: `https://www.honeybook.com/widget/dj_rachel_entertainment_272653/cf_id/65dfb2edcac387001f35d407` |
| Wedding Entertainment | `/weddings/` |
| Corporate Events / Private Parties | `/corporate/` / `/private-events/` |
| Visit My Full Website | `/` |
| Watch My YouTube Gig Logs | Existing website YouTube destination: `https://www.youtube.com/@DJRachelLynch/videos`. Rachel's channel includes gig logs. |
| Listen to My DJ Mixes | Existing website destination: `https://www.mixcloud.com/djrachellynch/` |
| Read My Latest Articles | `/writing/` |
| The DJ Help Desk Community | `https://www.facebook.com/groups/1638189070299025/`, verified public listing titled The DJ Help Desk. The Facebook community itself requires joining. Its origin is corroborated by [DJ Idea Sharing's article](https://djideasharing.com/rachel-lynch-opens-new-facebook-group/). |
| DJ Education & Resources | Existing website YouTube destination: `https://www.youtube.com/@DJRachelLynch/videos`. Rachel's channel includes tutorials and tips; this is not a separate paid course or resource store. |
| My Equipment & Brand Partners | [DJ Rachel's DJGearHead profile](https://www.djgearhead.com/gearpro/DJ-Rachel-czozOiIxODciOw), linked as DJ Rachel Profile Page from [DJGearHead](https://www.djgearhead.com/). Rachel can substitute a preferred partner/affiliate page during preview review. |
| Instagram | `https://www.instagram.com/djrachellynch/`, Rachel's reinstated profile. Used throughout the site, including the About profile embed and its fallback. |
| Facebook | `https://www.facebook.com/share/1CcbEQKiNV/?mibextid=wwXIfr`, Rachel's supplied link, verified to resolve to her Rachel Lynch profile. |
| YouTube | Existing website destination: `https://www.youtube.com/@DJRachelLynch` |
| TikTok | `https://tiktok.com/@djrachellynch`, found in Rachel's own [current Linktree profile](https://linktr.ee/DJRachel), alongside the same website, HoneyBook form, email and Mixcloud account. No Linktree service or link is used by the new landing page. |
| Email | Existing public business email: `mailto:djrachel@me.com` |

Some social platforms require login or limit automated requests. Public profile listings and Rachel's own published links were used to verify those destinations; this does not claim a logged-in test of private community content. No placeholder destinations are published. Optional refinements are a specific gig-log/tutorial playlist or a preferred partner URL; verified existing destinations are already supplied for those buttons.

## Attribution and click events

Instagram bio URL:

```text
https://djrachellynch.com/links?utm_source=instagram&utm_medium=social&utm_campaign=bio
```

The page forwards `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` and `utm_id` to its internal page links. Explicit destination campaign values win. Other query values are ignored, control characters removed and values bounded. Attribution is not persisted in cookies or browser storage, added to external profiles or appended to the HoneyBook widget without a verified cross-domain integration.

Each destination click dispatches `dj-rachel:link-click` on `window`. The event detail contains `link_id`, `link_text`, `link_section`, `link_url`, `page_path` and the allowed campaign fields. The recorded destination excludes query strings and fragments. Keyboard and nested icon clicks use the same handler. Navigation never waits for tracking.

If a configured `window.gtag` already exists, the handler sends a `links_click` event with beacon transport. Otherwise, an existing GTM `dataLayer` receives that event. Neither global is installed or created by this page. A configured GTM installation would need a custom-event trigger for `links_click` and matching event parameters. An existing first-party collector can instead listen for `dj-rachel:link-click`.

**Analytics configuration still needed for reporting:** the live website currently exposes Cloudflare Web Analytics only, injected by hosting. It reports visits but does not accept arbitrary custom link-click events. No GA4 measurement ID, GTM container or custom event collector was found in the repository or connected project. Consequently, event hooks are tested and ready, but clicks are not stored in a reporting service yet. Rachel or Lou must provide the intended analytics property/container or collector before claiming click or booking-conversion reports. No redundant script or tracking dependency has been added, and this page does not claim to measure completed HoneyBook bookings.

## Checks

```sh
ASTRO_TELEMETRY_DISABLED=1 npm run build
node tests/links-attribution.test.mjs
node tests/review-import.test.mjs
npm run test:reviews
```

The project has no lint script. Browser QA should cover narrow phones through desktop, keyboard use, reduced motion, no-JavaScript navigation and the disclosure, UTM forwarding, event delivery with mocked GA4/GTM, no tracker present, and failed tracker behavior. Existing built HTML, sitemap URLs, robots and security headers can be compared with a clean-main build to confirm isolation.

Completed for the initial links-page preview:

- Build passed (64 pages); all 14 automated tests passed.
- Chromium and WebKit passed at 320, 360, 390, 430, 768, 1024, 1280 and 1440 pixels, including no horizontal overflow, booking above the initial fold, 48px minimum visible tap targets and a single social-icon row.
- Keyboard activation, no-JavaScript links/disclosure, reduced motion, 200% text enlargement and iPhone touch/Instagram user-agent emulation passed. This is browser-engine/device emulation, not a physical iPhone or logged-in Instagram app test.
- GA4 and GTM hooks were tested with mocks, including keyboard/icon clicks, allowed UTM fields, no provider present and provider failure. These checks do not claim live analytics reporting is configured.
- The existing 63 rendered documents match the clean-main build after excluding stylesheet packaging; Astro moved unchanged shared CSS between an asset and inline styles. The homepage's 102 measured elements had identical geometry and computed typography/colors at 390px and 1280px.
- All 14 sitemap URLs, existing robots/security/llms files and the 49 gallery-only noindex directives were preserved. Only the new links page adds a noindex directive; no navigation entries were added.
- HoneyBook, Mixcloud, DJGearHead, Instagram, Facebook and TikTok returned HTTP 200. The private community redirects to Facebook login as expected. Automated direct YouTube access is restricted in this environment; Rachel's channel and its gig-log/tutorial content were verified through public search content and the existing website destination.

The page is live at `https://djrachellynch.com/links/`. Changes use the site's normal pull-request and `makeitso` publishing workflow.
