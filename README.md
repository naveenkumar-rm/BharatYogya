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
