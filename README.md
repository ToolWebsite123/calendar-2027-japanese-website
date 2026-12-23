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
