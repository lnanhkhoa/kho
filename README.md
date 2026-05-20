# KHO

The KHO web product. Phase 1 = bootstrap.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- npm
- ESLint (Next preset)
- Deploy: GitHub Actions -> GitHub Pages (static export)

## Dev loop

```bash
npm install
npm run dev       # http://localhost:3000
npm run lint      # ESLint
npm run build     # static export -> ./out
```

## Deploy

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the
static export and publishes `./out` to GitHub Pages.

Production URL: see the latest comment on issue KHO-2 or the repo's
**Settings -> Pages** panel.

When we outgrow static hosting (need API routes, RSC streaming, DB), drop
`output: "export"` in `next.config.ts` and switch the workflow to deploy to
Vercel or Fly. That's a one-PR migration -- no code changes.
