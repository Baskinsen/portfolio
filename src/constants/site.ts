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
  /** PLACEHOLDER: Cal.com (or similar) booking link. */
  bookingUrl: 'https://cal.com/',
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
      'Build Angular interfaces for payments, pension processing and transaction summaries, with business rules enforced in the UI.',
      'Design reusable components on the design system, dynamic payload construction for multiple payment scenarios, and async form validation.',
      'Real-time features over WebSockets (Socket.IO) with connection handling and message queuing; RxJS patterns for async data.',
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'Angular Material', 'Socket.IO'],
  },
  {
    company: 'Dexterpro Limited',
    role: 'Front End Developer',
    period: 'Mar 2023 – Mar 2025',
    location: 'Lekki, Lagos',
    points: [
      'Built the Dexter Academy site in React and Framer Motion from Figma, with Lighthouse scores of 92+ on every metric.',
      'Rebuilt the Dexter app landing page twice (Vue with a Node, MongoDB and Mailgun backend, then Nuxt with SSR and GSAP): 20% better SEO ranking, 15% lower bounce rate.',
      'Built a staff portal in React and Tailwind with secure login, document sharing and task management, plus client landing pages.',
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
