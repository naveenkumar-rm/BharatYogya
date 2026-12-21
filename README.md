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

The Vite base path is `/BharatYogya/` and the application uses `HashRouter` for route refresh compatibility. The deployment workflow is `.github/workflows/deploy.yml`.

## Supabase

Copy `.env.example` to `.env` and set only public `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` values. Never commit a service-role key or database password.

## Verification and limitations

Seeded recruitments demonstrate the platform and clearly mark criteria that are not fully verified. Production data must be checked against official notifications. Supabase counters and administration require secure schema policies and credentials. Automated ingestion is intentionally review-only until allowlisted official sources are implemented.
