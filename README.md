# BharatYogya

An independent, free government job eligibility platform for Central Government, State Government, Union Territory and public-sector recruitment in India.

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run lint
npm run test
npm run build
```

## GitHub Pages

The Vite base path is `/BharatYogya/` and the application uses `BrowserRouter` with generated static entry pages for public routes. The deployment workflow is `.github/workflows/deploy.yml`.

## Supabase

Copy `.env.example` to `.env` and set only public `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` values. Never commit a service-role key or database password.

## Verification and limitations

The directory lists recruitment pathways and discovery categories, not a live vacancy database. An entry is not treated as an open job or eligible match without a reviewed official notification. Production data must be checked against official notifications. Supabase counters and administration require secure schema policies and credentials. Automated ingestion is intentionally review-only until allowlisted official sources are implemented.

## Search Console

1. In Google Search Console, add the URL-prefix property `https://naveenkumar-rm.github.io/BharatYogya/`.
2. Add the repository-owned verification meta tag or HTML verification file before requesting verification.
3. Submit `https://naveenkumar-rm.github.io/BharatYogya/sitemap.xml`.
4. Inspect canonical public URLs and request indexing after deployment.
5. Monitor crawl errors, impressions and indexing coverage.

For Bing Webmaster Tools, add the same URL-prefix property, verify ownership, and submit the same sitemap.

Keep any existing Google/Bing ownership verification files intact when deploying.


## Release testing

Use the [release testing checklist](TEST_CHECKLIST.md) before each deployment. The 30 language choices include partial translations and explicitly labelled English fallbacks; they are not all fully translated.

## Recruitment catalogue (December 2026)

- All 28 states and 8 Union Territories, each with ten search categories plus PSC links where listed by UPSC.
- National recurring examinations and public-sector career routes; additional Tamil Nadu PSC and recruitment-board entries.
- Education tags are discovery hints only, not eligibility criteria. No invented age limits, dates or salary are displayed.
- Search directly on [Employment News](https://employmentnews.gov.in/), [NCS](https://ncs.gov.in/), [IGOD](https://igod.gov.in/sg/states), [UPSC state PSC directory](https://cms.upsc.gov.in/state-public-service-commissions/), [SSC calendar](https://ssc.gov.in/for-candidates/examination-calendar), [UPSC exams](https://www.upsc.gov.in/exam-notification/), [TNPSC planner](https://tnpsc.gov.in/DynamicPortals/AnnualPlanner/AnnualPlanner.aspx), and [IBPS](https://www.ibps.in/faq/).
- For actual open-vacancy ingestion, each notification needs a source URL, review date, closing date and post-specific eligibility criteria. Add verified records only after review; no automatic claim of exhaustive coverage.

## Production upgrade

The catalogue remains discovery-only except for **18 source-reviewed notices** (16 TNPSC post codes under 14/2026 and two UPSC exam notices). A reviewed notice confirms the advertised post and dates, not automatic final eligibility. Partial TNPSC screening checks minimum age on the official cutoff date and only shows ordinary upper age limits when the state category is supplied; exact degree, professional credentials, medical standards, amendments and concessions need manual verification.

### Daily updates
The Pages workflow runs at 07:15 IST daily and scans official source pages for candidate links, including national and state PSC portals. The generated `source-monitor.json` is displayed on the site. Failed sources are labelled; extracted links never become verified jobs or eligibility rules automatically. Review official PDFs and add validated records in `src/notices.ts` (and tests). Any extension or amendment must be checked on the original portal.

### Analytics and administrator setup (optional)
1. Create a free-tier Supabase project and execute [supabase/production.sql](supabase/production.sql).
2. Create an Auth user and explicitly insert that user ID into `bharatyogya_admins`.
3. Set repository Actions secrets `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (public anon key only; never use service-role keys).
4. Redeploy Pages. Verify admin access and that an ordinary authenticated user cannot modify reviews.
5. Counters are approximate event counts and require abuse/rate-limit protection for authoritative analytics. Without Supabase, the footer displays only on-device counts, not invented global traffic. No personal profile values are sent.

### PWA, privacy and other features
Saved jobs, document checklist progress and device metrics use browser storage; no sign-in is required. Calendar reminders are downloaded as ICS files to import in the user's calendar; the website does not send background pushes. The marksheet text helper accepts only pasted percentage text; image/PDF OCR is not included. Exported eligibility reports omit identity fields, but may contain personal screening details; store them securely. Install the PWA through the browser's app menu when supported. Once loaded online, the cached application shell works offline; source checks and official sites require connectivity. Translation additions cover English, Tamil and Hindi for the new tools; other locales remain partial or fallback and require fluent-speaker review.
