import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
}

export function SectionHeading({ index, eyebrow, title }: SectionHeadingProps) {
  return (
    <Reveal>
      <p className="font-mono text-xs tracking-[0.25em] text-muted uppercase">
        {index} — {eyebrow}
      </p>
      <h2 className="mt-5 text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </Reveal>
  );
}
