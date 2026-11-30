import Image from 'next/image';
import type { ProjectImage, ProjectShowcase } from '@/types/project';

interface BrowserFrameProps {
  readonly url: string;
  readonly image: ProjectImage;
  readonly sizes: string;
  readonly preload?: boolean;
}

export function BrowserFrame({ url, image, sizes, preload = false }: BrowserFrameProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-raised-2">
      <div className="flex items-center gap-3 border-b border-line px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="truncate font-mono text-[11px] text-faint">{url}</span>
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        preload={preload}
        className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
      />
    </div>
  );
}

interface PhoneProps {
  readonly image: ProjectImage;
  readonly sizes: string;
  readonly className?: string;
}

function Phone({ image, sizes, className = '' }: PhoneProps) {
  return (
    <div className={`overflow-hidden rounded-[18%/8.5%] border-[3px] border-line-strong bg-black ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        className="block h-auto w-full"
      />
    </div>
  );
}

interface PhoneTriptychProps {
  readonly images: readonly [ProjectImage, ProjectImage, ProjectImage];
  readonly sizes: string;
}

/** Three phones side by side, the middle one slightly raised. */
export function PhoneTriptych({ images, sizes }: PhoneTriptychProps) {
  const [left, middle, right] = images;
  return (
    <div className="flex aspect-[16/10] items-center justify-center gap-[3%] overflow-hidden rounded-xl border border-line bg-raised-2 px-[8%]">
      <Phone image={left} sizes={sizes} className="w-[27%] translate-y-[4%] transition-transform duration-500 group-hover:-rotate-3 group-hover:translate-y-[2%]" />
      <Phone image={middle} sizes={sizes} className="w-[27%] -translate-y-[4%] transition-transform duration-500 group-hover:-translate-y-[8%]" />
      <Phone image={right} sizes={sizes} className="w-[27%] translate-y-[4%] transition-transform duration-500 group-hover:rotate-3 group-hover:translate-y-[2%]" />
    </div>
  );
}

interface ShowcaseProps {
  readonly showcase: ProjectShowcase;
  readonly sizes: string;
  readonly preload?: boolean;
}

export function Showcase({ showcase, sizes, preload = false }: ShowcaseProps) {
  if (showcase.frame === 'browser') {
    return <BrowserFrame url={showcase.url} image={showcase.image} sizes={sizes} preload={preload} />;
  }
  return <PhoneTriptych images={showcase.images} sizes="(min-width: 1024px) 160px, 25vw" />;
}
