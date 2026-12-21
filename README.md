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

Seeded recruitments demonstrate the platform and clearly mark criteria that are not fully verified. Production data must be checked against official notifications. Supabase counters and administration require secure schema policies and credentials. Automated ingestion is intentionally review-only until allowlisted official sources are implemented.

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
