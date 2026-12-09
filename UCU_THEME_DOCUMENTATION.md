# UCU Institutional Repository Theme Guide

This document describes the Uganda Christian University (UCU) branding and user-interface customizations in this DSpace Angular repository. It is the maintenance reference for future developers, library staff, and deployment administrators.

The repository is the frontend for the UCU Digital Institutional Repository. The DSpace backend remains a separate application and supplies the REST API, search index, authentication, metadata, and repository records.

## Customization Feature Summary

The current UCU UI/UX layer provides:

- UCU Libraries and Archives branding across the header, login, logout, home page, metadata fallbacks, social sharing metadata, and browser icons.
- UCU blue, maroon, yellow, and green design tokens for navigation, buttons, links, borders, alerts, and focus states.
- Trebuchet MS as the primary interface font with system-font fallbacks.
- A utility header with the latest repository additions link and official UCU social profiles.
- A simplified repository header with the UCU Libraries and Archives logo, search, language, authentication controls, and no admissions `Apply Now` button.
- Responsive header and hamburger navigation for phone, tablet, desktop, and widescreen layouts.
- UCU-maroon lower footer section with responsive policy/help links and no hover underlines.
- A compact homepage research-impact slider managed by Site Administrators through CMS metadata.
- In-browser PDF previews on item pages for accessible open-access PDF bitstreams.
- A sitewide accessibility menu with profiles, reader controls, content controls, color modes, navigation controls, language selection, and persistent preferences.
- A first-visit home tour with a 20-second countdown, a clear spotlight on each section, and a blurred, dimmed backdrop.
- UCU-branded Orejime cookie consent notice and settings modal with responsive layout and keyboard focus states.
- Repository-oriented SEO metadata, Dublin Core and citation metadata, Open Graph/Twitter metadata, geographic metadata, and JSON-LD descriptions.
- Public sitemap and robots configuration that exposes repository content while excluding administrative and query-heavy routes.
- UCU-adjusted repository information pages for deposit guidance, data reuse, service level, terms, preservation, notice and takedown, and quality assurance.
- Repository metadata openness and interoperability guidance covering CC0-bounded metadata, per-item CC BY licensing, metadata harvesting, APIs, restricted data, and metadata-only records.
- A UCU Libraries and Archives repository curation policy covering values, review, rights, ethical handling, metadata, accessibility, stewardship, and policy review.
- Metadata-driven goal badges and a visual SDG browse grid, backed by DSpace controlled vocabularies and Discovery counts.

This document is the maintenance reference for these features and their source locations.

## Active Theme

The deployed theme is `ucu-branding`.

```text
ucu-branding -> custom -> DSpace base theme
```

The deploy-time theme selection and favicon head tags are in:

```text
config/config.yml
```

The Angular build includes the theme bundles in:

```text
angular.json
```

The UCU theme is an alias of the custom theme in:

```text
src/themes/ucu-branding/styles/theme.scss
```

Do not create a separate copy of the custom theme for ordinary branding changes. Edit the custom theme source and keep the `ucu-branding` alias pointing to it.

## Feature-to-File Map

| Feature | Primary source files | Also check |
| --- | --- | --- |
| Runtime theme selection | `config/config.yml` | `src/config/default-app-config.ts` |
| Build-time theme bundles | `angular.json` | `src/themes/ucu-branding/styles/theme.scss` |
| Header markup | `src/themes/custom/app/header/header.component.html` | `src/themes/dspace/app/header/header.component.html` |
| Header spacing, logo, and responsive controls | `src/themes/custom/app/header/header.component.scss` | `src/themes/dspace/app/header/header.component.scss` |
| Mobile hamburger navigation | `src/themes/dspace/app/header-nav-wrapper/header-navbar-wrapper.component.scss` | `src/themes/dspace/app/header-nav-wrapper/header-navbar-wrapper.component.html` |
| Homepage research-impact slider | `src/app/home-page/home-page.component.*` | `src/themes/custom/app/home-page/home-page.component.ts` |
| Site admin CMS editor helper | `src/app/admin/admin-edit-cms-metadata/` | `src/config/default-app-config.ts` CMS metadata list |
| Footer markup and info links | `src/app/footer/footer.component.html` | `src/app/footer/footer.component.ts` |
| Responsive footer grid, COAR Notify logo, and widget clearance | `src/app/footer/footer.component.scss` | `src/app/footer/footer.component.html` |
| Home tour descriptions, countdown, and spotlight overlay | `src/app/home-page/home-page-tour/` | Homepage `data-ucu-tour` selectors |
| Sitewide accessibility launcher and panel | `src/app/accessibility/sitewide-accessibility/` | `src/app/app.component.html`, `src/app/app.component.ts` |
| Accessibility preference effects | `src/styles/_global-styles.scss` | `src/app/accessibility/sitewide-accessibility/sitewide-accessibility.component.scss` |
| Cookie consent appearance | `src/styles/_global-styles.scss` | `src/app/core/cookies/browser-orejime.service.ts`, `src/app/core/cookies/orejime-configuration.ts` |
| Cookie consent text | `src/assets/i18n/en.json5` | Active locale JSON5 files and privacy page |
| Accessibility cursor assets | `src/assets/images/accessibility-cursor.svg` and `accessibility-pointer.svg` | Accessibility global styles |
| Main repository logo | `src/assets/images/library-repository-logo.png` | Header, login/logout, `src/index.html`, runtime head tags |
| Ribbon Scholar wordmark | `src/assets/images/library-repository-logo.png` | Custom and fallback header utility ribbons |
| Compact logo | `src/assets/images/ucu-logo-mini.png` | Compact or fallback logo references |
| Authenticated admin sidebar icon | `src/assets/images/favicon.png` | `src/app/admin/admin-sidebar/admin-sidebar.component.html` |
| Favicon and app icons | `src/assets/custom/images/favicons/` | `config/config.yml`, `src/config/default-app-config.ts` |
| Homepage hero image and always-expanded update panel | `src/assets/custom/images/ucu-hero-bishop-tucker.jpg` | `src/themes/custom/app/home-page/home-news/` |
| SEO metadata | `src/index.html` | `src/config/default-app-config.ts`, `config/config.yml` |
| Public repository generator metadata | `src/app/core/metadata/head-tag.service.ts` | Identifies Scholar without exposing the backend build version |
| Robots and sitemap origin | `src/robots.txt.ejs` | `config/config.yml`, reverse proxy headers |
| Community heading and interface text | `src/assets/i18n/en.json5` | Other active locale files |
| Privacy policy page | `src/app/info/privacy/privacy-content/privacy-content.component.html` | `src/assets/i18n/en.json5` |
| UCU repository info pages | `src/app/info/<page>/` | `src/themes/custom/app/info/<page>/`, `src/app/info/info-routes.ts` |
| Info page path constants | `src/app/core/router/info-routing-paths.ts` | Footer links and translation keys |
| Item PDF preview | `src/app/item-page/simple/field-components/file-section/pdf-bitstream-preview/` | Simple/full file-section components and custom theme wrappers |
| Goal badges and SDG browse grid | `src/app/shared/goal-badges/` | `config/config.yml`, `SDG_INTEGRATION.md`, `BACKEND_GOAL_BADGES_README.md` |
| Default UI/runtime settings | `src/config/default-app-config.ts` | `src/environments/environment*.ts` |
| SSR settings | `config/config.yml`, `src/environments/environment.ts` | `src/environments/environment.production.ts` |

## Header and Navigation

The active UCU header is maintained in both theme header directories because the repository can resolve either the custom or DSpace header depending on theme configuration. Keep these files synchronized:

```text
src/themes/custom/app/header/header.component.html
src/themes/custom/app/header/header.component.scss
src/themes/dspace/app/header/header.component.html
src/themes/dspace/app/header/header.component.scss
```

At desktop widths from 1025px, the header uses balanced left-brand, centered-navigation, and right-controls grid tracks. Both theme stylesheets must preserve this layout and avoid fixed offsets that can push the navigation into the account controls. Verify the header at approximately 1025px, 1260px, and 1440px or wider.

The header contains:

- UCU utility bar and official social-media links.
- The latest repository additions link.
- The UCU Libraries and Archives logo.
- Desktop navigation through `ds-navbar`.
- Language, authentication, and context controls.
- The mobile hamburger trigger.

The deposit, data reuse, and governance cards with repository search appear below the homepage hero, not in the shared header. The three cards display their matching local icons beside the wording at all widths; they use three columns on desktop, two on tablet, and a single column on phones without horizontal scrolling. The submission page title and breadcrumb use “Deposit (Submit)” in English so the two terms remain together.

The guidance icons are stored in `src/assets/custom/images/guidance-deposit.png`, `guidance-data-reuse.png`, and `guidance-governance.png`. Their markup and responsive rules must stay aligned in both `src/themes/dspace/app/home-page/home-news/` and `src/themes/custom/app/home-page/home-news/`. The English submission page title and breadcrumb are in `src/assets/i18n/en.json5`.

These are compiled frontend assets: changing source files does not update an already deployed production server. Rebuild and deploy the production output (`npm run build:prod` or rebuild the image with `docker build -f Dockerfile.dist ...`), then verify the deployed bundle contains all three `assets/custom/images/guidance-*.png` files. Browser/CDN caches may also need to be invalidated if the deployment serves old HTML.

The view and download counters on search results are loaded per item from DSpace's `usagereports` REST endpoint. The frontend bypasses its response cache when loading these counts and sums report point values whether the backend returns each point's `values` as an object or an array. Their freshness is still limited by the backend's statistics event collection and aggregation/indexing schedule; JavaScript in one user's browser cannot count activity from other users or provide authoritative live totals. Real-time totals require a backend event stream or synchronous statistics service and appropriate privacy/abuse controls.

The site statistics page loads the site-level `TotalVisits`, `TotalVisitsPerMonth`, `TotalDownloads`, `TopCountries`, `TopCities`, and `TopContinents` reports directly by report ID. Requested reports remain selectable when the backend returns 404, and the page explains that the report is not configured instead of hiding the option or inventing values. Other endpoint failures are displayed with their HTTP status. DSpace supplies the available month/year labels and counts.

Country and city reports use their backend-provided labels and view totals. Continent and download totals require corresponding reports to be configured and indexed by DSpace; the frontend does not query Solr directly or infer missing values. DSpace's standard usage-statistics configuration has GeoIP and country/city reporting settings; a continent report requires the backend to expose grouped continent counts. Charts show at most 5 points on narrow screens, 7 at tablet widths, and 10 on wider screens to keep labels legible; visitors can page through every chart value, and the table below each chart retains the complete report. Visitor locations are approximate IP-derived analytics, not the location of repository works or their authors.

The site statistics page also explains the OpenAlex repository source at [S7407122742](https://openalex.org/sources/S7407122742). OpenAlex documents OAI-PMH harvesting for registered repository endpoints and matching records to existing works by DOI or title/author; matched records become locations, while unmatched records may become new works. A source listing does not prove that UCU's endpoint is registered or actively harvested: verify this in its Harvest tab. Thus an OpenAlex works count is not expected to equal the UCU repository's item count. The page links to OpenAlex's [repository harvesting reference](https://help.openalex.org/data/sources/repositories/) and [repository manager guidance](https://help.openalex.org/how-to/repositories/). Keep those operational details grounded in OpenAlex's current documentation; harvesting cadence, endpoint registration, and the live counts can change.

On the `main` branch, the header's top utility ribbon links **Research metrics** directly to the UCU OpenAlex source in a new tab. The UCU-scholar header intentionally does not add that link.

English login labels identify the OIDC option as “UCU Student & Staff login” and the password-authenticated section as “Admin login”; these labels do not change the underlying authentication providers or access controls.

Community and collection item badges prefer DSpace's `archivedItemsCount` when it is nonnegative. When DSpace returns the unsupported sentinel value (`-1`), the frontend queries Discovery for the total item count in that community or collection scope, using a one-item response to retrieve the total and sharing in-flight requests for repeated scopes. A failed count is labelled unavailable rather than shown as zero. The reusable fallback is implemented in `src/app/shared/object-list/scoped-item-count/` and is used by the community/collection result rows and community tree.

### Repository Policy Framework

The `/info/policies` page incorporates the five institutional repository policy areas adapted from the supplied templates: governance and strategy; content and submission; metadata, quality and interoperability; access, rights and legal; and preservation and technical management. It identifies the policies as approved for implementation by Uganda Christian University, links relevant repository guidance and Ugandan legal references, and assigns policy ownership to UCU Libraries and Archives.

The former `Apply Now` admissions button was intentionally removed from both active header templates. This repository header should point users toward repository discovery and account actions, not undergraduate admissions. If an admissions link is ever reintroduced, it should be discussed with the repository team and added to both header templates with responsive behavior verified.

### Latest Repository Additions Link

The `Check for recent website updates` link must use DSpace search pagination parameters:

```text
/search?spc.page=1&spc.sf=dc.date.accessioned&spc.sd=DESC
```

In the templates, the equivalent Angular binding is:

```html
[routerLink]="['/search']"
[queryParams]="{ 'spc.page': 1, 'spc.sf': 'dc.date.accessioned', 'spc.sd': 'DESC' }"
```

`dc.date.accessioned` represents when a record was added to the repository. `DESC` places the newest additions first. If this behavior changes, also check the home-page recent submissions configuration in `src/config/default-app-config.ts` and the `RecentItemListComponent`.

### Social Media Links

The current official UCU profiles are represented as icon-only links with accessible labels and tooltips:

- LinkedIn: `uganda-christian-university-mukono`
- Facebook: `UgandaChristianUniversity`
- Instagram: `ucuniversity_official`
- TikTok: `ucuniversity_official`
- X: `UCUniversity`
- YouTube: channel `UCMryuGybZ_pZxqqeEIp_q4Q`

When replacing a profile, update the HTML in both header theme files. Keep `aria-label`, `title`, `target="_blank"`, and `rel="noopener noreferrer"` on every external link. The icon classes come from Font Awesome, which is loaded in:

```text
src/styles/helpers/_font_awesome_imports.scss
```

## Footer

The footer is shared by the base app and the custom theme wrapper:

```text
src/app/footer/footer.component.html
src/app/footer/footer.component.scss
src/themes/custom/app/footer/footer.component.ts
```

The current footer contains:

- UCU copyright and licence text.
- Cookie settings action when cookie consent is enabled.
- Accessibility settings.
- Deposit guidance.
- Data reuse.
- Service level.
- Terms of use.
- Preservation.
- Notice and takedown.
- Quality assurance.
- Privacy policy.
- End user agreement.
- Send feedback.
- COAR Notify support when enabled.

The lower footer section is UCU blue with white text:

```scss
.bottom-footer {
  background: var(--ucu-blue);
  border-top: 4px solid var(--ucu-yellow);
}
```

Footer links are designed to wrap neatly when there are many policy links. Do not force them into a single no-wrap row on narrow screens. The link hover state changes color without adding underlines, while keyboard users still receive a visible `:focus-visible` outline.

When adding or renaming a footer link:

1. Add or update the route in `src/app/footer/footer.component.html`.
2. Add the label key in `src/assets/i18n/en.json5`.
3. Add matching placeholder or translated keys in active locale files such as `src/assets/i18n/sw.json5`.
4. Confirm the footer still wraps cleanly at 320px, 390px, 768px, and desktop widths.

## Homepage Research-Impact Carousel

The compact homepage research-impact carousel is rendered from site CMS metadata:

```text
dspace.cms.home-news
```

Site Administrators can update it from:

```text
/admin/edit-cms-metadata
```

Select `dspace.cms.home-news`. The hero message panel is always expanded and is not a collapsible disclosure; it displays one CMS news story at a time. The custom theme enforces a half-width, left-aligned panel on desktop and tablet using the Bootstrap `w-50` utility and responsive component rules; it expands to full width on phones. It automatically moves to the next story from right to left every eight seconds, while visitors can use the previous and next controls at any time. Keep the carousel in the base, custom, and DSpace fallback templates so the feature works regardless of the active theme. The fixed background image is maintained separately at `src/assets/custom/images/ucu-hero-bishop-tucker.jpg`.

Use the **Add news story** button to append a new story block for each active language. Each block uses this format:

```text
---
title: Article title
message: One concise description of why this research or repository update matters.
link: /items/item-uuid-or-handle
linkText: Read more
```

Use one `---`-separated block per message. `link:` accepts a repository-relative path such as `/items/<uuid>` or a full `https://` URL. The link is optional; omit it when no further resource should be shown. Keep messages concise because the hero is intentionally half-height and the open panel scrolls longer content within its fixed space.

The shared carousel parser, safe-link check, timer, and fallback message are maintained in:

```text
src/app/home-page/home-news/home-news.component.ts
```

Theme templates and styles are maintained in:

```text
src/app/home-page/home-news/
src/themes/dspace/app/home-page/home-news/
src/themes/custom/app/home-page/home-news/home-news.component.ts
src/themes/custom/app/home-page/home-news/home-news.component.html
src/themes/custom/app/home-page/home-news/home-news.component.scss
```

The CMS editor helper is maintained in:

```text
src/app/admin/admin-edit-cms-metadata/
```

Keep the carousel compact. It is designed as a homepage header highlight, not a full-screen hero. Check 320px, 390px, 768px, and desktop widths after changing text length or button labels.

## Item PDF Preview

Open-access PDF bitstreams are previewed directly on item pages below the normal file link. The preview appears only when:

- the bitstream format is PDF, either by MIME type `application/pdf` or a `.pdf` filename;
- the current user is authorized for `FeatureID.CanDownload`;
- the bitstream has a content URL.

The preview component is:

```text
src/app/item-page/simple/field-components/file-section/pdf-bitstream-preview/
```

It is used by both item file-section templates:

```text
src/app/item-page/simple/field-components/file-section/file-section.component.html
src/app/item-page/full/field-components/file-section/full-file-section.component.html
```

The simple file-section now always follows the bitstream `format` link so PDF detection works:

```text
src/app/item-page/simple/field-components/file-section/file-section.component.ts
```

The custom theme wrappers must also import `PdfBitstreamPreviewComponent` because they point back to base templates:

```text
src/themes/custom/app/item-page/simple/field-components/file-section/file-section.component.ts
src/themes/custom/app/item-page/full/field-components/file-section/full-file-section.component.ts
```

The preview uses PDF.js to render the PDF in the browser. The production bundle must include `/assets/pdfjs/pdf.worker.min.mjs`; the REST/content server must return the PDF with byte-range support and allow the deployed UI origin through CORS. If the preview fails, inspect the browser console for a sanitized `PDF preview document load failed` or `PDF preview page load failed` diagnostic, then check the worker and bitstream requests in the Network panel. Direct View PDF and Download PDF links remain available as fallbacks.

Item abstracts are justified consistently on all item-page types. When an abstract contains multiple paragraphs, the first is shown in full, the following paragraph is displayed as a translucent-faded preview, and an accessible Show more/Collapse control reveals or hides the remainder. This is a presentation-only change; deposited metadata is not modified. The shared implementation is in `src/app/item-page/simple/field-components/specific-field/abstract/`.

## Responsive Design

Responsive rules are mobile-first in behavior and use these project breakpoints:

| Range | Behavior |
| --- | --- |
| 320px to 480px | Compact logo, search, language, and hamburger controls; mobile navigation and accessibility panel scroll internally |
| 481px to 768px | Larger logo and controls; context help can return while lower-priority controls remain reduced |
| 769px to 1024px | Tablet/small-laptop spacing and medium logo sizing |
| 1025px to 1440px | Standard desktop navigation and full header spacing |
| 1441px and above | Wider logo and controlled maximum content sizes |

The header uses the following CSS rules to prevent horizontal overflow:

- `min-width: 0` on flexible logo and navigation containers.
- `clamp()` for logo width and header height.
- Fixed compact dimensions for search and hamburger buttons on narrow screens.
- Hidden lower-priority toolbar controls on narrow screens.
- Internal vertical scrolling for the mobile navigation menu.

When adjusting the logo, do not change only one theme stylesheet. Update both:

```text
src/themes/custom/app/header/header.component.scss
src/themes/dspace/app/header/header.component.scss
```

The mobile menu wrapper is controlled separately in:

```text
src/themes/dspace/app/header-nav-wrapper/header-navbar-wrapper.component.scss
```

## Sitewide Accessibility Widget

The global widget is mounted once in the application shell:

```text
src/app/app.component.html
src/app/app.component.ts
```

Its implementation is:

```text
src/app/accessibility/sitewide-accessibility/sitewide-accessibility.component.ts
src/app/accessibility/sitewide-accessibility/sitewide-accessibility.component.html
src/app/accessibility/sitewide-accessibility/sitewide-accessibility.component.scss
```

The widget provides:

- Accessibility profiles for epilepsy-safe, seizure-safe, ADHD support, and low vision.
- Font-size changes from 80% to 150%.
- Reading speed and browser text-to-speech voice selection.
- Start, replay, and stop page reading controls.
- A floating audio button for reading selected text on any website page, using the configured speech rate and voice.
- Title and link highlighting.
- Dyslexia-friendly font fallback.
- Letter spacing, line height, font weight, and left alignment controls.
- Dark, light, high-contrast, high-saturation, low-saturation, and monochrome modes.
- Reading guide, animation pause, large cursor, and keyboard focus highlighting.
- Interface language selection from active DSpace locales.
- Persistent settings in browser storage and reset-all behavior.

The global effects are applied through classes on the document root and are defined in:

```text
src/styles/_global-styles.scss
```

The widget itself remains above repository filters so the controls do not become unusable when a contrast or saturation mode is active.
Color filters are scoped to `#main-content`, rather than `.outer-wrapper`, so they do not create a filtered containing block around the sticky header.

The existing DSpace accessibility settings page is separate and should remain synchronized when changing timeout or live-region behavior:

```text
src/app/accessibility/accessibility-settings.service.ts
src/app/info/accessibility-settings/
```

### Accessibility Preference Model

The widget stores preferences under `ucu-sitewide-accessibility-v1` in browser storage. It applies state to the document root through classes such as `ucu-a11y-highlight-titles`, `ucu-a11y-highlight-links`, `ucu-a11y-dyslexia-font`, `ucu-a11y-letter-spacing`, `ucu-a11y-line-height`, `ucu-a11y-font-weight`, `ucu-a11y-align-left`, `ucu-a11y-stop-animations`, `ucu-a11y-big-cursor`, `ucu-a11y-focus-highlight`, `ucu-a11y-dark`, `ucu-a11y-light`, `ucu-a11y-high`, `ucu-a11y-high-saturation`, `ucu-a11y-low-saturation`, and `ucu-a11y-monochrome`.

Font size is stored as `--ucu-a11y-font-size` and ranges from 80% to 150%. Page and selected-text reading use the browser Web Speech API, so the selected voice must always have a browser-default fallback. Selecting visible page text positions a compact reader button beside the selection; the selection can be read without opening the accessibility panel.

The accessibility panel closes on outside click, Escape, or after five seconds without interaction. Clicks, pointer activity, input changes, and keyboard use inside the panel reset the inactivity timer. It stays open while preferences are changed. Clear the timer on any explicit close or component destruction.

When changing the widget, preserve real buttons, `aria-pressed` state for toggles, the CDK focus trap, the `aria-live` status region, close behavior, and visible `:focus-visible` styling. Test at 320px wide before increasing panel dimensions or grid columns.

## Cookie Consent

Cookie consent is provided by Orejime and initialized through:

```text
src/app/core/cookies/browser-orejime.service.ts
src/app/core/cookies/orejime-configuration.ts
src/app/core/cookies/server-orejime.service.ts
src/app/core/cookies/orejime.service.ts
```

The feature is enabled through `enableCookieConsentPopup` in `src/config/default-app-config.ts`. The footer exposes the settings action when this option is enabled. Consent translations are maintained in `src/assets/i18n/en.json5` and the active locale files.

Orejime renders outside normal Angular component style encapsulation, so its UCU presentation is intentionally maintained in:

```text
src/styles/_global-styles.scss
```

The current consent presentation includes:

- UCU blue borders and primary actions.
- UCU maroon for accent emphasis and consent toggles.
- UCU yellow hover and keyboard-focus treatment.
- White surfaces with dark blue text instead of Orejime's default dark-gray theme.
- Trebuchet MS inherited from the UCU theme font configuration.
- Responsive full-width behavior on small screens.
- Focus-visible outlines for buttons, links, switches, and the close control.

Do not edit Orejime under `node_modules`. Authenticated consent settings are synchronized by `BrowserOrejimeService` into the DSpace user metadata field `dspace.agreements.cookies`. Anonymous and user-specific browser storage use the `orejime-anonymous` and `orejime-<uuid>` naming patterns.

Google Analytics consent is opt-in through `info.enableGoogleAnalytics` in the UI config and defaults to `false`. Leave it disabled unless the DSpace backend exposes a valid `google.analytics.key` property; otherwise the UI will make a request that returns 404. Re-enable it only after configuring that backend property and verifying consent-gated tracking. Browser-console warnings from extension scripts such as `contentscript.js`/`detector.js`, or external scripts failing while DevTools is set to Offline, do not originate in the repository frontend.

The AddToAny widget is disabled in `src/environments/environment.ts` and `src/environments/environment.production.ts`; institutional social links are rendered directly in the custom header, so this third-party script is not needed. Keep it disabled unless repository pages intentionally reintroduce AddToAny share buttons.

## UCU Design System

The shared UCU tokens are declared in:

```text
src/themes/custom/styles/_theme_css_variable_overrides.scss
src/themes/custom/styles/_theme_sass_variable_overrides.scss
```

| Token | Value | Use |
| --- | --- | --- |
| `--ucu-blue` | `#0B3D91` | Primary navigation, buttons, links, and brand framing |
| `--ucu-maroon` | `#D7014D` | Accents, hover states, and active states |
| `--ucu-yellow` | `#FFD932` | Warning and keyboard-focus emphasis |
| `--ucu-green` | `#007931` | Success states and DSpace semantic feedback |

The custom theme sets `$font-family-sans-serif` to Trebuchet MS followed by operating-system fallbacks. Use the existing tokens and Bootstrap variables instead of introducing a second palette in a component stylesheet.

Shared behavior belongs in `src/styles/_global-styles.scss`. Use a component or theme stylesheet for layout that belongs to one view. Never edit `dist/` or generated CSS directly.

## UI and UX Rules

- Icon-only links must retain `aria-label` and `title` text.
- External social links must retain `target="_blank"` and `rel="noopener noreferrer"`.
- Logos need meaningful alternative text unless they are decorative.
- Buttons need stable dimensions at mobile widths so labels and icons do not shift surrounding controls.
- The accessibility launcher must remain reachable when color filters are active.
- Cookie notice and modal content must remain readable with browser zoom and accessibility font-size changes.
- Prefer existing DSpace and Bootstrap component patterns over new parallel abstractions.

## Branding Assets

### Logos

The main wide Scholar logo is used throughout the frontend from:

```text
src/assets/images/library-repository-logo.png
```

The blue top ribbon uses the supplied transparent white Scholar wordmark as-is. Its display frame crops only the file's transparent padding:

```text
src/assets/images/library-repository-logo.png
```

The compact logo asset is:

```text
src/assets/images/ucu-logo-mini.png
```

The authenticated admin sidebar intentionally uses the UCU crest favicon rather than the wide Libraries and Archives logo:

```text
src/app/admin/admin-sidebar/admin-sidebar.component.html
src/assets/images/favicon.png
```

After replacing either file, check all references with:

```powershell
rg -n "ucu-logo-lib|ucu-logo-mini" src config
```

Use a transparent PNG with a stable aspect ratio. Avoid changing markup dimensions to compensate for a differently cropped image; update the relevant responsive CSS instead.

### Favicons

The active favicon set is:

```text
src/assets/custom/images/favicons/favicon.png
src/assets/custom/images/favicons/favicon2.png
src/assets/custom/images/favicons/apple-touch-icon.png
src/assets/custom/images/favicons/manifest.webmanifest
```

The admin sidebar uses:

```text
src/assets/images/favicon.png
```

When replacing favicons, update the image files and verify the head-tag references in `config/config.yml` and `src/config/default-app-config.ts`.

## SEO, SSR, Robots, and Sitemap

The global document head is maintained in:

```text
src/index.html
```

It contains the Scholar repository-wide title, canonical URL, description, robots directives, Open Graph and Twitter defaults, and institutional/repository JSON-LD. The public product name is **Scholar**; Uganda Christian University remains the institution and publisher. Keep geographic structured data factual (Mukono, Uganda and the university's coordinates), not as invented `geo.*` meta tags. Scholarly `citation_*` metadata belongs only on discoverable individual item pages and is generated at runtime; do not add article or PDF citation tags to the home-page shell or non-item pages.

Theme-specific head tags and runtime SEO values are maintained in:

```text
config/config.yml
src/config/default-app-config.ts
```

The production repository URL must be consistent in all relevant locations:

```text
https://scholar.ucu.ac.ug
```

Robots generation is handled by:

```text
src/robots.txt.ejs
```

`config/config.yml` is the deployed source of truth for the public UI origin. It is set to `https://scholar.ucu.ac.ug`; the robots template reads this configured value directly, so both sitemap declarations are emitted with that URL rather than `localhost`.

Keep `ui.baseUrl` identical to `dspace.ui.url` in the DSpace backend. The reverse proxy should also pass the public `Host`, `X-Forwarded-Host`, `X-Forwarded-Proto`, and related headers so SSR and redirects continue to recognise the public HTTPS request.

`src/app/core/metadata/head-tag.service.ts` maintains route canonical URLs, Open Graph/Twitter title and description, discoverable-item Google Scholar citation tags, and item JSON-LD (`ScholarlyArticle`, `Dataset`, or `CreativeWork`) linked to the repository and UCU publisher entities. Dynamic descriptions update the initial HTML description tag, use public object descriptions or abstracts, strip markup, and are capped at 300 characters; non-discoverable items replace the initial robots directive with `noindex`. Citation publication dates use `dc.date.issued` only; do not substitute repository accession/availability dates. The citation PDF URL is exposed only when the item has an accessible downloadable bitstream. Item records should contain accurate title, author, abstract, publication date and public item URL, with the abstract visible on the item page. The English browser title prefix and short repository label are in `src/assets/i18n/en.json5` under `repository.title.prefix` and `repository.title`.

The initial canonical and social URLs in `src/index.html` are production defaults. During navigation, the head service replaces the canonical URL and `og:url` with the current route using the configured public UI origin. At cutover, confirm `ui.baseUrl` in the active UI configuration and `dspace.ui.url` in the backend both use `https://scholar.ucu.ac.ug`; verify sitemap entries and `robots.txt` from the deployed host. Test/staging/development hostnames receive `X-Robots-Tag: noindex, nofollow`, and their robots response omits the sitemap while allowing crawlers to read the noindex header. Keep test deployments off public indexing until the production hostname is serving the production stack.

The home-page fallback copy is in `src/app/home-page/home-news/home-news.component.html` and the themed CMS fallback is in `src/themes/custom/app/home-page/home-news/home-news.component.ts`. Keep both specific to UCU's open access and Christian scholarship mission; do not describe DSpace platform features as the institution's purpose. The active hero message remains CMS-controlled through `dspace.cms.home-news`. Deposit guidance in `src/app/info/deposit/deposit-content/deposit-content.component.html` asks for accurate publication dates and searchable/OCR text where possible. The frontend cannot implement backend 301 redirects, repair scanned files, guarantee Google Scholar inclusion, configure Google Search Console, or set reverse-proxy headers; those require repository operations and infrastructure work. Treat file-size limits as operational guidance rather than an invented repository rule.

Repository policy pages are approved for implementation by Uganda Christian University. Preserve that approved status in the policies, terms, and end-user agreement pages unless UCU directs a change.

The repository policy and licensing language is maintained in:

```text
src/app/info/policies/policies-content/policies-content.component.html
src/app/info/terms/terms-content/terms-content.component.html
src/app/info/end-user-agreement/end-user-agreement-content/end-user-agreement-content.component.html
```

The metadata policy dedicates only UCU-controlled/authorised descriptive metadata to CC0 1.0, subject to applicable rights and data-protection limits. CC0 metadata does not license the described files or erase privacy, confidentiality, moral, personality, community, or third-party rights. CC BY 4.0 is recommended for an eligible file only where the rights holder affirmatively selects it and has authority; never silently apply it as a deposit default. The licence shown on each item is the source of truth. “Publicly accessible” is not equivalent to “openly licensed.”

Policies should describe current interfaces conditionally: do not claim that OAI-PMH, a schema, a registry, an endpoint, a rate-limit process, or a harvester integration is operational until repository staff verify the production backend. Publish harvesting endpoint/format/set/update details from the real deployment. Keep private user, workflow, reviewer, audit, embargo, and restricted-file data out of public feeds. Preserve withdrawn-record tombstones and persistent landing pages where lawful and safe. If an output file is out of scope, rights-restricted, sensitive, or held elsewhere, staff may consider a lawful metadata-only record or link; such a record must not imply that the file is held or openly reusable.

The end-user agreement fallback is in the third file above. The component may render `dc.rights` from DSpace Site metadata only when it contains at least 500 characters; short labels such as `Library` are not agreement text and must not replace the full UCU fallback. Review both the fallback and any administrator-configured agreement when making changes. Policy owners should coordinate revisions with the relevant UCU legal, privacy, research, records, or IT stakeholders.

Policy references include the [UNCST Open Science Policy (2025)](https://nru.uncst.go.ug/handle/123456789/11853), Uganda's [Data Protection and Privacy Act](https://ulii.org/en/akn/ug/act/2019/9/eng@2023-12-31), the [Copyright and Neighbouring Rights Act as amended](https://ulii.org/en/akn/ug/act/2006/19/eng@2026-05-22), [COAR discoverability practices](https://coar-repositories.org/tools-and-resources/coar-community-framework-for-good-practices-in-repositories/discoverability-good-practices-for-repositories/), and [OpenAIRE OAI-PMH guidance](https://guidelines.openaire.eu/en/latest/literature/use_of_oai_pmh.html). These references inform UCU policy implementation alongside applicable law and institutional procedures.

Do not add generic keyword, revisit, or fictional AI/GEO meta tags. Use accurate visible page content, crawlable links, canonical URLs, useful structured data, and real geography in the institution entity. Metadata alone does not guarantee search or Google Scholar inclusion. See [Google Scholar inclusion guidelines](https://scholar.google.com/intl/en/scholar/inclusion.html), [Google Search supported meta tags](https://developers.google.com/search/docs/crawling-indexing/special-tags), [Google site names](https://developers.google.com/search/docs/appearance/site-names), and [Google's guide to generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

SSR is controlled by:

```text
config/config.yml
src/environments/environment.ts
src/environments/environment.production.ts
```

Use the production SSR build before deployment:

```powershell
npm run build:prod
npm run start:prod
```

## Language and Content Text

English UI labels are in:

```text
src/assets/i18n/en.json5
```

The repository community heading and privacy-page labels are maintained there. The repository currently exposes active DSpace locales through `src/config/default-app-config.ts`; Kiswahili is available through `src/assets/i18n/sw.json5`.

When adding a visible label:

1. Add the translation key to `en.json5`.
2. Add translations to active locale files where available.
3. Use the translation pipe in templates instead of hardcoded user-facing text.
4. Run the i18n synchronization or build checks used by the repository.

## Privacy Policy

The rendered privacy policy content is maintained in:

```text
src/app/info/privacy/privacy-content/privacy-content.component.html
```

Its page labels and title are in:

```text
src/assets/i18n/en.json5
```

Update the visible “Last updated” date whenever the approved institutional policy changes. The policy text should be reviewed and approved by UCU before deployment; frontend maintenance alone is not legal approval.

## Repository Information Pages

Custom UCU repository guidance and policy-style pages live under the Angular `info` module. Each page has three layers:

1. A base standalone component and content component in `src/app/info/<page>/`.
2. A themed wrapper in `src/themes/custom/app/info/<page>/<page>.component.ts`.
3. A route entry in `src/app/info/info-routes.ts` using a path constant from `src/app/core/router/info-routing-paths.ts`.

Current custom information pages:

| Public route | Purpose | Base source | Theme wrapper |
| --- | --- | --- | --- |
| `/info/deposit` | How to deposit repository content | `src/app/info/deposit/` | `src/themes/custom/app/info/deposit/` |
| `/info/data` | Data discovery, reuse, licensing, and citation guidance | `src/app/info/data/` | `src/themes/custom/app/info/data/` |
| `/info/service` | Repository service level and support expectations | `src/app/info/service/` | `src/themes/custom/app/info/service/` |
| `/info/terms` | Repository terms of use | `src/app/info/terms/` | `src/themes/custom/app/info/terms/` |
| `/info/preservation` | Preservation approach and access/dissemination notes | `src/app/info/preservation/` | `src/themes/custom/app/info/preservation/` |
| `/info/notice` | Notice and takedown process | `src/app/info/notice/` | `src/themes/custom/app/info/notice/` |
| `/info/quality` | Quality assurance and curation workflow | `src/app/info/quality/` | `src/themes/custom/app/info/quality/` |
| `/info/curation` | UCU Libraries and Archives curation policy | `src/app/info/curation/` | `src/themes/custom/app/info/curation/` |

The illustrated Scholar deposit guide is maintained in `src/app/info/deposit/deposit-content/deposit-content.component.html`; its image asset is `src/assets/custom/images/ucu-deposit-instructions.png`. Keep the image instructions and the accessible three-step text together whenever either is revised.

### Adding a New Info Page

Use the existing pages as templates. A new page named `example` should normally include:

```text
src/app/info/example/example-content/example-content.component.ts
src/app/info/example/example-content/example-content.component.html
src/app/info/example/example-content/example-content.component.scss
src/app/info/example/example.component.ts
src/app/info/example/example.component.html
src/app/info/example/example.component.scss
src/app/info/example/themed-example.component.ts
src/themes/custom/app/info/example/example.component.ts
```

Then update:

```text
src/app/core/router/info-routing-paths.ts
src/app/info/info-routes.ts
src/app/footer/footer.component.html
src/assets/i18n/en.json5
src/assets/i18n/sw.json5
```

Most current pages reuse the shared info-page presentation from:

```text
src/app/info/service/service-content/service-content.component.scss
```

Reuse that style when the page is another policy/guidance page. Create a separate stylesheet only when the page needs a genuinely different layout.

### Content Adaptation Rules

Several repository policy pages were adapted from Cambridge Apollo-style reference material. Do not paste external institutional content directly. When updating these pages:

- Replace `Apollo`, `University of Cambridge`, `Cambridge University Library`, Cambridge addresses, and Cambridge emails with UCU-specific wording.
- Prefer `Uganda Christian University Digital Institutional Repository` on first mention and `the repository` afterwards.
- Use internal links such as `/info/deposit`, `/info/data`, `/info/privacy`, `/info/notice`, `/info/quality`, and `/info/feedback`.
- The curation policy is maintained in `src/app/info/curation/curation-content/curation-content.component.html`. Keep its commitments aligned with approved UCU Libraries and Archives processes; it describes a proportional review process and does not replace legal, ethics, or peer review decisions.
- Do not invent legal contact details, DOIs, policy identifiers, or office addresses unless UCU has approved them.
- Route contact prompts to the repository feedback form unless an approved UCU repository email is supplied.
- Keep policy wording practical and institutional, but avoid claiming a service level, DOI workflow, preservation system, or takedown authority that UCU has not approved operationally.

### Info Page Translation Keys

Each page needs at least:

```text
info.<page>.breadcrumbs
info.<page>.title
footer.link.<page>
```

The current custom keys include:

```text
info.deposit.*
info.data.*
info.service.*
info.terms.*
info.preservation.*
info.notice.*
info.quality.*
info.curation.*
footer.link.deposit
footer.link.data
footer.link.service
footer.link.terms
footer.link.preservation
footer.link.notice
footer.link.quality
footer.link.curation
```

Add English first in `src/assets/i18n/en.json5`, then add translated or TODO placeholder entries in active locale files. The current Kiswahili file keeps many English placeholders with TODO comments, so follow that local pattern until approved translations are available.

## Runtime Configuration

The local deployment configuration is:

```text
config/config.yml
```

Important sections include:

- `ui.baseUrl`: public repository URL used for redirects and SEO.
- `ui.host` and `ui.port`: local server binding.
- `rest`: DSpace backend REST API connection.
- `themes`: active UCU theme and favicon head tags.
- `ssr`: server-side rendering behavior.

Do not put deployment secrets in this repository. Use the deployment environment or a protected configuration file for credentials and private endpoints.

## Verification and Troubleshooting

Run these checks after a customization:

```powershell
git diff --check
npm run build -- --progress=false
```

For a production-like SSR check:

```powershell
npm run build:prod
npm run start:prod
```

Inspect at minimum: `320x800`, `390x844`, `768x1024`, `1024x768`, `1366x768`, and `1920x1080`. Check keyboard navigation through the header, hamburger menu, accessibility widget, and cookie controls. Also verify favicon loading, canonical URL, robots output, sitemap origin, language switching, external social links, and the latest-items sort order.

### Common Problems

**Branding is not visible:** confirm `ucu-branding` is active in `config/config.yml`, rebuild, and clear cached theme assets. Search references with:

```powershell
rg -n "ucu-logo|favicon|ucu-blue|ucu-maroon|Trebuchet" src config angular.json
```

**Cookie consent still looks dark or green:** confirm `src/styles/_global-styles.scss` is in the global styles bundle and clear the Orejime consent cookie before retesting.

**Robots or sitemap contains localhost:** check `ui.baseUrl` and reverse-proxy `X-Forwarded-Host` and `X-Forwarded-Proto` headers, then inspect generated output from the public hostname.

**Latest additions are not current:** confirm both header templates still use `dc.date.accessioned` with `DESC`. This link sorts search results; it does not reindex the backend or bypass caching.

**Accessibility changes affect only one page:** confirm the preference class is applied to `html` and that global selectors target `ds-root`. Sitewide effects belong in `src/styles/_global-styles.scss`.

**New info page gives a blank page or build error:** confirm the themed wrapper import path in `themed-<page>.component.ts`, the custom wrapper path in `src/themes/custom/app/info/<page>/`, and the route import in `src/app/info/info-routes.ts`. Standalone components must list imported components, directives, and `RouterLink` where templates use Angular links.

**Footer links are cramped or underlined:** confirm `.footer-info` still uses `flex-wrap: wrap` and that footer anchors use `text-decoration: none` in `src/app/footer/footer.component.scss`.

## Files Generated by Build or Runtime Scripts

Do not hand-edit these generated outputs:

```text
dist/
src/assets/config.json
src/decorator-registries/
angular.json baseHref changes generated by scripts/base-href.ts
```

Change the source configuration or source component instead, then regenerate the output through the normal build or serve command.

## Verification Checklist

Before committing a theme change:

```powershell
git diff --check
npm run build -- --progress=false
```

For a production deployment:

```powershell
npm run build:prod
npm run start:prod
```

Manually check at minimum:

- 320x800 and 390x844 phone widths.
- 768x1024 tablet portrait.
- 1024x768 tablet landscape.
- 1366x768 desktop.
- 1920x1080 widescreen.
- Keyboard-only navigation through the header, hamburger menu, and accessibility widget.
- The latest-items link returns page one sorted by `dc.date.accessioned` descending.
- Logo, favicon, canonical URL, robots, sitemap, and SSR use the production repository origin.
- No text or controls overflow horizontally.

## Safe Change Workflow

1. Confirm the active theme in `config/config.yml`.
2. Find the feature in the Feature-to-File Map above.
3. Edit source files, not `dist` or generated runtime files.
4. Keep custom and DSpace fallback header files synchronized.
5. Run `git diff --check` and the development build.
6. Test the relevant responsive widths and keyboard flow.
7. Run the production SSR build before deployment.
8. Review the final diff for unrelated changes before committing or pushing.

## Current UCU UI Change Register

This register records the current UCU-specific behavior. Update this section whenever a branding or interface change is made.

For SDG setup, backend integration, and production-output checks, see `SDG_INTEGRATION.md`.

### Header, navigation, and homepage

- The utility ribbon logo and **"Click to check latest research"** link are grouped side by side; the link follows immediately after the logo and routes to page-one records sorted by `dc.date.accessioned` descending. The main navigation and login row become a scroll-activated fixed top row after the ribbon scrolls away; a dynamic spacer prevents page-content jumps. This is applied in both the custom and production DSpace fallback headers.
- The desktop navigation is rendered between the UCU logo and login controls using balanced grid tracks. Navigation labels are 3px larger and bold; keep the left, center, and right tracks separated so the labels do not overlap the logo or account controls. Its dropdown menus use a translucent, blurred surface. The production DSpace fallback header mirrors these settings.
- At laptop widths from 1025px through 1440px, the custom header removes fixed navigation offsets, keeps the logo flush left, and uses responsive spacing and compact navigation typography so the menu, account actions, and logo share one row. Maintain this breakpoint in `src/themes/custom/app/header/header.component.scss` when changing desktop header dimensions.
- Mobile navigation remains available from the header hamburger control. The custom wrapper avoids rendering a duplicate desktop navigation row.
- The guidance cards and repository search field appear directly below the homepage image-slider hero, not inside the global header. The same placement is implemented in the DSpace fallback theme used by production.
- The homepage no longer renders the top-level community list. The recent-items heading is **"Latest research outputs"**.

```text
src/themes/custom/app/header/header.component.html
src/themes/custom/app/header/header.component.scss
src/themes/custom/app/header-nav-wrapper/header-navbar-wrapper.component.html
src/themes/custom/app/header-nav-wrapper/header-navbar-wrapper.component.ts
src/themes/custom/app/home-page/home-news/home-news.component.html
src/themes/custom/app/home-page/home-news/home-news.component.scss
src/themes/custom/app/home-page/home-news/home-news.component.ts
src/app/home-page/home-page.component.html
src/app/home-page/home-page.component.ts
src/themes/custom/app/home-page/home-page.component.ts
src/assets/i18n/en.json5
```

### Footer, consent, and accessibility

- The lower footer policy-link strip is UCU blue with white text. Shared policy/info page headings and hero accents use UCU green. Footer and policy/info-page colors are maintained in `src/app/footer/footer.component.scss` and `src/app/info/service/service-content/service-content.component.scss`.
- Footer copyright appears before the Libraries and Archives name. Hyperlinks use green hover color without default underlines, and community, collection, and browse counts use green badges. Accessibility preference rules apply across `ds-root`; color filters target the main content, utility header, sticky navigation, footer, breadcrumbs, alert, and admin sidebar independently. Do not filter an ancestor of the sticky header, because that changes its fixed-position containing block.
- On mobile, the footer starts collapsed and exposes a chevron control to expand or minimize the footer links.
- Cookie-notice actions are equal-width, compact buttons that remain side by side. Do not apply a viewport-only rule: the notice can be narrow even on a desktop browser.
- Mobile tabs wrap instead of causing horizontal scrolling. Thumbnail dimensions use the global values `--ds-thumbnail-max-width: 250px` and `--ds-card-thumbnail-height: 480px`.
- The accessibility launcher and panel are compact on phones. The panel closes on outside click, Escape, or five seconds of inactivity, with the timer reset by user interaction.
- Login methods are labeled in `src/app/shared/log-in/log-in.component.html`: ORCID is presented as researcher login, and password authentication as management login with an authorized-role tooltip. The homepage guided tour lives in `src/app/home-page/home-page-tour/`, is automatically shown once per browser, displays a 20-second countdown, highlights each selected section against a blurred backdrop, uses immediate scrolling and spotlight positioning, and can be replayed with its persistent Site tour control.

```text
src/app/footer/footer.component.html
src/app/footer/footer.component.ts
src/app/footer/footer.component.scss
src/themes/custom/app/footer/footer.component.ts
src/styles/_global-styles.scss
src/app/accessibility/sitewide-accessibility/sitewide-accessibility.component.ts
src/app/accessibility/sitewide-accessibility/sitewide-accessibility.component.scss
```

### Authentication and error pages

- Public self-registration and forgotten-password routes are intentionally unavailable. The login form must not expose links to `/register` or `/forgot`.
- The login dropdown closes after the Sign In action is submitted.
- The 404 and 500 pages use the UCU error-page layout. The supplied Lottie JSON asset is stored for production assets, but the visible error treatment is CSS-based.

```text
src/app/app-routes.ts
src/app/shared/log-in/methods/password/log-in-password.component.html
src/app/shared/log-in/methods/password/log-in-password.component.ts
src/app/shared/auth-nav-menu/auth-nav-menu.component.html
src/app/shared/auth-nav-menu/auth-nav-menu.component.ts
src/app/pagenotfound/pagenotfound.component.html
src/app/pagenotfound/pagenotfound.component.scss
src/app/page-internal-server-error/page-internal-server-error.component.html
src/app/page-internal-server-error/page-internal-server-error.component.scss
src/assets/animations/ucu-loader.json
```

### Information pages and repository assets

- The privacy policy uses the shared `ucu-info-page` hierarchy: eyebrow, hero, lead copy, section separators, and responsive typography.
- `/info/policies` is the public repository-policy hub. It covers open access and deposit, CC0 metadata, FAIR interoperability, rights retention, research data and sensitive content, integrity and withdrawal, and preservation governance. Keep it aligned with formally approved UCU governance, law, funder requirements, and ethics procedures.
- The COAR Notify page uses the same information-page pattern. Its centered protocol infographic is the supplied PNG asset; do not reintroduce the previous SVG or embedded PDF representation.
- PDF item previews use PDF.js to render the authorised bitstream into a single browser canvas at a time, with accessible previous/next page controls. The preview uses the bitstream HAL `content.href` and falls back to `/api/core/bitstreams/{uuid}/content` built from the configured REST base URL. For the Demo item `bb3eb3d2-9796-4a6b-b08e-af914e2438a9`, the content endpoint is `https://demo.dspace.org/server/api/core/bitstreams/4dc2f775-e81a-4128-be2f-a7cfbe982812/content`. Authenticated previews use DSpace's short-lived download link; PDF.js requests byte ranges and the loading indicator clears after the selected page renders. Keep PDF.js range loading enabled and avoid downloading the full file into an `ArrayBuffer` or retaining canvases for every page; that creates high latency and memory pressure on desktop. Do not replace this with an iframe: DSpace deployments commonly send `X-Frame-Options: DENY`, which prevents embedded PDF responses from loading.
- PDF.js fetches the content endpoint from the user's browser, so backend CORS must allow the exact public UI origin. Configure DSpace `rest.cors.allowed-origins` to include the production Scholar UI origin (for example `https://scholar.ucu.ac.ug`) and restart the REST servlet after changes. The UI cannot repair a missing `Access-Control-Allow-Origin` header. Verify an anonymous open-access file and an authenticated restricted file in browser devtools; confirm the worker request succeeds with a JavaScript MIME type, the content endpoint returns PDF bytes and supports byte-range responses, and the required range headers are exposed to the UI origin. Production API origin comes from the deployed `rest` settings in `config/config.yml`, not a hardcoded demo URL. Rebuild and redeploy the production UI image after frontend changes; rebuilding the UI alone does not change backend CORS configuration.
- The ORCID login control uses `src/assets/custom/images/orcid-id.webp` only when the active authentication method is `orcid`. It is rendered by the shared external-provider template; do not reintroduce a theme-specific provider override because the generated login registry resolves the base provider last.

```text
src/app/info/privacy/privacy-content/privacy-content.component.html
src/app/info/privacy/privacy-content/privacy-content.component.scss
src/app/info/policies/
src/app/info/notify-info/notify-info.component.html
src/app/info/notify-info/notify-info.component.scss
src/assets/images/coar-notify-protocol-infographic.png
src/assets/images/coar-notify-protocol-infographic.pdf
src/app/item-page/simple/field-components/file-section/pdf-bitstream-preview/pdf-bitstream-preview.component.ts
src/app/item-page/simple/field-components/file-section/pdf-bitstream-preview/pdf-bitstream-preview.component.html
src/app/item-page/simple/field-components/file-section/pdf-bitstream-preview/pdf-bitstream-preview.component.scss
src/app/shared/log-in/methods/log-in-external-provider/
src/assets/custom/images/orcid-id.webp
```

### Automated access, copyright and incident handling

`src/robots.txt.ejs` provides the public, machine-readable crawl policy. It keeps normal discovery routes available to compliant scholarly indexers while reserving AI-training and bulk-crawling access for the named user agents. `robots.txt` is advisory: it cannot stop a non-compliant client and it is not a substitute for server protection.

The binding visitor rules are published in `/info/terms`; the `/info/notice` page accepts copyright, DMCA-style, privacy, and automated-access complaints. The policies are written to support Ugandan copyright and data-protection obligations and applicable international requirements. They do not promise an automatic lawsuit: UCU must assess evidence and obtain appropriate legal direction before making a referral or pursuing a remedy.

For production, the UCU infrastructure owner must enforce this policy outside the Angular UI:

1. Put the UI, REST API, Solr, and bitstream endpoints behind a reverse proxy or WAF.
2. Apply rate limits separately to anonymous HTML requests, REST calls, search, downloads, authentication, and submissions; return `429 Too Many Requests` with a `Retry-After` header for excess traffic.
3. Block or challenge bot traffic only after confirming the user agent and source IP against the provider's published verification method. User-agent text alone can be spoofed.
4. Log request time, IP address, verified user-agent, path, response status, request volume, and rule action; protect logs under the privacy policy and retain them according to UCU's approved retention schedule.
5. Alert the repository service owner and UCU information-security/legal contacts for suspected circumvention, restricted-content access, credential abuse, or sustained availability attacks. Preserve relevant evidence before changing or deleting it.
6. Keep search-engine access deliberate. Do not broadly block Googlebot or Google Scholar if public repository discovery remains a requirement.

```text
src/robots.txt.ejs
src/app/info/terms/terms-content/terms-content.component.html
src/app/info/notice/notice-content/notice-content.component.html
config/config.yml
UCU_THEME_DOCUMENTATION.md
```

### Metadata-driven goal badges

The UCU theme exposes three independent research-goal frameworks on item pages and in the Browse Repository navigation. The frontend displays a badge only when the item has a recognised configured metadata value; it obtains output totals from DSpace Discovery. It does not classify research or write metadata.

| Framework | Frontend set | Authoritative item metadata | DSpace vocabulary / authority prefix | Discovery facet and browse route |
| --- | --- | --- | --- | --- |
| UN Sustainable Development Goals | `sdg` | `local.subject.sdg` | `sdg` / `sdg:SDG01` | `sdg`, `/browse/sdg` |
| Uganda Vision 2040 / NDP | `ndp` | `local.subject.visiongoal` | `uganda-vision2040` / `uganda-vision2040:OPP01` | `visiongoal`, `/browse/visiongoal` |
| African Union Agenda 2063 | `agenda2063` | `local.subject.agenda2063` | `au-agenda2063` / `au-agenda2063:01` | `agenda2063`, `/browse/agenda2063` |

`dc.subject` remains in the SDG frontend configuration solely as a legacy display fallback. New submissions must use `local.subject.sdg`, so their values are included in the controlled SDG facet and its count. The production i18n labels for the three browse links, page headings, descriptions, and **My Workspace** are in `src/assets/i18n/en.json5`.

#### Frontend configuration and display

`goalBadges` in `config/config.yml` is the runtime source of truth. `config/config.example.yml` mirrors it for deployments, while `src/config/default-app-config.ts` supplies disabled fallbacks for all three sets. Each set defines the metadata fields, Discovery facet name, artwork directory/prefix, and allowed codes. The shared matcher accepts leading numeric SDG/Agenda codes and alpha-numeric NDP codes; only configured codes render.

The visual `/browse/sdg` grid uses the same `sdg` Discovery facet. It shows the supplied official SDG artwork and each goal's live output count. The badge rows and grid query the facet once per framework rather than once per tile.

#### Backend contract and verified state

The backend must register the three `local.subject.*` fields, expose them in the active item submission form, use the named controlled vocabularies, enable authority storage for each field, expose the three Discovery facets, and rebuild the Discovery index. The successful backend verification returned non-zero facet values for all three frameworks, including `SDG01`/`SDG03`/`SDG05`, Vision 2040 `OPP04`/`SOC02`, and Agenda 2063 `11`/`16`.

Facet searches use the authority key and the `authority` operator supplied by DSpace, for example `f.sdg=sdg:SDG01,authority`. Do not construct a free-text `equals` filter from the label when authorities are enabled.

#### Artwork and production deployment

The repository includes all 17 SDG source images. NDP and Agenda 2063 are functional without images but intentionally show their code fallback until the official files are supplied. Required lower-case source paths are:

```text
src/assets/images/sdg/sdg-01.png ... sdg-17.png                 (present)
src/assets/images/vision2040/opp01.png ... gov06.png            (add official artwork)
src/assets/images/agenda2063/agenda-01.png ... agenda-20.png    (add official artwork)
```

Build with `npm run build:prod` and deploy both `dist/browser` and `dist/server` from that same build before reloading PM2. Verify `dist/browser/assets/config.json`, `dist/browser/assets/i18n/en.json`, and the image directories. A stale browser or server distribution is the usual cause of missing labels or image files in production.

For complete configuration snippets, form/registry troubleshooting, and backend checks, use `SDG_INTEGRATION.md` and `BACKEND_GOAL_BADGES_README.md` together with this branding guide.

```text
config/config.yml
config/config.example.yml
src/config/goal-badge-config.interface.ts
src/config/app-config.interface.ts
src/config/default-app-config.ts
src/app/shared/goal-badges/goal-code-matchers.ts
src/app/shared/goal-badges/goal-badges.component.ts
src/app/shared/goal-badges/goal-badges.component.html
src/app/shared/goal-badges/goal-badges.component.scss
src/app/shared/goal-badges/sdg-browse-grid.component.ts
src/app/shared/goal-badges/sdg-browse-grid.component.html
src/app/shared/goal-badges/sdg-browse-grid.component.scss
src/app/browse-by/browse-by-taxonomy/browse-by-taxonomy.component.ts
src/themes/custom/app/browse-by/browse-by-taxonomy/
src/assets/i18n/en.json5
src/assets/images/sdg/sdg-01.png through src/assets/images/sdg/sdg-17.png
src/themes/custom/app/item-page/simple/item-page.component.html
src/themes/custom/app/item-page/simple/item-page.component.ts
src/themes/custom/app/item-page/full/full-item-page.component.html
src/themes/custom/app/item-page/full/full-item-page.component.ts
```
