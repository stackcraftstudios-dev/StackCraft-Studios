import type { ReactNode } from "react";
import AmbientGlow from "./AmbientGlow";
import WordsPullUp from "./WordsPullUp";

export type PageHeroVariant =
  | "default"
  | "editorial"
  | "bold"
  | "split"
  | "manifesto";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  aside?: ReactNode;
  variant?: PageHeroVariant;
  tone?: "dark" | "light";
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  aside,
  variant = "default",
  tone = "dark",
}: PageHeroProps) {
  const isLight = tone === "light";
  const isSplit = variant === "editorial" || variant === "split";
  const isCentered = variant === "manifesto";
  const isBold = variant === "bold" || variant === "manifesto";
  const background = isLight
    ? "bg-primary text-black"
    : variant === "editorial" || variant === "split"
      ? "bg-[#101010] text-primary"
      : "bg-black text-primary";
  const mutedText = isLight ? "text-black/70" : "text-primary/80";
  const titleClass = isCentered
    ? "mx-auto max-w-5xl justify-center text-5xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-8xl"
    : isBold
      ? "max-w-6xl text-5xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-8xl"
      : "max-w-5xl text-5xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-6xl md:text-7xl";

  return (
    <section
      aria-labelledby="page-title"
      className={`relative overflow-hidden border-b px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 md:px-8 md:pb-24 md:pt-40 ${background} ${
        isLight ? "border-black/10" : "border-primary/10"
      }`}
    >
      {!isLight ? (
        <AmbientGlow className="-right-24 top-16 h-80 w-80" delay={2} />
      ) : null}
      <div
        aria-hidden="true"
        className={`bg-noise pointer-events-none absolute inset-0 ${
          isLight ? "opacity-[0.08]" : "opacity-[0.12]"
        }`}
      />
      <div
        className={`relative z-10 mx-auto max-w-7xl ${
          isSplit ? "grid gap-10 lg:grid-cols-12 lg:items-end" : ""
        }`}
      >
        <div className={isSplit ? "lg:col-span-7" : isCentered ? "text-center" : ""}>
          <p className={`mb-6 text-xs uppercase tracking-[0.24em] ${mutedText}`}>
            {eyebrow}
          </p>
          <WordsPullUp
            id="page-title"
            text={title}
            headingLevel={1}
            className={`${titleClass} ${isLight ? "text-black" : "text-primary"}`}
          />
          <p
            className={`mt-7 max-w-2xl text-base leading-relaxed sm:text-lg ${mutedText} ${
              isCentered ? "mx-auto" : ""
            }`}
          >
            {description}
          </p>
          {children ? (
            <div className={`mt-8 ${isCentered ? "flex justify-center" : ""}`}>
              {children}
            </div>
          ) : null}
        </div>
        {aside ? (
          <div className={isSplit ? "lg:col-span-5" : "mt-8"}>{aside}</div>
        ) : null}
      </div>
    </section>
  );
}

export default PageHero;
