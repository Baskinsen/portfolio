# Portfolio design spec

Direction: Capeo-style engineer-for-hire layout, calmer, with Victor-style project frames and a live
Cardboard demo in the hero. Decided 2026-11-30. References and project notes: `portfolio-notes.md`.

## Look

- **Mode**: dark by default (light toggle later, not v1).
- **Colour**
  - Background `#0B0B0D`, raised surface `#131317`, hairline `#23232A`
  - Text `#EDEDEF`, muted `#9A9AA3`, faint `#5E5E66`
  - One accent: Cardboard violet, lifted for dark, `oklch(0.72 0.17 292)` (~`#A78BFA`). Used for the
    cursor block, primary button, mono kickers' `$`, links on hover. Nothing else is coloured,
    except project screenshots.
- **Type**: Geist (text and headlines) and Geist Mono (kickers, tags, meta, buttons), the same pair
  as Cardboard, via `next/font`.
  - Hero headline 64–72px desktop / 40px mobile, weight 500, tight leading (1.05)
  - Section title 32px, body 17px / 1.65, meta 13px mono
- **Width**: 1120px container; prose and case-study text capped at 680px.
- **Shape**: 12px radius on cards, 8px on buttons and tags, 1px hairline borders, no shadows,
  no gradients.
- **Motion**: blinking block cursor after the headline; cards lift 2px on hover; nothing else.

## Icons, glyphs and illustration

What the references do: Capeo uses almost none (cursor block, terminal text). Victor and Cermuel
use small company logos inside sentences and an illustrated avatar. Mohan and Akoder go further:
hand-drawn arrows and notes in Caveat, sticker-style emoji (folder, star, hat), coloured stack
logos, a pixel/dither banner, a signature, a dot-matrix globe. Akinkunmi has one coloured full stop.

For this site, a small, consistent set:

- **UI icons**: Lucide, outline, 1.5px stroke, 16–18px, muted colour. Same set the Ofast apps
  use (`lucide-react-native`), so it's one family across your work.
- **Project logo chips**: 16px rounded squares inline in the bio and on cards.
  - Cardboard: `cardboard/apps/web/app/favicon.ico` (or a new mark, below)
  - The Hamper World: `finicky-hamper-studio/public/brand/logo-on-wine.png`
  - Ofast: `ofast-admin/assets/images/icon.png`
  - DexterPro: favicon from dexterproacademy.com
- **Stack logos**: Simple Icons SVGs, monochrome in muted grey, brand colour on hover. Used in
  tags and the stack table (01 Web · 02 Mobile · 03 Backend · 04 Tools).
- **Personal mark**: one custom SVG glyph used as logo, favicon and the blinking cursor's
  shape: a small card with a folded corner (nod to Cardboard), drawn in the violet accent.
- **Hand-drawn touch (two, no more)**: an SVG scribble arrow plus a Caveat note beside the demo
  ("type your name →"), and one under the Ofast phones ("both apps, real screens"). Hidden on
  mobile.
- **Texture**: a faint dot grid behind the hero demo window (the Cardboard canvas), fading out
  at the edges. No banner image, no GIFs.
- **Status pills**: tiny filled dot + mono label: `● Live`, `● In production`, `● Building`.
- **"Available for work" pill**: green dot that pulses once on load.
- **Frames**: browser chrome (three dots + URL) and phone frames drawn in SVG/CSS, not images, so
  they stay sharp and theme with the page.
- **Avatar**: needed from you: a photo, or an illustrated avatar like Victor's.
- **Not using**: emoji stickers, anime/GIF banners, globe, heatmap, signature scribble.

## Update (2026-11-30)

Hero is now minimal, in the style of victor.sanusi.dev: initials avatar, name and title, one
line about Remita, and link pills. The live Cardboard demo moved to the Cardboard case page
("Try it"). Stats, status pills, the availability pill and service durations were removed.
Phones get a bottom tab bar instead of the top header.

## Home page, top to bottom (original plan)

1. **Nav**: `~/ayooluwa` (mono) left; Work, About, Book a call (accent button) right.
2. **Hero** (two columns)
   - Left: headline (one plain sentence about what you build, ending in the cursor block), one
     proof line (e.g. "Built Cardboard, ship client sites in Lagos, and two production mobile apps
     for Ofast."), buttons **Book a call** and **Email me**.
   - Right: **live Cardboard demo**. A window with a URL bar
     `api.cardboard.ayooluwa.me/api/card/…?title=` where the title (and name) are editable inputs.
     Typing (debounced) asks the portfolio's own route for a signed URL and shows the real 1200×630
     PNG below. Caption in mono: "rendered live by Cardboard".
3. **Stat row**: only real numbers (e.g. projects shipped, apps in production, years). Drop the
   row if the numbers aren't solid.
4. **`$ selected-work`**: "Things I've shipped"
   - Cardboard: wide featured card, screenshot right, stack tags, "Read the build story →".
   - Then a 2-column grid: The Hamper World, DexterPro Academy (browser frames), Ofast Admin,
     Ofast Vendor (three-phone triptychs from `ofast-screens/`). Each card: name, one-liner,
     platform · year, stack tags, "Read the case study →".
5. **`$ how-i-work`** (optional, short): 3 cards, e.g. web apps and APIs, mobile apps, marketing
   sites with a CMS, each with typical length.
6. **`$ contact`**: "Two ways to work with me"
   - Hiring for a role? → Email / Request CV
   - Need something built? → Book a call
7. **Footer**: mono prompt line (`ayooluwa@lagos:~$ echo "let's build"`), GitHub, LinkedIn, Email,
   Lagos local time.

## Case-study page (`/work/[slug]`)

- Kicker `$ cat work/<slug>.md`
- One-line result headline (what it is plus one concrete outcome)
- Meta table: Role · Client · Platform · Year · Stack · Links (live site / App Store)
- Hero screenshot (browser frame or phone triptych)
- Sections: **Problem and constraints** → **What I built** → **Key decisions** (each: decision,
  why, trade-off) → **Screens** → **What I'd do next**
- Next project card, then the contact block.

Slugs: `cardboard`, `the-hamper-world`, `dexterpro-academy`, `ofast` (Admin and Vendor on one page).

## Cardboard demo, how it works

- Portfolio route handler (`/api/demo-card`) signs URLs server-side with `cardboard-url`
  (`CARDBOARD_API_URL`, `CARDBOARD_TEMPLATE_ID`, `CARDBOARD_SIGNING_KEY` in env).
- Inputs capped (title 60 chars, name 30), trimmed, rate-limited per IP; the template is a
  dedicated "portfolio demo" card in your Cardboard account.
- Every portfolio page's own `og:image` is built the same way.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · MDX for case studies · `cardboard-url` ·
Vercel. No database.

## Still needed before building

- Headline wording and your title
- Your role on each project (solo / team, what you owned)
- GitHub and LinkedIn URLs, which email to show, Cal.com (or similar) link for "Book a call"
- CV/résumé file, if "Request CV" should download one
- Real numbers for the stat row (or drop it)
- Any client quote from Finicky or DexterPro (optional)
