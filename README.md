# Navigate website

Public site for Navigate, replacing navigate.uk.com: one site with three routes in, for FE colleges, schools and councils. Next.js 16, Prismic and Vercel.

## Run locally

```bash
npm install
npm run dev
```

The dev server runs on [http://localhost:3003](http://localhost:3003), the port the Prismic preview and slice simulator are configured for. Ports 3000–3002 are used by other local projects, including the Ignite Talent site on 3002.

## Services

- **Prismic:** repository `navigate-2027`, master locale English (UK). Models live in `customtypes/` and `slices/`. Commit model changes, then push them with `npx prismic push`.
- **Vercel:** project `213-navigate-2027-website` in the `philloopdesignos-projects` team.
- **Publishing:** content changes go into a Prismic release and are published after review. A Prismic webhook calls `/api/revalidate` on production. The route refuses requests unless `PRISMIC_WEBHOOK_SECRET` is set in Vercel and matches the webhook's secret.

## Brief

The build brief lives in `_reference/`, which is kept out of git because it contains figures not yet approved for publication. The shared setup conventions come from the Ignite Talent site's `docs/setup-notes.md`.
