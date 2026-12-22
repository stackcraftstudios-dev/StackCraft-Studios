import type { ReactNode } from "react";
import AmbientGlow from "./AmbientGlow";
import WordsPullUp from "./WordsPullUp";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative overflow-hidden border-b border-primary/10 bg-black px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 md:px-8 md:pb-24 md:pt-40"
    >
      <AmbientGlow className="-right-24 top-16 h-80 w-80" delay={2} />
      <div
        aria-hidden="true"
        className="bg-noise pointer-events-none absolute inset-0 opacity-[0.12]"
      />
      <div className="relative z-10 mx-auto max-w-7xl">
        <p className="mb-6 text-xs uppercase tracking-[0.24em] text-primary/80">
          {eyebrow}
        </p>
        <WordsPullUp
          id="page-title"
          text={title}
          headingLevel={1}
          className="max-w-5xl text-5xl font-medium leading-[0.95] tracking-[-0.045em] text-primary sm:text-6xl md:text-7xl lg:text-8xl"
        />
        <p className="mt-7 max-w-2xl text-base leading-relaxed text-primary/80 sm:text-lg">
          {description}
        </p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}

export default PageHero;
