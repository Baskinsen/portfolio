import { Container } from '@/components/container';
import { Kicker, SectionTitle } from '@/components/kicker';
import { ProjectCard, WideProjectCard } from '@/components/project-card';
import { ProjectTabs } from '@/components/project-tabs';
import { EDUCATION, EXPERIENCE, SERVICES, SITE, STACK } from '@/constants/site';
import { PROJECT_GROUPS } from '@/constants/projects';
import { getProjectsByKind, isFeaturedProject } from '@/lib/projects';
import type { Project, ProjectGroup, ProjectTab } from '@/types/project';

export function SelectedWork() {
  const tabs: ProjectTab[] = PROJECT_GROUPS.flatMap((group) => {
    const projects = getProjectsByKind(group.kind);
    if (projects.length === 0) return [];
    return [{ id: group.id, label: group.label, count: projects.length, panel: <ProjectGroupPanel group={group} projects={projects} /> }];
  });
  return (
    <Container as="section" id="work" className="scroll-mt-20 pt-24">
      <Kicker>selected-work</Kicker>
      <SectionTitle lead="Things I've" accent="shipped." />
      <ProjectTabs tabs={tabs} />
    </Container>
  );
}

interface ProjectGroupPanelProps {
  readonly group: ProjectGroup;
  readonly projects: readonly Project[];
}

/** One kind of work: the featured project full width, then a two-up grid. A card left over in the grid goes full width too. */
function ProjectGroupPanel({ group, projects }: ProjectGroupPanelProps) {
  const featured = projects.filter(isFeaturedProject);
  const others = projects.filter((p) => !isFeaturedProject(p));
  const wideOthers = others.length % 2 === 1 ? others.slice(-1) : [];
  const grid = others.slice(0, others.length - wideOthers.length);
  return (
    <div className="flex flex-col gap-5">
      {featured.map((project) => (
        <WideProjectCard key={project.slug} project={project} label="Featured · my own product" cta="Read the build story" />
      ))}
      {grid.length > 0 ? (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2">
          {grid.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : null}
      {wideOthers.map((project) => (
        <WideProjectCard key={project.slug} project={project} label={group.cardLabel} cta={group.cta} reverse />
      ))}
    </div>
  );
}

export function Experience() {
  return (
    <Container as="section" id="experience" className="scroll-mt-20 pt-28">
      <Kicker>experience</Kicker>
      <SectionTitle lead="Where I've" accent="worked." />
      <ol className="mt-10 space-y-4">
        {EXPERIENCE.map((job) => (
          <li
            key={job.company}
            className="reveal group grid gap-4 rounded-2xl border border-line bg-raised p-6 transition-colors duration-300 hover:border-line-strong md:grid-cols-[220px_1fr] md:gap-10"
          >
            <div className="space-y-1">
              <p className="font-mono text-xs text-faint">{job.period}</p>
              <h3 className="text-lg font-medium text-fg">{job.company}</h3>
              <p className="text-[15px] text-muted">{job.role}</p>
            </div>
            <div className="space-y-4">
              <ul className="space-y-2 text-[15px] leading-relaxed text-muted">
                {job.points.map((point) => (
                  <li key={point.slice(0, 40)} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="flex flex-wrap gap-1.5">
                {job.stack.map((item) => (
                  <li key={item} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li className="reveal grid gap-1 rounded-2xl border border-dashed border-line p-6 md:grid-cols-[220px_1fr] md:gap-10">
          <p className="font-mono text-xs text-faint">Graduated {EDUCATION.year}</p>
          <p className="text-[15px] text-muted">
            <span className="font-medium text-fg">{EDUCATION.school}</span> · {EDUCATION.degree}
          </p>
        </li>
      </ol>
    </Container>
  );
}

export function About() {
  return (
    <Container as="section" id="about" className="grid scroll-mt-20 gap-12 pt-28 lg:grid-cols-2">
      <div>
        <Kicker>about</Kicker>
        <SectionTitle lead="A little" accent="about me." />
        {/* TODO(owner): rewrite in your own words. */}
        <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            I studied computer science at Landmark University and started on the frontend: two
            years of React and Vue at Dexterpro, and now Angular at Remita, building payment and
            pension flows.
          </p>
          <p>
            Now I work across the whole product: the interface people touch, the API behind it, and
            the boring parts in between that decide whether it stays up.
          </p>
          <p>
            Cardboard is where I learn properly. I built it to understand NestJS and the Canvas API
            end to end, and it&apos;s now a product with its own npm package.
          </p>
        </div>
      </div>
      <div>
        <Kicker>stack</Kicker>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {STACK.map((group) => (
            <div key={group.label} className="reveal grid gap-2 py-4 sm:grid-cols-[120px_1fr]">
              <dt className="font-mono text-xs text-faint">{group.label}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted transition-[color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-fg"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Container>
  );
}

export function Services() {
  return (
    <Container as="section" className="pt-28">
      <Kicker>how-i-help</Kicker>
      <SectionTitle lead="What I build for" accent="clients." />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {SERVICES.map((service) => (
          <article
            key={service.title}
            className="reveal flex flex-col gap-3 rounded-2xl border border-line bg-raised p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-line-strong"
          >
            <h3 className="text-lg font-medium text-fg">{service.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted">{service.body}</p>
          </article>
        ))}
      </div>
    </Container>
  );
}

export function WorkWithMe() {
  return (
    <Container as="section" id="contact" className="scroll-mt-20 pt-28">
      <Kicker>contact</Kicker>
      <SectionTitle lead="Two ways to" accent="work with me." />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <article className="reveal flex flex-col gap-4 rounded-2xl border border-line bg-raised p-7 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-line-strong">
          <h3 className="text-xl font-medium text-fg">Hiring for a full-stack or mobile role?</h3>
          <p className="text-[15px] leading-relaxed text-muted">
            You get someone who ships the web app, the mobile app and the API behind them, and
            writes down why things were built the way they were. Open to remote roles.
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-2 font-mono text-sm">
            <a href={SITE.cvPath} className="rounded-lg border border-line-strong px-4 py-2.5 text-fg transition-[border-color,transform] hover:border-fg/40 active:scale-[0.97]">
              Download CV
            </a>
            <a href={`mailto:${SITE.email}`} className="link-draw mx-2 py-0.5 text-muted hover:text-fg">
              Email
            </a>
          </div>
        </article>
        <article className="reveal flex flex-col gap-4 rounded-2xl border border-accent/40 bg-raised p-7 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent">
          <h3 className="text-xl font-medium text-fg">Need something built?</h3>
          <p className="text-[15px] leading-relaxed text-muted">
            Book 30 minutes. You&apos;ll leave with a scoped plan either way: what gets built, how
            long it takes, and whether I&apos;m the right fit.
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-2 font-mono text-sm">
            <a
              href={SITE.bookingUrl}
              className="rounded-lg bg-accent px-4 py-2.5 font-medium text-accent-ink transition-[opacity,transform] hover:opacity-90 active:scale-[0.97]"
            >
              Book a 30-minute call
            </a>
            <a href={`mailto:${SITE.email}`} className="link-draw mx-2 py-0.5 text-muted hover:text-fg">
              or email me
            </a>
          </div>
        </article>
      </div>
    </Container>
  );
}
