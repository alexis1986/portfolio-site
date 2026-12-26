# Portfolio Site

A bilingual (Spanish/English) portfolio site for Alexis Castellano, Solutions Architect, built with Next.js 16. It presents case studies, other projects, and a contact section, with an in-browser language toggle (Spanish is the default, statically rendered locale).

## Development

```bash
pnpm install
pnpm dev            # start the dev server at http://localhost:3000
pnpm build          # static export to ./out (output: 'export')
pnpm preview        # serve ./out at http://localhost:3000
pnpm verify:export  # check that ./out has the files S3/CloudFront serve
pnpm lint           # lint with eslint
pnpm test:e2e       # run the Playwright end-to-end suite
```

`pnpm build` produces a fully static export in `out/`. The E2E suite runs against `pnpm preview` (the same static files that get published). Set `BASE_URL` to run it against another deployment, e.g. `BASE_URL=https://alexdevvv.com pnpm exec playwright test tests/e2e/launch-readiness.spec.ts`.

## Deployment

On every push to `main`, the `deploy` job in `.github/workflows/publish.yml` builds the static export, syncs it to a private S3 bucket and invalidates the CloudFront distribution. It runs in the `production` GitHub Environment and authenticates with short-lived AWS credentials through OIDC (no static keys). The infrastructure (S3, CloudFront, ACM, DNS) lives in the `homelab-infra` repository. Deploy settings come from repository variables: `AWS_SITE_ROLE_ARN`, `AWS_SITE_BUCKET` and `AWS_SITE_DISTRIBUTION_ID`.

## Before going live

- [ ] **Set `BOOKING_URL`.** Configure the real booking link before launch.
- [ ] **Human-review the English translations.** The English copy was AI-drafted from the Spanish originals. Have a human read both side by side and correct anything that reads awkwardly or inaccurately before publishing.

## Known limitation: language toggle is client-side

The ES/EN toggle runs on the client, so the server-rendered HTML, `<title>` and meta description are always Spanish. Search engines index the Spanish version (`<html lang="es">`).
