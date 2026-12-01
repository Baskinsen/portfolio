import type { Education, Job, Service, SocialLink, StackGroup } from '@/types/site';

// TODO(owner): confirm every value marked PLACEHOLDER before deploying.

export const SITE = {
  name: 'Ayooluwa Babalola',
  handle: 'ayooluwa',
  title: 'Full-stack and mobile developer',
  location: 'Lekki, Lagos',
  timeZone: 'Africa/Lagos',
  url: 'https://ayooluwa.me',
  email: 'ayooluwababalola24@gmail.com',
  /** Self-hosted booking page (github.com/Baskinsen/booking). */
  bookingUrl: 'https://book.ayooluwa.me',
  cvPath: '/cv.pdf',
  copyrightYear: 2026,
} as const;

export const GITHUB_URL = 'https://github.com/Baskinsen';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/ayooluwa-babalola-6205481b3/';

export const SOCIALS: readonly SocialLink[] = [
  { label: 'GitHub', href: GITHUB_URL },
  { label: 'LinkedIn', href: LINKEDIN_URL },
  { label: 'Email', href: `mailto:${SITE.email}` },
];

export const HEADLINE = 'I build web apps, mobile apps and the APIs behind them.';

export const STACK: readonly StackGroup[] = [
  { label: '01 Web', items: ['React', 'Next.js', 'Angular', 'Vue', 'Nuxt', 'TypeScript', 'Tailwind CSS'] },
  { label: '02 Motion', items: ['Framer Motion', 'GSAP', 'Canvas 2D'] },
  { label: '03 Mobile', items: ['Expo', 'React Native', 'NativeWind', 'TanStack Query', 'Firebase'] },
  { label: '04 Backend', items: ['NestJS', 'Node.js', 'PostgreSQL', 'MongoDB', 'Socket.IO', 'RxJS'] },
  { label: '05 Infra', items: ['Vercel', 'Cloudflare R2', 'Neon', 'Sanity', 'Turborepo'] },
];

export const EXPERIENCE: readonly Job[] = [
  {
    company: 'Remita',
    role: 'Frontend Developer',
    period: 'Mar 2025 – Present',
    location: 'Lagos',
    points: [
      'Build and maintain scalable Angular apps for financial workflows: payments, pension processing and transaction summaries, accurate to the business rules.',
      'Design reusable, modular UI components on the design system, speeding up development and keeping products consistent.',
      'Integrate REST APIs with dynamic payload construction for multiple payment scenarios, and build form validation systems, including async validation.',
      'Keep async data efficient with RxJS (switchMap, debounceTime, takeUntil) and ship real-time features over WebSockets, with connection handling and message queuing.',
      'Work with backend engineers and product teams to design APIs and ship production-ready features; raise code quality through TypeScript best practices, refactoring and code reviews.',
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'Angular Material', 'SCSS', 'Socket.IO'],
  },
  {
    company: 'Dexterpro Limited',
    role: 'Front End Developer',
    period: 'Mar 2023 – Mar 2025',
    location: 'Lekki, Lagos',
    points: [
      'Owned the front end of the Dexter Academy site: React and Framer Motion from Figma, on-page SEO, and Lighthouse scores of 92+ on every metric.',
      'Led the Dexter app landing page from Figma to Vue and Vite, with a Node, MongoDB, Express and Mailgun backend for contact forms and newsletters; the revamp brought a 20% better SEO ranking and a 15% lower bounce rate.',
      'Relaunched that landing page in Nuxt for SSR and search visibility, with GSAP animation and Tailwind CSS.',
      'Built a staff portal in React and Tailwind with secure login, document sharing and task management, and an SEO-first React landing page for a client.',
    ],
    stack: ['React', 'Vue', 'Nuxt', 'Framer Motion', 'GSAP', 'Node.js'],
  },
];

export const EDUCATION: Education = {
  school: 'Landmark University',
  degree: 'BSc Computer Science',
  year: '2024',
};

export const SERVICES: readonly Service[] = [
  {
    title: 'Web apps and APIs',
    body: 'Dashboards, editors and the typed API behind them: tested, documented and fast enough that nobody waits on it.',
  },
  {
    title: 'Mobile apps',
    body: 'Expo and React Native apps for iOS and Android, with push notifications, realtime chat and over-the-air updates.',
  },
  {
    title: 'Marketing sites that rank',
    body: 'Fast, animated sites built from your Figma file, with SEO done properly and a CMS your team can edit.',
  },
];
