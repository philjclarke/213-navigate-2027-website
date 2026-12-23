@AGENTS.md

# Navigate website: working rules

Public marketing site for Navigate: one site with three routes in, for FE colleges, schools and councils. Next.js 16 (App Router, Cache Components), Prismic, Tailwind 4, Vercel. See [README.md](README.md) for services and setup.

**This repository is public.** Never commit secrets, `.env*` files, unapproved figures, real learner data or anything from `_reference/`.

## Source of truth

- The build brief is in `_reference/` (git-ignored). Its numbered Markdown files are the source of truth; `06-Build.md` has the content model and slice list.
- Use the brief's copy word for word. If a section needs copy the brief doesn't have, build the template with what exists and list the gap for the owner. Don't write marketing copy to fill it.
- Never invent claims, figures, endorsements, quotes, people's roles or authorship, dates or availability. A figure appears publicly only with a source and a sign-off date (the Proof Strip slice enforces this).
- No public pricing and no named competitors. Keep the separate recruitment brand out of every page, tag, demo and response.
- Demos use fictional data and say "Illustrative data". Planned features say "In development".

## Commands

```bash
npm run dev          # http://localhost:3003 (Prismic preview and slice simulator expect this port)
npm run lint
npx tsc --noEmit
npm run build
npm run test:e2e     # Playwright: layout and accessibility checks against a production build
```

Run lint, type-check and build before every commit that touches code. Run the e2e tests before asking to merge.

## Where things live

- `app/`: routes. `app/[uid]` serves `page` documents, `app/colleges|schools|councils` serve hubs, `app/insights/[uid]` serves articles, `app/brand` is the brand reference (in code, not Prismic).
- `slices/`: one folder per Prismic slice (`model.json` plus `index.tsx`). `slices/index.ts` is generated.
- `customtypes/`: Prismic type models. `prismicio-types.d.ts` is generated.
- `components/`: shared UI. `Photo.tsx` (image shapes), `styles.ts` (button and section classes), `SiteHeader`, `SiteFooter`, `NavigateLogo`, `SamplePanels` (illustrative product panels).
- `lib/get-page.ts`: cached fetches. They return `null` for a missing document, including a type with no published documents yet (Prismic answers "unexpected field"). `lib/site-nav.ts` holds types that Client Components can import.

## Design rules

- Tokens are in `app/globals.css`. Use them: `ink`, `paper`, `brand-teal` (logo and graphics only, 3.2:1), the audience colours `colleges` / `schools` / `councils`, and `status-*`.
- Accent (`bg-accent`, `text-accent`) follows the nearest `data-audience` and falls back to ink. Use it sparingly, on rules, arrows, text links and the menu. Buttons are always ink, whatever the audience (Phil's decision).
- Red, amber and green are only for labelled statuses, always with a word beside the colour.
- Type: Lexend for headings (`font-display`, applied to h1–h6), Figtree for everything else. Figtree has tabular figures; Lexend doesn't, so keep numbers that line up in Figtree. Body 18/28, captions 14/21, 65 characters per line.
- Layout: 8px spacing, 12 columns within 1280px (`max-w-7xl`), 24px gutters; 4 columns and 20px margins below 768px. Test down to 320px.
- Images: three shapes only, through `components/Photo.tsx`: landscape 3:2, portrait 4:5, interface 16:10. Empty images show a labelled placeholder with the photo brief; keep it.
- No grids of identical icons, no auto-rotating banners, no scroll capture. Transitions 160–240ms on deliberate interaction only; respect reduced motion. One exception (Phil's decision): the logo triangle that draws itself once above the home page headline (`components/TriangleRule.tsx`).
- Every interactive element has a visible focus style. One H1 per page.

## Prismic

- Every CLI command needs `--task-id` (get one with `npx prismic task-id`, one per user request) and `--user-intent`.
- Change models with the CLI or by editing `model.json`, then `npx prismic gen types` and `npx prismic gen slice-index`. Commit model files before `npx prismic push`. Never use `--force`.
- Content changes go into a release, never straight to published. Only publish when the user asks.
- Merge code to `main` before the user publishes content that depends on it. Otherwise production renders the new slices as missing.
- `/brand/slices` shows every slice and variation with published content. After changing how a slice looks, run `node scripts/slice-screenshots.mjs` against the dev server and upload the changed images with `npx prismic slice edit-variation <variation> --from-slice <slice_id> --screenshot <file>`, so the editors' slice picker matches.
- Slices get `context={{ preview }}` from every SliceZone (`lib/slice-context.ts`), so a slice can show editors what the public site hides.

## Next.js in this project

- Cache Components is on: data fetches use `"use cache"` with `cacheLife("max")` and `cacheTag(PRISMIC_CACHE_TAG)`. The publish webhook (`/api/revalidate`) expires the tag.
- Client Components can't import modules that use `next/cache`; put shared types in a separate file.
- `generateStaticParams` must return at least one entry; use a placeholder that renders not-found when a type has no documents.
- `PageProps<"/route">` types come from `npx next typegen` (run it after adding a route).

## Workflow

- Work on a branch and open a pull request. `main` deploys production; merge only when the user says so.
- Check changes in the browser at 375 and 1280px before calling them done, and say what you checked.
- Commit messages: imperative subject, a body that says why.
