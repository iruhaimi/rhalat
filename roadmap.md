# Direct market pages and contact actions

- [x] Move the six campaign pages to /usa, /schengen, /uk, /canada, /brazil and /japan with permanent redirects from /lp/* and updated canonical/sitemap URLs.
- [x] Add Apply Now beside campaign WhatsApp actions and Call Now across public pages using 0562525665, without counting calls or applications as WhatsApp ad conversions.
- [x] Verify all six pages, legacy redirects, application navigation and contact links on mobile and desktop.

# Customer experience audit

# SEO corrections

- [x] Correct content labels and sitemap; add TravelAgency, AboutPage and CollectionPage metadata without exposing private account pages.
- [x] Verify phone/desktop public pages and 55 unique sitemap URLs; mark the content and sitemap findings fixed pending rescan.
- [x] Upgrade rendering so each public page sends its own title, description and share link from the server (approved upgrade).
- [ ] Share image: pages still have no own share picture except articles with a cover photo; hosting supplies the default preview image.
- [ ] Phone app builds: the Android/iOS packaging still expects the old single-page output and must be adjusted before the next store release.
- [ ] Structured-data finding remains partial: FAQ schema is not added as an SEO-only improvement, and no unverified business image or price range is invented.
- [ ] Tourism sitemap completeness remains unverified: the existing public data access returns 401; no permissions changed for this SEO task.

- [x] Review the public customer journey in the browser and inspect reported source issues.
- [x] Fix destination search, payment recovery links, tracking number continuity, missing-image fallbacks, and pricing inconsistencies with the existing fee policy.
- [x] Verify public search → destination → application entry, tracking prefill, recovery links, and homepage images; 11 pricing/delay tests pass.
- [ ] Verify authenticated application submission, payment, and tracking readback. Blocked: no usable customer test session; needs a customer account signed in through preview. No real payment or new application was submitted during this audit.

# Email update

- [x] Survey legacy senders and preserve existing content, permissions, SMS fallback, and operational notices.
- [x] Convert senders and outcome logging; replacement functions typecheck and four email outcome tests pass; remove legacy email files from the repository only.
- [x] Deploy the new email functions; deployed confirmation and event receivers reject unauthorized requests. Publication remains the user's choice; no actual recipient email was sent during verification.

# Google Ads landing page

- [x] Replace the legacy campaign page with the uploaded Arabic brief, dedicated WhatsApp, private-agency disclosure and existing legal/contact information; available at /ads-visa and /lp/visa.
- [x] Verify campaign links, click-only tracking, desktop/mobile layout and main homepage preservation; three campaign tests pass, no browser runtime errors, build OK.
- [ ] Activate dedicated Google Ads conversion reporting. Blocked: Ads ID AW-18502036693 is installed; the conversion label is still required.

# Campaign Tag Manager update

- [x] Add GTM-TVXFHMFW to the campaign head without replacing existing Ads or consent settings.
- [x] Verify campaign loading, consent choices and iOS exclusion; eight tests and browser acceptance/restoration checks pass.
- [x] Prepared verified changes for saving and publication; deployment completion must be confirmed separately.
# Google Analytics page reporting

- [x] Link the supplied Analytics measurement ID and configure consent-first site-wide page reports without duplicate initial views or WhatsApp conversions.
- [x] Test page navigation, consent ordering and iOS exclusion; browser shows one initial Analytics request, correct queued navigation title/path, and no iOS tracking scripts. Report readback in Google Analytics is not available through the browser-tracking connection.

# Marketing review and approved SEO fixes

- [x] Correct the sitemap generator, 75 existing XML URLs, and robots directive to the primary www domain; preview validation and build pass, both approved findings recorded fixed. Publication and scanner confirmation remain pending.
- [x] Review Google Ads through the authorized connection: current policy restrictions, account spend and conversion types verified for 2026-11-24 through 2026-12-23; no campaigns or budgets changed.
- [x] Review landing-page testing and measured performance: report mobile chat overlap, slow homepage loading and blocked regional Google signal; WhatsApp browser test hit provider HTTP 429, so end-to-end chat opening remains unverified. No design or tracking change authorized.

# Continued customer-experience improvements

- [x] Keep the Skyfree launcher above campaign mobile contact bars: homepage and seven landings pass at 320/390/1280 widths; same-document return restores the original offset. Layout verified using the actual public widget/config as fixtures because Skyfree rejects localhost bootstrap (404 widget_unavailable).
- [x] Defer the widget until DOM readiness/idle time, use a cacheable URL and remove the unused nested country payload from homepage visa reads; homepage countries/contact links and startup tests pass. No published speed improvement quantified.
- [x] Run relevant tests and check build results: 20 tests pass and build OK. Google campaign goals, budgets and policy appeals remain unchanged. Actual chat-message delivery and post-publication performance still need live verification.

# Google Ads policy restriction

- [x] Read live state of all four campaigns: every restricted item carries Google's "Government documents and official services" restriction, including neutral tourism copy, the business name and logo, so the restriction follows the advertiser and destination, not the wording. Site and all landing pages return 200. No campaign changed.
- [x] Replace two homepage claims ("no middlemen", "refund guarantee") with accurate wording; build OK.
- [x] Close the Google visa-policy path without circumvention: owner confirms no government body lists the business as authorized, only a commercial licence, which Google's policy page does not accept; the out-of-scope route does not match a site that takes visa applications and payment. No duplicate visa campaign or appeal was created.
- [x] Stop wasted spend (owner instruction 2026-12-29): paused the two disapproved campaigns, the Performance Max campaign that bid on map-direction actions, and the remaining Smart campaign; read-back confirms all four non-removed campaigns are PAUSED and none is enabled to spend.
- [x] Review and close the remaining Smart campaign: 30-day evidence showed 170.86 SAR, 133 clicks, 9 calls, 2 conversations and 12 map-direction actions, with generic travel intent rather than confirmed in-scope visa enquiries. Campaign paused, not deleted; the 30 SAR daily-versus-total question is no longer needed because no replacement campaign was created.

# Facebook and Instagram campaign (Riyadh visa-file enquiries)

- [x] Recommend the platform and save the plan in Files (ads/briefs/riyadh_visa_enquiries_meta.md): goal, audience, Riyadh, Arabic, 30 SAR cap.
- [ ] Connect the Meta ad account. Blocked: the owner closed the connection card on 2026-12-29; needs them to connect when ready.
- [ ] Confirm whether the 30 SAR cap is daily or total; then creative, pixel on the WhatsApp tap, and creation approval.

# Google Search campaign: Riyadh visa office (owner-requested 2026-12-29)

- [x] Fix WhatsApp conversion label: site sent to a removed action; now uses the enabled "Whatsapp click" action's label. Needs publish.
- [x] Brief saved in Files (ads/briefs/riyadh_visa_office_search_brief_google.md): Riyadh, Arabic, 30 SAR/day, lands on the home page (owner changed 2026-12-29).
- [ ] Campaign creation held: owner paused all advertising management on 2026-12-29; no account actions until explicitly resumed.
- [x] Owner changed the ad destination to the home page; the floating WhatsApp button now reports the "Whatsapp click" conversion. Needs publish and live re-test.

# Website readiness for campaigns

- [x] Add clear application and WhatsApp actions at the top of the home page.
- [x] Remove unsupported time promises and reduce competing floating prompts.
- [x] Verify at 390/1280 widths: no horizontal overflow, correct WhatsApp number, one explicit conversion event, and application navigation. All 43 tests pass; build OK. No advertising account actions. Changes await publication.

# Website assistant (owner-requested 2026-12-29)

- [x] Replace the Skyfree chat with a first-party Arabic assistant limited to listed services; off-topic or manipulation hands off to WhatsApp. Verified at 390/1280. Needs publish.
- [ ] Per-visitor daily cap not built (no standard server limit); offer to the owner if usage grows.

# Organic social publishing (owner-requested 2026-12-29)

- [x] Telegram channel @rhaltkom: bot is a channel admin with publish rights; first post published (message 3).
- [x] Website assistant verified live on the published site: opens, answers from site data, 6-question counter, hands off to WhatsApp.
- [ ] Instagram connection: the connect card was closed by the owner on 2026-12-29, so nothing is connected; needed before any post is published there.
- [ ] X (Twitter): the available connection reads posts only and cannot publish; prepared posts open in X with one click.
- [ ] TikTok / Snapchat: no publishing connection available; the owner uploads the prepared short videos.
- [ ] Week-1 content plan: every post still awaits the owner's approval before publishing.

# Instagram ads (Riyadh, 30 SAR/day)

- [x] Connect Meta and save the existing ad account, published Page and existing pixel; billing is active.
- [ ] Link/share the active Instagram account with the selected Page/business, then inspect its identity and follower count. Waits on owner granting the missing asset access.
- [ ] Prepare Instagram-only ads to /ads-visa and show them for approval before any spend.
