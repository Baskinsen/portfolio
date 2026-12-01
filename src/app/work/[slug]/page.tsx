import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CardboardDemo } from '@/components/cardboard-demo';
import { Container } from '@/components/container';
import { Showcase } from '@/components/frames';
import { WorkWithMe } from '@/components/home-sections';
import { StackTags } from '@/components/pills';
import { PROJECTS } from '@/constants/projects';
import { pageMetadata } from '@/lib/metadata';
import { getNextProject, getProject, isProjectSlug } from '@/lib/projects';
import type { Project } from '@/types/project';

export function generateStaticParams(): { slug: string }[] {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

async function loadProject(params: PageProps<'/work/[slug]'>['params']): Promise<Project> {
  const { slug } = await params;
  if (!isProjectSlug(slug)) notFound();
  return getProject(slug);
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const project = await loadProject(params);
  return pageMetadata({
    title: project.name,
    description: project.oneLiner,
    path: `/work/${project.slug}`,
    image: { cardTitle: project.name },
    type: 'article',
  });
}

function MetaTable({ project }: { readonly project: Project }) {
  const rows: readonly [string, React.ReactNode][] = [
    ['Role', project.role],
    ['Client', project.client],
    ['Platform', `${project.platform} · ${project.year}`],
    ['Stack', <StackTags key="stack" items={project.stack} />],
  ];
  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-1 py-3 sm:grid-cols-[120px_1fr]">
          <dt className="font-mono text-xs text-faint sm:pt-0.5">{label}</dt>
          <dd className="text-[15px] text-fg">{value}</dd>
        </div>
      ))}
      {project.links.length > 0 ? (
        <div className="grid gap-1 py-3 sm:grid-cols-[120px_1fr]">
          <dt className="font-mono text-xs text-faint sm:pt-0.5">Links</dt>
          <dd className="flex flex-wrap gap-x-5 gap-y-1">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} className="inline-flex items-center gap-1 text-[15px] text-fg hover:text-accent">
                {link.label}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            ))}
          </dd>
        </div>
      ) : null}
    </dl>
  );
}

function Prose({ heading, children }: { readonly heading: string; readonly children: React.ReactNode }) {
  return (
    <section className="reveal space-y-4">
      <h2 className="text-2xl font-medium tracking-tight text-fg">{heading}</h2>
      {children}
    </section>
  );
}

function CaseStudySkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 pt-10 sm:px-8 md:pt-28" aria-busy>
      <div className="h-4 w-20 rounded bg-raised" />
      <div className="mt-10 h-12 max-w-2xl rounded bg-raised" />
      <div className="mt-12 aspect-[16/10] rounded-xl bg-raised" />
    </div>
  );
}

// Next.js requires pages to be default exports.
export default function CaseStudyPage({ params }: PageProps<'/work/[slug]'>) {
  return (
    <Suspense fallback={<CaseStudySkeleton />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

async function CaseStudy({ params }: { readonly params: PageProps<'/work/[slug]'>['params'] }) {
  const project = await loadProject(params);
  const next = getNextProject(project.slug);

  return (
    <>
      <Container as="article" className="pt-10 md:pt-28">
        <Link href="/#work" className="group inline-flex items-center gap-1.5 font-mono text-[13px] text-muted transition-colors hover:text-fg">
          <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
          All work
        </Link>

        <header className="mt-10 max-w-3xl animate-rise space-y-5">
          <p className="font-mono text-[13px] text-muted">
            <span className="text-accent">$</span> cat work/{project.slug}.md
          </p>
          <div className="flex items-center gap-3">
            <Image src={project.logo} alt="" width={28} height={28} className="size-7 rounded-md object-cover" />
            <span className="text-lg font-medium text-fg">{project.name}</span>
          </div>
          <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-fg sm:text-5xl">{project.headline}</h1>
        </header>

        <div className="mt-12">
          <Showcase showcase={project.showcase} sizes="(min-width: 1120px) 1056px, 100vw" preload />
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_300px]">
          <div className="max-w-[680px] space-y-14 text-[17px] leading-[1.7] text-muted">
            {project.sections.map((section) => (
              <Prose key={section.heading} heading={section.heading}>
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </Prose>
            ))}

            {project.slug === 'cardboard' ? (
              <Prose heading="Try it">
                <p>
                  Type a title and a name. This page signs a Cardboard URL on its own server and the
                  real API renders the card.
                </p>
                <div className="pt-16 text-base">
                  <CardboardDemo />
                </div>
              </Prose>
            ) : null}

            {project.decisions.length > 0 ? (
              <Prose heading="Key decisions">
                <ol className="space-y-5">
                  {project.decisions.map((d, i) => (
                    <li key={d.decision} className="reveal rounded-xl border border-line bg-raised p-5 transition-colors duration-300 hover:border-line-strong">
                      <p className="font-mono text-xs text-faint">Decision {String(i + 1).padStart(2, '0')}</p>
                      <h3 className="mt-1 text-lg font-medium text-fg">{d.decision}</h3>
                      <p className="mt-2 text-[15px]">
                        <span className="text-fg">Why: </span>
                        {d.why}
                      </p>
                      <p className="mt-2 text-[15px]">
                        <span className="text-fg">Trade-off: </span>
                        {d.tradeOff}
                      </p>
                    </li>
                  ))}
                </ol>
              </Prose>
            ) : null}

            {project.next.length > 0 ? (
              <Prose heading="What I'd do next">
                <ul className="list-disc space-y-1 pl-5">
                  {project.next.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Prose>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <MetaTable project={project} />
          </aside>
        </div>

        {project.screens.length > 0 ? (
          <section className="mt-20 space-y-10">
            <h2 className="text-2xl font-medium tracking-tight text-fg">Screens</h2>
            {project.screens.map((group) => (
              <figure key={group.caption} className="reveal group space-y-3">
                <Showcase showcase={group.showcase} sizes="(min-width: 1120px) 1056px, 100vw" />
                <figcaption className="font-mono text-xs text-faint">{group.caption}</figcaption>
              </figure>
            ))}
          </section>
        ) : null}

        <Link
          href={`/work/${next.slug}`}
          className="reveal group mt-20 flex items-center justify-between gap-6 rounded-2xl border border-line bg-raised p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-line-strong"
        >
          <div>
            <p className="font-mono text-xs text-faint">Next project</p>
            <p className="mt-1 text-2xl font-medium text-fg">{next.name}</p>
            <p className="mt-1 text-[15px] text-muted">{next.oneLiner}</p>
          </div>
          <ArrowRight className="size-6 shrink-0 text-accent transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </Container>
      <WorkWithMe />
    </>
  );
}
