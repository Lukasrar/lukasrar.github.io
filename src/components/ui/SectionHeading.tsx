import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
}

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <Reveal>
      <p className="font-mono text-xs tracking-[0.25em] text-muted uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-5 max-w-4xl text-4xl leading-[1.04] font-semibold tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </Reveal>
  );
}
