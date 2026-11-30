# Portfolio

Ayooluwa Babalola's portfolio. Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4.
Design spec: `DESIGN.md`. Research and project notes: `portfolio-notes.md`.

```bash
pnpm install
cp .env.example .env.local   # optional: enables the live Cardboard demo
pnpm dev
```

`pnpm typecheck`, `pnpm lint` and `pnpm build` should all pass before deploying.

## Where things live

- `src/constants/site.ts`: name, headline, email, links, stack, experience, services
- `src/constants/projects.ts`: every project and its case study
- `src/app/api/demo-card/route.ts`: signs Cardboard URLs for the hero demo (rate-limited)
- `public/work/…`: screenshots (Ofast personal data already blurred), `public/logos/…`

## Before going live

- [ ] Replace the PLACEHOLDER Cal.com link in `src/constants/site.ts`
- [ ] Update `public/cv.pdf`: it still lists Remita as ending 12/2025, and it shows your phone number publicly
- [ ] Review the case-study copy, roles and years in `src/constants/projects.ts`
- [ ] Rewrite the About paragraphs in your own words (`src/components/home-sections.tsx`)
- [ ] Create a blog-post style "portfolio demo" card in Cardboard and set the three
      `CARDBOARD_*` env vars on Vercel
- [ ] Add an avatar if you want one in the hero
