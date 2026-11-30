# Portfolio notes

Gathered before building. Stack decided: Next.js + Tailwind, deploy on Vercel (ayooluwa.me).
Still needed: headline/title, GitHub URL, LinkedIn URL, which email to show.

## Cardboard — cardboard.ayooluwa.me
Canvas editor for Open Graph / Twitter images plus a signed render API that returns a PNG from a URL.
- Same `drawScene` code runs in the browser editor and on the server (`@napi-rs/canvas`).
- HMAC-signed card URLs; PNG cache in memory and Cloudflare R2; safe remote image fetching.
- `cardboard-url` npm package for building signed links.
- Stack: pnpm + Turborepo, Next.js 16, React 19, Tailwind, shadcn/ui, Zustand, NestJS 12, Postgres + Drizzle (Neon), Better Auth (GitHub), Vitest, Playwright, Supertest, Vercel.
- Screenshots: cardboard/docs/images/{landing,editor,templates}.png. README has a "Why I built this" story.

## DexterPro Academy — dexterproacademy.com
Tech bootcamp site (Engineering, Design, Data, Leadership, STEM for Kids).
- Role: Figma design converted to code.
- Stack: React + TypeScript, Framer Motion, Firebase (takes registrations). Vite build, Onest font.

## Finicky Multi Ventures · The Hamper World — finickymulti.com
Luxury gift-hamper catalogue for a Lagos business. Enquiry-only (no online payment).
- Collections with own pages and order forms, build-your-own basket (rules re-checked on server), corporate enquiries, WhatsApp CTA.
- Scroll-driven "assembly" animation, 3D drag-to-rotate collections, draggable gift tag.
- Stack: Next.js 16 (App Router, Cache Components), Tailwind 4, Sanity 6 with embedded Studio, Server Actions, Google Apps Script → Google Sheet + Gmail for enquiries, on-demand revalidation webhook, sitemap / structured data.

## Ofast Admin & Ofast Vendor (mobile apps only)
Delivery/marketplace platform. Admin app: users (customers, vendors, riders, customer care, admins), vendor verification, orders, support tickets, messaging, notifications, coupons, banners, categories, delivery fees, referrals, payments, performance.
Vendor app: products (add/edit, CSV/XLSX bulk upload), orders, wallet and OTP withdrawals, service onboarding with documents, consultations/services, operating hours, transactions, messaging, support.
- Stack: Expo SDK 53, React Native, TypeScript, expo-router, NativeWind (Tailwind), TanStack Query, Zustand, React Hook Form, Axios, Socket.IO (realtime chat via react-native-gifted-chat), Firebase Cloud Messaging + expo-notifications, Reanimated, Gorhom Bottom Sheet, Gifted Charts / Chart Kit, expo-secure-store, expo-print / sharing / view-shot (receipts), papaparse + xlsx, EAS Build / EAS Update (dev, preview, production channels), Jest.
- Screenshots: ofast-screens/ (captured from the iOS Simulator).

## Design references (studied 2026-11-30)
- cermuel.dev: dark #0F0F0F, Inter, ~640px single column. Avatar + name + role, first-person bio with inline logo-chip links to employers/products, Contact me + Download resume buttons, fanned project screenshots, bookmarks, experience timeline. Case pages are long write-ups with section headings and a sticky side nav (All projects / Visit project / Copy link). Floating dock (sound, bookmarks, links, contact).
- victor.sanusi.dev: dark, Inter, ~720px column. Name + role header with Work / About / Résumé nav and theme toggle. Bio with logo chips, social pills, then a 2-column Work grid with filter tabs (All / Web / Mobile / Open source). Web projects sit in browser-chrome frames, mobile in 3-phone triptychs. Footer: "Working on something?" + email + Book a call + "LAGOS · local time". Case pages: hero image, title, one-liner, platform · year, store links, Role / Client / Design / Stack table, next project card.
- akinkunmi.dev: dark #101010, Nunito, ~630px column, very minimal. Big name with coloured full stop, one-line intro, text links, "now playing", short about, projects as a plain title + one-liner list, guestbook.
- mohanx.in: the opposite end. Light white page, Poppins body with Instrument Serif italic section headings and a Caveat handwritten "HIRE ME" arrow. Social-profile hero (cover banner, round avatar, verified tick, rotating "I'm a Full Stack Developer / UI/UX Designer…" role, "Available for freelance" pill, icon row of socials, Spotify last played). Then a scrolling tech-stack marquee, project cards (screenshot, serif name, category, one-liner, stack icons, Building/Working status pill, list/grid toggle), experience timeline, GitHub heatmap, sponsors, live visitor analytics, testimonials marquee (one real client quote), blog, tools, gear/books pages, quote, big "Let's talk" footer with full sitemap. Floating bottom dock nav with dark-mode toggle. Fun, but a lot: works because he has many projects, a blog and an audience.
- akoder.xyz: light, same genre as mohanx.in (Instrument Serif italic + Caveat notes + sponsors / insights / heatmap / testimonials), but tidier. The whole page is one bordered "sheet" (~765px) on a dotted background, with hairline dividers so every section reads like a row in a spec doc. Pixel-dither banner (blue/orange) behind a pill nav (Components, Testimonials, Sponsor, GitHub stars, search, theme). Hero is just name (serif) + location chip + one bold line + one sentence. Work is a compact list grouped by year ("2026", "2025"), each row "Name — one-liner ↗". Stack as a table with mono labels ("01 Language", "02 Frontend"…). Handwritten margin notes with arrows outside the sheet ("Books I keep coming back to"). Personality comes from small objects (bookshelf, emoji, signature), not from loud colour.
- capeodev.com: dark #0A0A0B, Satoshi + JetBrains Mono, one mustard accent, wider layout (~1090px). Engineer-for-hire: huge headline "I build backends and LLM systems that don't fall over." with a blinking block cursor, a one-paragraph proof line, Book a call + Request CV. Hero right side is a terminal window showing his own product (hookdrop) working: curl → streamed webhook events → replay → 200 OK. Stat cards (6+ years, 10+ products, 20K+ readers, 3 awards). Sections open with mono kickers ("$ selected-work", "$ services", "$ writing", "$ contact"). Work: one wide featured card + 2-column grid, each with stack tags and "Read the case study →". Services with typical engagement length, writing list, then "Two ways to work with me" (hiring for a role? / need something built?). Terminal-prompt footer. Case page opens "$ cat work/hookdrop.md", one-line result headline ("49 users at launch with zero paid marketing"), role + stack, then Problem and constraints, Key decisions (each: decision, why, trade-off).
- davidezebuilofolio.vercel.app: light, Inter + Caveat + Geist Mono, floating pill nav with Download CV. Hero: three tilted polaroid photos of him (at work, at events) with handwritten captions ("me, mid-debug ^_^", "showing up @ work"), then "hey, i'm dave" in handwriting over a big statement and three coloured pill doors (01 Data, 02 Design, 03 Front-end) leading to a page per discipline. Discipline pages have a giant title, a logo marquee, projects in browser frames and an interactive "Debug to 22" code puzzle. About page: polaroid, My story (dated, personal), a pull quote, What I do cards, How I work (4 numbered principles), detailed experience timeline, skills by column, Off the clock with "a few things about me". Contact block: Email me, Copy email, Download CV, social tiles, "What I'm up to now" (/now page). He also works at Remita.
- Shared (first three): dark near-black, one narrow centred column, small calm type, first-person voice, real screenshots, email + call as the close.

## Proposed direction (revised after capeodev.com)
Capeo's structure, calmer than his, with Victor's project frames:
- Hero: plain-spoken headline + proof line + Book a call / Email. Right side is a live Cardboard demo instead of a terminal: a card URL you can edit (title, name) and the real API renders the PNG beside it.
- Short stat row only if the numbers are real.
- "$ selected-work": Cardboard as the wide featured card, then The Hamper World, DexterPro and Ofast (Admin + Vendor as phone triptychs) in a 2-column grid with stack tags.
- "Two ways to work with me": hiring for a role / need something built (Finicky and DexterPro are the proof for client work).
- Case pages: one-line result headline, Role / Client / Stack table, Problem and constraints, Key decisions, screenshots, live link, next project.

## Earlier direction (before capeodev.com)
Victor's structure with Cermuel's case-study depth:
- Home: avatar, name, role; bio with inline chips (Cardboard, The Hamper World, DexterPro, Ofast); GitHub / LinkedIn / Email / Résumé pills; Work grid (web in browser frames, Ofast as phone triptychs) with Web / Mobile filter; contact footer with Lagos time.
- Case pages: hero, one-liner, Role / Client / Stack table, 2–4 short sections (problem, what I built, hard parts), screenshots, live link, next project.
- Signature touch: every page's share image is rendered by Cardboard.
- Borrow from mohanx.in: serif italic for section headings and project names (personality without clutter), an "Available for work" pill, stack icons + a status pill (Live / In production) on each project card, a client testimonial if Finicky or DexterPro will give one, a bold "Let's talk" close, light/dark toggle. Skip the banner, marquee, sponsors, analytics and GitHub heatmap: with four projects they'd crowd the work.
