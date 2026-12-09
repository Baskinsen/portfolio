import type { Project, ProjectGroup, ProjectImage, ProjectSlug } from '@/types/project';

// Draft case-study copy, written from the repos and live sites. TODO(owner): review wording,
// roles and years.

const web = (src: string, alt: string): ProjectImage => ({ src, alt, width: 2160, height: 1350 });
const shot = (src: string, alt: string): ProjectImage => ({ src, alt, width: 1440, height: 900 });
const phone = (src: string, alt: string): ProjectImage => ({ src, alt, width: 1206, height: 2622 });

const ADMIN = '/work/ofast/admin';
const VENDOR = '/work/ofast/vendor';

export const PROJECTS: readonly Project[] = [
  {
    slug: 'cardboard',
    name: 'Cardboard',
    logo: '/logos/cardboard.png',
    kinds: ['web', 'package'],
    oneLiner: 'Design a social card once, then render any version of it as a PNG from a URL.',
    headline: 'A canvas editor and a signed render API that share one drawing engine.',
    platform: 'Web app, API and npm package',
    year: '2026',
    role: 'Solo: product, design, frontend, backend',
    client: 'My own product',
    stack: ['Next.js', 'NestJS', 'Canvas 2D', 'PostgreSQL', 'Drizzle', 'Cloudflare R2', 'Better Auth', 'Turborepo'],
    links: [
      { label: 'Live site', href: 'https://cardboard.ayooluwa.me' },
      { label: 'npm: cardboard-url', href: 'https://www.npmjs.com/package/cardboard-url' },
      { label: 'Source', href: 'https://github.com/Baskinsen/cardboard' },
    ],
    showcase: {
      frame: 'browser',
      url: 'cardboard.ayooluwa.me',
      image: shot('/work/cardboard/landing.png', 'Cardboard landing page with the card canvas hero'),
    },
    sections: [
      {
        heading: 'Problem and constraints',
        paragraphs: [
          'Every blog post, docs page and launch deserves a good social image, but making one means opening a design tool, duplicating last week’s file, retyping a title and exporting a PNG, every time.',
          'I wanted to design the card once and have each page fill in its own title from a URL, the way the rest of a site is generated. The image in the editor had to be exactly the image the API returns, and nobody should be able to put their own words on someone else’s design.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [
          'A canvas editor with text, shapes, images and gradients, snapping, undo and redo, and typing directly on the canvas. Any text or image layer can be marked as a field that changes per page.',
          'A NestJS render API: GET /api/card/:id returns a 1200×630 PNG, signed with the template owner’s key, cached in memory and in Cloudflare R2. And cardboard-url, a small npm package that builds signed links from your own server.',
        ],
      },
    ],
    decisions: [
      {
        decision: 'One drawScene function for the browser and the server',
        why: 'The editor draws with the Canvas 2D API and the API draws with @napi-rs/canvas, both through the same shared package, so what you design is pixel-for-pixel what gets served.',
        tradeOff: 'Fonts have to be bundled and loaded identically on both sides, and text layout is my own code rather than the browser’s.',
      },
      {
        decision: 'HMAC-signed URLs instead of API keys in the query string',
        why: 'Card URLs end up in public meta tags. A signature over template, version and fields means the link works for anyone but can’t be edited to say something else.',
        tradeOff: 'Links must be built server-side, which is why the cardboard-url package exists.',
      },
      {
        decision: 'Cache by content hash in memory, then R2',
        why: 'The same template, version and fields always hash to the same key, so repeat requests from social crawlers never re-render.',
        tradeOff: 'Editing a template bumps its version, so old URLs render the old design until pages are rebuilt.',
      },
    ],
    screens: [
      { caption: 'The editor: layers, fields and live preview', showcase: { frame: 'browser', url: 'cardboard.ayooluwa.me/editor', image: shot('/work/cardboard/editor.png', 'Cardboard editor with a card open') } },
      { caption: 'Starter templates', showcase: { frame: 'browser', url: 'cardboard.ayooluwa.me/templates', image: shot('/work/cardboard/templates.png', 'Cardboard templates page') } },
    ],
    next: ['Team workspaces', 'A Figma import for existing card designs'],
  },
  {
    slug: 'codetrail',
    name: 'Codetrail',
    logo: '/logos/codetrail.png',
    kinds: ['web'],
    oneLiner: 'Paste JavaScript, TypeScript or Python and read it as flowcharts, call graphs and type graphs you can tidy by hand.',
    headline: 'A code editor that draws charts of your code, with its own layout engine and one scene for canvas and SVG.',
    platform: 'Web app and docs',
    year: '2026',
    role: 'Solo: product, design, parsing, layout, frontend',
    client: 'My own product',
    stack: ['TypeScript', 'React', 'Tree-sitter', 'CodeMirror', 'Canvas 2D', 'IndexedDB', 'Zod', 'Cloudflare Workers', 'Playwright'],
    links: [
      { label: 'Live app', href: 'https://codetrail.ayooluwa.me' },
      { label: 'Docs', href: 'https://codetrail.ayooluwa.me/docs/' },
    ],
    showcase: {
      frame: 'browser',
      url: 'codetrail.ayooluwa.me',
      image: shot('/work/codetrail/call-graph.png', 'Codetrail with a TypeScript file on the left and its call graph on the right'),
    },
    sections: [
      {
        heading: 'Problem and constraints',
        paragraphs: [
          'Reading code means rebuilding its shape in your head: which function calls which, where a function branches, loops and gives up early. A hand-drawn diagram helps in a code review, a design doc or a lesson, but it goes stale the moment the code changes.',
          'I wanted the chart to come from the code itself. The constraints: pasted code is parsed and never run, the same code always gives the same chart, a half-typed line can’t blank the screen, and moving a box on the chart must never rewrite the code.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [
          'A split editor with JavaScript, TypeScript or Python on the left and a chart on the right that redraws as you type. Each function gets a flowchart, with loops, switch and try/catch drawn as nested regions. Each file gets a call graph, with recursion shown as a self-loop, and TypeScript files also get a type graph of interfaces, classes and enums. Pointing at a box highlights its code, and clicking a line selects its box.',
          'You can drag, rename and recolour boxes; those edits are saved with the diagram and follow their boxes as the code changes. Diagrams save to IndexedDB with a gallery, export to PNG and SVG, and share through a short link backed by a small Cloudflare Worker. There’s a docs page too, whose figures are drawn by Codetrail’s own renderer.',
        ],
      },
    ],
    decisions: [
      {
        decision: 'One shared statement tree for three languages',
        why: 'Tree-sitter parses JavaScript, TypeScript and Python, and each language maps its syntax into the same statement tree. The flowchart rules are written once, and every chart works the same in all three.',
        tradeOff: 'All TypeScript goes through the tsx grammar so pasted React parses, which means old-style <T>value casts don’t.',
      },
      {
        decision: 'Chart edits live beside the code, keyed by node ID',
        why: 'The code stays the source of truth, so the same code and the same edits always give the same chart. A box’s ID is its place in the code, like login/for[1]/if[0], so an edit stays on its box while you keep typing.',
        tradeOff: 'If a box disappears its edit stops applying and a notice offers to remove it, and it applies again if the code brings the box back.',
      },
      {
        decision: 'One scene, painted twice',
        why: 'The renderer builds a list of shapes, paths and text once, and two small painters draw it on canvas and as an SVG string, so an export looks like the screen and both run in Node for tests.',
        tradeOff: 'Text is measured with plain maths on one bundled monospace font, so wide characters such as emoji count as two and boxes come out slightly roomy.',
      },
    ],
    screens: [
      { caption: 'A flowchart: if, for, switch and try/catch drawn as nested regions', showcase: { frame: 'browser', url: 'codetrail.ayooluwa.me', image: shot('/work/codetrail/flowchart.png', 'Codetrail flowchart of a checkout function with loop, switch and try regions') } },
      { caption: 'A type graph, with the chart key open', showcase: { frame: 'browser', url: 'codetrail.ayooluwa.me', image: shot('/work/codetrail/type-graph.png', 'Codetrail type graph with the chart key open') } },
      { caption: 'The docs, with figures drawn by Codetrail’s own renderer', showcase: { frame: 'browser', url: 'codetrail.ayooluwa.me/docs', image: shot('/work/codetrail/docs.png', 'Codetrail docs page showing a call graph example') } },
    ],
    next: ['Writing chart edits back into the code', 'Languages beyond JavaScript, TypeScript and Python'],
  },
  {
    slug: 'tidyslot',
    name: 'Tidyslot',
    logo: '/logos/tidyslot.png',
    kinds: ['package'],
    oneLiner: 'Self-hosted booking for your own site: a React widget and route handlers on your Google Calendar.',
    headline: 'An open-source Cal.com alternative that books straight onto your Google Calendar.',
    platform: 'npm package, landing page and booking app',
    year: '2026',
    role: 'Solo: product, design, library, docs',
    client: 'My own product (MIT)',
    stack: ['TypeScript', 'React', 'Next.js', 'Google Calendar API', 'Upstash Redis', 'Zod', 'Tailwind CSS', 'Vitest', 'tsup'],
    links: [
      { label: 'Live demo', href: 'https://tidyslot.ayooluwa.me' },
      { label: 'npm: tidyslot', href: 'https://www.npmjs.com/package/tidyslot' },
      { label: 'Source', href: 'https://github.com/Baskinsen/tidyslot' },
      { label: 'Book a call with me', href: 'https://book.ayooluwa.me' },
    ],
    showcase: {
      frame: 'browser',
      url: 'tidyslot.ayooluwa.me',
      image: shot('/work/tidyslot/landing.png', 'Tidyslot landing page: booking for your own site, on your own calendar'),
    },
    sections: [
      {
        heading: 'Problem and constraints',
        paragraphs: [
          'I needed a “Book a call” button for this portfolio. Hosted schedulers work, but they send visitors to someone else’s page and brand, and I only needed one thing: show my free times and put the call on my calendar.',
          'The constraints: visitors pick times in their own time zone, two people can never grab the same slot, there’s no database to run, and the widget can drop into any React site without its styles leaking out.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [
          'tidyslot on npm: server handlers built on Web Request and Response (Next.js, Remix, Hono), and a BookingWidget for React 18 and 19. Free times come from Google Calendar free/busy; a booking creates the event with a Google Meet link, Google emails the invite, and the host gets a heads-up from their own Gmail.',
          'Around it: an Add to calendar (.ics) link for Apple Calendar, a CLI that gets the Google refresh token in one step, a landing page with a sandboxed live demo, and book.ayooluwa.me, my own booking page, which installs the package from npm like anyone else would.',
        ],
      },
    ],
    decisions: [
      {
        decision: 'Your calendar is the database',
        why: 'Every booking is a Google Calendar event, so there are no tables to migrate or back up, and cancelling in Google frees the time.',
        tradeOff: 'It’s Google-only for now, and each request for free times calls Google.',
      },
      {
        decision: 'Claim 5-minute blocks with Redis SET NX before booking',
        why: 'Only one of two simultaneous requests can win a slot; the server then re-checks free/busy to catch anything booked elsewhere.',
        tradeOff: 'It needs a small Redis (Upstash’s free tier is enough), with an in-memory store for local development.',
      },
      {
        decision: 'Prefixed classes, no global reset, container queries',
        why: 'The widget can’t restyle the page it sits on, fits whatever space it’s given and is rethemed with a handful of CSS variables.',
        tradeOff: 'Sites bring the stylesheet as a separate import rather than inheriting their own styles.',
      },
    ],
    screens: [
      { caption: 'The live demo: the real widget and API on a pretend calendar', showcase: { frame: 'browser', url: 'tidyslot.ayooluwa.me/#demo', image: shot('/work/tidyslot/demo.png', 'Tidyslot demo widget with a month calendar and free times') } },
      { caption: 'In use: my own booking page, installed from npm', showcase: { frame: 'browser', url: 'book.ayooluwa.me', image: shot('/work/tidyslot/booking.png', 'book.ayooluwa.me booking page built with Tidyslot') } },
    ],
    next: ['Outlook and CalDAV calendars', 'Reschedule and cancel links in the confirmation email'],
  },
  {
    slug: 'the-hamper-world',
    name: 'The Hamper World',
    logo: '/logos/hamper-world.png',
    kinds: ['web'],
    oneLiner: 'A luxury gift-hamper catalogue for a Lagos business, edited by the owners and built around enquiries.',
    headline: 'A catalogue the owners run themselves, where every enquiry lands in their own Google Sheet.',
    platform: 'Website and CMS',
    year: '2026',
    role: 'Design and development',
    client: 'Finicky Multi Ventures',
    stack: ['Next.js', 'Sanity', 'Tailwind CSS', 'Server Actions', 'Google Apps Script', 'Vercel'],
    links: [{ label: 'Live site', href: 'https://finickymulti.com' }],
    showcase: {
      frame: 'browser',
      url: 'finickymulti.com',
      image: web('/work/hamper-world/home.png', 'The Hamper World home page with a 3D hamper basket'),
    },
    sections: [
      {
        heading: 'Problem and constraints',
        paragraphs: [
          'Finicky Multi Ventures sells premium hampers under The Hamper World. Prices, availability and delivery are confirmed by hand, so nothing could be sold or paid for online: the site’s job is to turn interest into a clear enquiry.',
          'The owners needed to change collections, items and photos without a developer, and to receive enquiries somewhere they already work, with no extra subscriptions.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [
          'Fixed collections with their own pages and order forms, a build-your-own hamper picker, corporate enquiries and WhatsApp links. A scroll-driven “assembly” animation fills the basket as you read, and collections without a photo get a 3D drag-to-rotate view.',
          'Sanity Studio is embedded at /studio for the owners. Enquiries go through Server Actions to a Google Apps Script web app that adds a row to their private Google Sheet and emails them a copy with reply-to set to the customer.',
        ],
      },
    ],
    decisions: [
      {
        decision: 'Google Sheet and Gmail instead of a database and email service',
        why: 'Free, no domain needed, and it’s where the business already tracks orders. The site sends column names with each enquiry, so a new form field adds a column without touching the script.',
        tradeOff: 'Gmail caps notifications at about 100 a day, so emails are queued and sent by a one-minute trigger.',
      },
      {
        decision: 'Re-check every hamper pick on the server',
        why: 'Package rules (what can go in which hamper) are enforced in the Server Action, not just in the UI, so a tampered request can’t produce an impossible order.',
        tradeOff: 'The rules live in two places, the picker and the action, and have to stay in sync.',
      },
      {
        decision: 'Placeholder content that Sanity overrides',
        why: 'The site ran fully before the owners had photographed anything; anything still empty in Sanity falls back to bundled placeholders.',
        tradeOff: 'A seed script and a placeholders checklist had to be maintained until launch.',
      },
    ],
    screens: [
      { caption: 'Collections with starting prices', showcase: { frame: 'browser', url: 'finickymulti.com/collections', image: web('/work/hamper-world/collections.png', 'Hamper collections page') } },
      { caption: 'Build your own hamper', showcase: { frame: 'browser', url: 'finickymulti.com/build', image: web('/work/hamper-world/build.png', 'Build your own hamper picker') } },
      { caption: 'Corporate gifting', showcase: { frame: 'browser', url: 'finickymulti.com/corporate', image: web('/work/hamper-world/corporate.png', 'Corporate gifting page') } },
    ],
    next: ['Open the build-your-own picker once the item list is approved', 'Online payment if the business wants it'],
  },
  {
    slug: 'dexterpro-academy',
    name: 'DexterPro Academy',
    logo: '/logos/dexterpro.png',
    kinds: ['web'],
    oneLiner: 'A bootcamp site built pixel-for-pixel from Figma, scoring 92+ on every Lighthouse metric.',
    headline: 'A Figma design turned into a fast, animated site that ranks and signs up students.',
    platform: 'Website',
    year: '2023–2025',
    role: 'Sole frontend developer',
    client: 'Dexterpro Limited (my employer)',
    stack: ['React', 'TypeScript', 'Framer Motion', 'Firebase', 'Vite'],
    links: [{ label: 'Live site', href: 'https://www.dexterproacademy.com' }],
    showcase: {
      frame: 'browser',
      url: 'dexterproacademy.com',
      image: web('/work/dexterpro/home.png', 'DexterPro Academy home page'),
    },
    sections: [
      {
        heading: 'Problem and constraints',
        paragraphs: [
          'DexterPro runs bootcamps in engineering, design, data, leadership and STEM for kids. The design team had a finished Figma file; the site had to match it exactly, rank in search, stay fast on mid-range phones, and let students register.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [
          'I owned the whole frontend: a React and TypeScript site matched to the Figma file, Framer Motion for transitions and section animations, bootcamp and course pages, and registration forms that save to Firebase.',
          'On-page SEO was part of the build, not an afterthought: meta tags, crawlable content, robots.txt and page speed. Every Lighthouse metric stayed at 92 or above.',
        ],
      },
    ],
    decisions: [
      {
        decision: 'Firebase for registrations',
        why: 'The academy needed sign-ups stored and viewable without running a backend of their own.',
        tradeOff: 'Validation and security rules live in Firebase rather than in a server I control.',
      },
      {
        decision: 'Animate with Framer Motion, but keep Lighthouse above 92',
        why: 'The design leaned on motion, and the site still had to load fast and rank. Animations run on transform and opacity only, and content renders before anything moves.',
        tradeOff: 'Some of the more elaborate transitions in the Figma file were simplified to keep the scores.',
      },
    ],
    screens: [
      { caption: 'Bootcamps', showcase: { frame: 'browser', url: 'dexterproacademy.com', image: web('/work/dexterpro/bootcamps.png', 'DexterPro bootcamps section') } },
      { caption: 'Trending courses', showcase: { frame: 'browser', url: 'dexterproacademy.com', image: web('/work/dexterpro/courses.png', 'DexterPro trending courses section') } },
    ],
    next: [],
  },
  {
    slug: 'ofast',
    name: 'Ofast Admin and Vendor',
    logo: '/logos/ofast-mark.png',
    kinds: ['mobile'],
    oneLiner: 'Two multi-tenant React Native apps that run a delivery marketplace: one for the team, one for vendors.',
    headline: 'The admin and vendor apps behind a food, pharmacy and courier marketplace.',
    platform: 'iOS and Android',
    year: '2025–2026',
    role: 'Mobile developer, both apps',
    client: 'Ofast',
    stack: ['Expo', 'React Native', 'TypeScript', 'Firebase', 'NativeWind', 'TanStack Query', 'Zustand', 'Socket.IO', 'EAS'],
    links: [],
    showcase: {
      frame: 'phones',
      images: [
        phone(`${ADMIN}/02-dashboard.png`, 'Ofast Admin dashboard'),
        phone(`${VENDOR}/02-dashboard-stats.png`, 'Ofast Vendor weekly orders chart'),
        phone(`${VENDOR}/03-products.png`, 'Ofast Vendor products list'),
      ],
    },
    sections: [
      {
        heading: 'Problem and constraints',
        paragraphs: [
          'Ofast connects customers with restaurants, pharmacies and couriers. The operations team and the vendors both needed to run their side of it from a phone, with orders, chat and payouts updating in real time.',
        ],
      },
      {
        heading: 'What I built',
        paragraphs: [
          'Ofast Admin: one multi-tenant control app with role-based access that combines admin and customer support. A ticketing system connects the customer, rider and vendor apps, with escalation workflows. It also covers vendor verification with document review, orders, a live chat queue, coupons, banners, categories, delivery fees, referrals and payments.',
          'Ofast Vendor: a multi-tenant app where vendors manage products (add, edit and CSV/XLSX bulk upload) and watch real-time analytics, plus orders, wallet and OTP-confirmed withdrawals, service onboarding with documents, operating hours and support chat.',
        ],
      },
    ],
    decisions: [
      {
        decision: 'Expo with EAS Build and EAS Update channels',
        why: 'Development, preview and production channels let the team test builds internally and ship JavaScript fixes without a store review.',
        tradeOff: 'Native changes (push, document pickers) still need a full rebuild, so the two kinds of change have to be planned separately.',
      },
      {
        decision: 'TanStack Query for server state, Zustand for the rest',
        why: 'Orders, users and products are cached and refetched by the query layer; only UI and notification state lives in small Zustand stores.',
        tradeOff: 'Socket.IO events have to invalidate the right queries, or the screens drift from the server.',
      },
    ],
    screens: [
      {
        caption: 'Ofast Admin: orders, users and the support queue',
        showcase: {
          frame: 'phones',
          images: [
            phone(`${ADMIN}/03-orders.png`, 'Admin orders list'),
            phone(`${ADMIN}/06-users.png`, 'Admin vendor management'),
            phone(`${ADMIN}/08-messages.png`, 'Admin conversation queue'),
          ],
        },
      },
      {
        caption: 'Ofast Vendor: dashboard, bulk upload and metrics',
        showcase: {
          frame: 'phones',
          images: [
            phone(`${VENDOR}/01-dashboard.png`, 'Vendor dashboard'),
            phone(`${VENDOR}/04-bulk-upload.png`, 'Vendor bulk product upload'),
            phone(`${VENDOR}/07-performance.png`, 'Vendor performance metrics'),
          ],
        },
      },
    ],
    next: [],
  },
];

export const FEATURED_SLUG: ProjectSlug = 'cardboard';

/** Home-page groups, in display order. */
export const PROJECT_GROUPS: readonly ProjectGroup[] = [
  { kind: 'web', id: 'web', label: 'Web', cardLabel: 'Web', cta: 'Read the case study' },
  { kind: 'mobile', id: 'mobile', label: 'Mobile', cardLabel: 'Mobile · two apps', cta: 'Read the case study' },
  { kind: 'package', id: 'packages', label: 'Open-source packages', cardLabel: 'Open source · on npm', cta: 'Read the build story' },
];
