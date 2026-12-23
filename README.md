# こよみカレンダー (Project 1 — Japanese Calendar, local development phase)
Static site, plain HTML/CSS/JS, no backend, no build step. Domain not decided, NOT published/deployed/pushed.
Keyword grouping/content phase comes later (owner instruction 23 Dec 2026); only minimal Japanese UI text now.

## Run (one-click-ish)
- Easiest: open `index.html` in a browser (double-click). Everything works from file://.
- Or local server: `cd ~/workspace/new-tool-sites/calendar && python3 -m http.server 8917` then open http://127.0.0.1:8917/

## Files
- index.html — 2027年カレンダー home: year/month view, 2026–2028 nav, Sun/Mon week start, 六曜 toggle, holiday names in cells, today highlight, click date -> detail (weekday/令和/holiday/六曜 meaning/days from today), copy button, print.
- rokuyo.html — 六曜カレンダー: month grid, 6-type filter + monthly counts, original meaning cards, print.
- holidays.html — 祝日一覧: 2027 exact 17 days, 連休 grouping, next-holiday countdown, 2026–2028 switch, client-side iCal (.ics) download, print.
- monthly.html — monthly printable: A4 grid, memo lines / 六曜 / 祝日 / week-start toggles, prev/next, print/PDF.
- age.html — 年齢早見表: 2026–2028, birth year 西暦/元号/干支, age reached that year + 数え年, birth-year search highlight, responsive (no mobile h-scroll).
- assets/common.js — holiday engine (fixed dates, Happy Mondays, equinox table, 振替休日, 国民の休日), 六曜 via Intl chinese calendar (旧暦月+日)%6, shared month table, theme.
- assets/style.css — mobile-first, light/dark, A4 print stylesheet.
- screenshots/ — desktop 1280 + mobile 375 per page (+ index dark).
- TEST-REPORT.md — checklist results.

## Data accuracy
- 2027 holidays: exact 17 (16祝日 + 3/22振替休日), unit-tested against the verified list.
- 六曜 tested vs benri.com/calendar/2027.html (fetched 23 Dec 2026), 13/13 match:
  1/1仏滅 1/15先勝 2/11大安 3/21先負 4/1友引 5/5先勝 6/15先負 7/19先負 8/11仏滅 9/23赤口 10/11友引 11/23大安 12/31先負.
- Equinox dates used: 2026 3/20・9/23, 2027 3/21・9/23, 2028 3/20・9/22 (source note in footer: 内閣府/国立天文台暦要項; 2028 equinox not independently re-verified this phase).
- No 大安カレンダー page (existing site owns that keyword). Brand name こよみカレンダー is a working name only, domain later.

## Known limitations / not verified
- Footer placeholders [運営者名]/[連絡先] — owner must supply before publish.
- Real Safari / real phone not tested (headless Chromium only); clipboard copy may need https/localhost permission (button exists, fallback toast).
- Print tested via stylesheet presence only, not physical A4 print.
- Years limited to 2026–2028 by design this phase.

## Gap-complete phase (23 Dec 2026, Google/forum/competitor research)
Implemented all 10 gap groups; see TEST-REPORT.md gap checklist for source->implemented->proof.
- Downloads: Excel .xls + CSV (year/month/holidays/age, holidays+rokuyo+kichijitsu+sekki+moon columns), printable HTML annual one-sheet, monthly SVG, PDF via print dialog (honestly labelled, no fake PDF), A4 portrait/landscape + B/W + simple toggles.
- Age: before/after birthday columns, kanreki (1967-born) highlight + other longevity notes, DOB calculator (満年齢/数え年/和暦/干支/学年目安/next birthday), school entrance/graduation table, Excel.
- Rokuyo decision tools: weekend-大安 list (inside rokuyo page only, no 大安 page/title), wedding/funeral/moving guidance per type in detail + cards, plain 六曜とは explainer, 仏滅 avoidance note.
- iCal: holidays, rokuyo (365 events), 二十四節気, combined; Google/Apple import instructions in Japanese. Subscription URL pending domain/hosting (noted on page).
- Holiday planning: 2027 年間休日数 120日 (土日104+平日祝日16), 連休, 有給1日 (GW 7連休) / 2日 (max 9連休) examples computed.
- Moon: approximate moon age + 満月/新月 markers, labelled 概算.
- 吉日: 寅の日 (sexagenary, 2027-01-01=庚辰 anchor, 30 days), 天赦日 (verified 6 dates 2027), 一粒万倍日 (setsu-month algorithm, verified 60 days 2027 + Jan-Mar list vs 2 sources). Filters on rokuyo page, markers in detail.
- Print variants: 大枠メモ, prev/next mini calendars, A4縦/横, B/W, simple, 4月始まり school-year annual view.
- era.html: 西暦⇔和暦 converter (exact era-change dates) + 干支早見表, in nav.
- 二十四節気: 2027 exact table from NAO 暦要項 (fetched 23 Dec 2026: eco.mtk.nao.ac.jp/koyomi/yoko/2027/rekiyou272.html); other years approximate, labelled 概算 on page.
Sources verified this phase: NAO sekki 2027; 天赦日/一粒万倍日/寅の日 2027 lists cross-checked on kichibiyori.jp, converter.damaha-labo.site, mojimojicount.com, fortune-canvas.com (algorithm table agrees).
Not implemented / pending: iCal subscription URL (needs domain+hosting), true PDF file generation (print-to-PDF route instead, labelled), sekki exact dates for 2026/2028 (approximate, labelled), moon age is approximate by design.

## Colour + deploy (23 Dec 2026)
- Identity: deep indigo/navy "Indigo Night" (see COLOR-PLAN.md), dark default + light toggle.
- GitHub repo: https://github.com/ToolWebsite123/calendar-2027-japanese-website
- Preview (GitHub Pages): https://toolwebsite123.github.io/calendar-2027-japanese-website/
- Custom domain: not decided/bought yet.

## Fix batch (23 Dec 2026, owner go-ahead; per ANALYSIS-2026-12-23.md)
Temporary canonical/OG/sitemap base: https://calendar-2027-japanese-website.morecodetranslator.workers.dev (domain-final SEO later; update base on domain decision).
- Fixes: custom 404.html (noindex, nav back), favicon.ico + icon-192/512.png + og.png (1200x630), nav/buttons/selects/inputs min-height 44px, clean internal links (no .html hops; note: file:// double-click nav no longer resolves clean URLs — use local server/workers), _headers (CSP/security/cache; CSP allows inline scripts/styles as pages use them), 吉日 markers ON by default on home, skip-link, sitemap.xml (10 URLs), own robots.txt with Sitemap line, canonical+OG/Twitter+JSON-LD WebPage on all 10 pages, nav updated on all pages (10 items).
- Monthly variants: paper A4/A3/B5, orientation 縦/横 (dynamic @page), 1ヶ月/2ヶ月 layout, 大きな文字 large-font toggle (+ existing memo/六曜/祝日/BW/simple/mini).
- New pages: countdown.html (next holiday/連休/GW/お盆目安/年末 + share), moon.html (満月・新月 list 概算 + iCal + share), kichijitsu.html (天赦日・一粒万倍日・寅の日 filters incl. 重なる日, list, iCal; no 大安 title page), days.html (日数/○日後前/営業日計算 + share).
- PWA: manifest.webmanifest + sw.js (network-first, precache 10 pages+assets, offline fallback home) — offline reload verified in Chromium.
- Age: 厄年早見表 (数え年, men 25/42/61, women 19/33/37/61, 前厄/本厄/後厄 birth years) + 七五三対象年 (満年齢+数え年).
- Share: LINE/X buttons on index date detail, countdown, moon, days.
- 旧暦 toggle on home (Intl chinese calendar, same source as 六曜; leap month labelled 閏).
- Static subscription .ics in ics/: holidays-2027 (17), rokuyo-2027 (365), kichijitsu-2027 (89), sekki-2027 (24); subscription URL noted on holidays page (temporary workers.dev URL).
Skipped per owner scope: content/grouping, legal placeholder invention ([運営者名]/[連絡先] remain), analytics, domain-final SEO/OG per-page images (one shared og.png), 大安 page. Not verified: real Safari/phone, physical print A3/B5, LINE/X share landing (href format only), workers.dev _headers/CSP live (parent deploys).

## Unique features batch (23 Dec 2026, owner approved "g khay")
Differentiation research vs benri/happylilac/arachne/teraren/nenrei-hayami/motenashio/uic + 知恵袋/Reddit/note. Implemented:
- finder.html 日取りファインダー: purpose 結婚式/引っ越し/契約・納車・開店/お祝い, month range 2027, weekend preference (土日祝/any/平日料金重視), blackout dates, scoring 六曜+吉日（天赦日+25/一粒万倍日+15/寅の日 purpose-weighted)+土日祝, ranked top 10 with Japanese reasons, trade-off cards (best weekend / best weekday / best non-仏滅) + purpose note (仏滅 discount honesty). No 大安 title/H1/meta targeting.
- myholidays.html 会社・学校休み＋有給最適化: company/school holiday list input, weekly-off toggles, annual total, 3+ day breaks, 有給1日/2日 bridge ranking, print/CSV/iCal export of breaks.
- overlay.html マイカレンダー: localStorage-only memo/sticker(emoji)/colour per date, month view, iCal (.ics) + CSV import parsed locally (no upload), print, CSV export, clear-all. Privacy note on page.
- Share+QR: finder + myholidays encode config in URL params, copy-link button, client-side QR (vendored qrcode-generator 1.4.4 MIT by Kazuhiko Arase, assets/qrcode.min.js, no CDN), config restores from URL.
- family.html 家族カレンダー: editable names (max 5) + contenteditable cells persisted localStorage, 六曜・祝日 column, A4 landscape print.
- Nav 14 items on all 15 HTML files (incl. 404 absolute links), sitemap 14 URLs, SW cache koyomi-v3 precaches new pages + qrcode lib. Asset URLs versioned ?v=3 — bump ?v=N and SW cache name on every JS/CSS change (stale common.js caused blank finder/myholidays live, 23 Dec).
Skipped per scope: content/grouping, legal placeholders, analytics, embed/widget code, voice read-out, English/home-country overlay, milestone share card (next candidates). Not verified: real Safari/phone, physical print, QR scan with real phone camera (render verified, decode not verified), LINE/X landing.

## Redesign v4 (23 Dec 2026)
Owner feedback: structure boring, no images. Full visual redesign: hero with original inline SVG illustration (calendar/torii/sakura/moon), gradient indigo→violet→sakura identity, glass cards, 14 visual tool cards, how-it-works 3 steps, feature highlights, page hero band with icon on every tool page, logo mark, mobile hamburger menu (<=860px), micro-animations with prefers-reduced-motion, light+dark both redesigned, print stays white (hero/tool sections hidden, title kept). Assets v=4, SW cache koyomi-v4.
