# Navigate website

Public site for Navigate, replacing navigate.uk.com: one site with three routes in, for FE colleges, schools and councils. Next.js 16, Prismic and Vercel.

## Run locally

```bash
npm install
npm run dev
```

Before committing, run `npm run lint`, `npx tsc --noEmit` and `npm run build`. `npm run test:e2e` builds the site and runs the Playwright checks in `e2e/`: no sideways scrolling at 320, 375, 768 and 1440px, one H1, no console errors, WCAG 2.1 AA (axe), keyboard navigation, and a report of internal links to pages that don't exist yet. GitHub Actions runs all of these on every pull request. Working rules for Claude Code are in `CLAUDE.md`.

The dev server runs on [http://localhost:3003](http://localhost:3003), the port the Prismic preview and slice simulator are configured for. Ports 3000–3002 are used by other local projects, including the Ignite Talent site on 3002.

## Services

- **Prismic:** repository `navigate-2027`, master locale English (UK). Models live in `customtypes/` and `slices/`. Commit model changes, then push them with `npx prismic push`.
- **Vercel:** project `213-navigate-2027-website` in the `philloopdesignos-projects` team.
- **Publishing:** content changes go into a Prismic release and are published after review. A Prismic webhook calls `/api/revalidate` on production. The route refuses requests unless `PRISMIC_WEBHOOK_SECRET` is set in Vercel and matches the webhook's secret.
- **Enquiry email (development):** the `/book` form emails each enquiry to the team through Resend, on local and preview deployments only. Visitors get no email, and production stays in test mode (`lib/enquiry/adapter.ts`). Settings, in `.env.local` and Vercel's Preview environment, never in the repository:
  - `ENQUIRY_ADAPTER=resend` (or `sandbox`, the default, which sends nothing);
  - `RESEND_API_KEY`;
  - `ENQUIRY_TO`, comma-separated team addresses;
  - optional `ENQUIRY_FROM`. Without it, mail comes from Resend's test sender, which only delivers to the Resend account's own address; verify a domain in Resend to reach anyone else.

## Brief

The build brief lives in `_reference/`, which is kept out of git because it contains figures not yet approved for publication. The shared setup conventions come from the Ignite Talent site's `docs/setup-notes.md`.
