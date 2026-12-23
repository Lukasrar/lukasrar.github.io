import { BlurWords } from "./motion";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
}

export function SectionHeading({ index, eyebrow, title }: SectionHeadingProps) {
  return (
    <div>
      <Reveal>
        <p className="flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-muted uppercase">
          <span className="spectrum-text font-semibold">{index}</span>
          <span aria-hidden="true" className="h-px w-10 bg-line" />
          {eyebrow}
        </p>
      </Reveal>
      <h2 className="mt-5 max-w-4xl text-4xl leading-[1.04] font-semibold tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl">
        <BlurWords text={title} accentWords={1} />
      </h2>
    </div>
  );
}
