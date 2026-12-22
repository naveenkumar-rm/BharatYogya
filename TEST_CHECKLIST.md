# BharatYogya release testing checklist

Test URL: https://naveenkumar-rm.github.io/BharatYogya/

Record date, browser, device, commit and result for each check. Leave unchecked until independently verified. Report failures with steps, expected/actual behavior and screenshots (no real personal details).

## 1. Build and deployment
- [ ] Run `npm ci`, `npm run test`, and `npm run build`; all pass.
- [ ] Latest GitHub Actions deployment succeeds; live site serves the current commit.
- [ ] Open the homepage, refresh /eligibility, /states and a job detail; no 404, blank page or asset errors.
- [ ] Browser console shows no application errors.

## 2. Navigation and accessibility
- [ ] Home, Check Eligibility, Browse Jobs and State Jobs are easy to find.
- [ ] More menu opens and each secondary route works; mobile menu closes after navigation.
- [ ] Tab through all controls; focus is visible and Enter activates buttons.
- [ ] Screen reader can identify form labels, selector, step progress and notices.
- [ ] Test browser back/forward; no duplication of SEO content.

## 3. Language
- [ ] Switch English → Tamil → Hindi → Telugu → English; translated navigation and form labels change immediately.
- [ ] Test all 30 codes: en, hi, ta, te, kn, ml, bn, mr, gu, pa, or, as, ur, sa, ne, kok, mai, mni, brx, doi, ks, sat, sd, bho, raj, mag, hne, tcy, bgc, mwr.
- [ ] Verify every translated label with fluent speakers; no incorrect/ambiguous recruitment terminology.
- [ ] Confirm partial-translation notice is visible and five English fallback options (mni, brx, ks, sat, tcy) show that limitation honestly.
- [ ] Refresh after changing language; choice persists. Navigate between pages; selection stays unchanged.
- [ ] Urdu/Sindhi change to RTL; switch back to English/Tamil and confirm LTR.
- [ ] Check local scripts on Android, iOS, Windows and Linux; no clipping or missing glyphs.
- [ ] Before advertising complete multilingual coverage, translate and review remaining pages, job descriptions, states, results/explanations, options and the five fallback locales. Official notifications may remain in their original language.

## 4. Eligibility checker
- [ ] Quick check requires DOB, qualification and state; enter sample DOB 2003-02-19, UG, Tamil Nadu; these are carried into the full form.
- [ ] Direct checker starts without a prefilled DOB/state/qualification.
- [ ] Blank required fields and future DOB prevent continuing; invalid marks or height prevent submission.
- [ ] Three steps appear; future steps cannot bypass validation; Back preserves values.
- [ ] Optional marks/height/spectacles may be left blank; results still display.
- [ ] Edit profile preserves inputs and recomputes results.
- [ ] Check all result counts and statuses; unverified seed entries never claim verified eligibility.
- [ ] Verify actual job notices individually; age cutoff, category relaxation, domicile, qualification, marks, medical criteria must match official recruitment rules.
- [ ] Do not use the checker as final eligibility or application advice.

## 5. Job directory
- [ ] Browse all 36 states/UTs; selecting a state shows only its jobs or a truthful empty state.
- [ ] Search by title or organisation, select category, clear filters and test empty results.
- [ ] Verified open/upcoming/closed filters exclude unverified listings.
- [ ] Official links work; check notification, deadline and source validity before marking verified.
- [ ] Central, PSU/banking, examination and compare pages remain accessible.
- [ ] Do not advertise comprehensive live recruitment coverage until verified data is populated.

## 6. Responsive and themes
- [ ] Test widths 320, 375, 390, 768, 1024, 1440 and 1920 px, portrait/landscape.
- [ ] No horizontal overflow; text, forms, buttons, menus and cards remain usable at 200% zoom.
- [ ] Test light/dark mode on all routes; contrast, icons and focus remain visible.
- [ ] Refresh; theme persists. Test both themes in RTL.
- [ ] Test Chrome, Firefox, Safari and Edge on actual devices when available.

## 7. Privacy, traffic and SEO
- [ ] Candidate data is not sent to analytics or stored persistently without consent.
- [ ] Footer does not invent visitor or eligibility counts; verify real counter with production backend if configured.
- [ ] Privacy, Terms and About links work; independent-platform disclaimer is visible.
- [ ] Page titles, meta descriptions, canonical URL, robots.txt and sitemap.xml are correct.
- [ ] Google Search Console verification file still loads unchanged; submit sitemap in Search Console.
- [ ] Confirm no credentials are included in built JavaScript.

## 8. Expanded catalogue
- [ ] All 36 jurisdictions show at least ten recruitment discovery categories.
- [ ] Search SSC, UPSC, RRB, IBPS, TNPSC and public-sector organisations.
- [ ] Combine location, sector, education and status filters; clear filters; show more.
- [ ] Search exact job routes and refresh detail pages directly.
- [ ] No catalogue record claims a verified opening, salary, age limit, deadline or eligible match.
- [ ] Follow official source links; independently review new notifications before marking a posting verified.
- [ ] Confirm education tags are discovery hints and unknown education entries remain visible.

## 9. Production roadmap regression tests
- [ ] Save and unsave a job; refresh; confirm saved data remains only on the device.
- [ ] Mark a document, refresh and confirm the checklist remains; check the exact official document requirements.
- [ ] Verify all 16 TNPSC post codes, published dates, vacancy counts and official source; verify two UPSC exam dates.
- [ ] Test a deadline before/open/after at IST time. Download and import an ICS reminder; no reminder for expired/unverified listings.
- [ ] Differentiate Central OBC-NCL and state BC/MBC; leave unclear categories blank; do not infer final eligibility.
- [ ] Test invalid DOB, age cutoff, and incomplete or mismatched professional qualifications. Review all special concessions independently.
- [ ] Download the eligibility report; check it does not include DOB or reservation fields as identity metadata.
- [ ] Paste percentage text and verify suggestions; no file upload or OCR claim.
- [ ] Check scan time and status for each source. Never promote discovered links automatically; use administrator review notes where configured.
- [ ] Install the PWA on Android/browser; load online, go offline and refresh. Check app updates after deployment.
- [ ] Verify new labels in English, Tamil and Hindi; check remaining partial/fallback languages are labelled honestly.
- [ ] Configure Supabase SQL and credentials, test anonymous metrics, admin allowlist and ordinary-user denial.
- [ ] Use actual mobile and desktop browsers to check layout, accessibility and theme.
