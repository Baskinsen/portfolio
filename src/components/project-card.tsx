import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Showcase } from '@/components/frames';
import { StackTags } from '@/components/pills';
import type { Project } from '@/types/project';

interface ProjectCardProps {
  readonly project: Project;
}

function CardMeta({ project }: ProjectCardProps) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2.5 text-xl font-medium text-fg">
          <Image src={project.logo} alt="" width={20} height={20} className="size-5 rounded-[5px] object-cover" />
          {project.name}
        </h3>
      </div>
      <p className="font-mono text-xs text-faint">
        {project.platform} · {project.year}
      </p>
      <p className="text-[15px] leading-relaxed text-muted">{project.oneLiner}</p>
    </>
  );
}

function ReadMore() {
  return (
    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-mono text-[13px] text-accent">
      Read the case study
      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </span>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="reveal group flex min-w-0 flex-col gap-3 rounded-2xl border border-line bg-raised p-3 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-line-strong"
    >
      <Showcase showcase={project.showcase} sizes="(min-width: 1024px) 520px, 100vw" />
      <div className="flex flex-1 flex-col gap-2 px-2 pb-2">
        <CardMeta project={project} />
        <StackTags items={project.stack} max={4} />
        <ReadMore />
      </div>
    </Link>
  );
}

interface WideProjectCardProps extends ProjectCardProps {
  readonly label: string;
  readonly cta: string;
  readonly reverse?: boolean;
}

/** Full-width card: details on one side, screenshots on the other. */
export function WideProjectCard({ project, label, cta, reverse = false }: WideProjectCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`reveal group grid grid-cols-[minmax(0,1fr)] gap-6 rounded-2xl border border-line bg-raised p-3 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-line-strong md:p-4 ${
        reverse ? 'md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]' : 'md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'
      }`}
    >
      <div className={`flex flex-col gap-3 p-2 md:p-4 ${reverse ? 'md:order-2' : ''}`}>
        <span className="font-mono text-[11px] uppercase tracking-widest text-accent">{label}</span>
        <CardMeta project={project} />
        <StackTags items={project.stack} max={6} />
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-mono text-[13px] text-accent">
          {cta}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
      <div className={reverse ? 'md:order-1' : ''}>
        <Showcase showcase={project.showcase} sizes="(min-width: 1024px) 640px, 100vw" />
      </div>
    </Link>
  );
}
