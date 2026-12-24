import type { CSSProperties, ReactNode } from "react";
import { HOLLOWMERE_ASSETS } from "../data/hollowmere";
import { FallCanvas, ParticleCanvas } from "./hollowmere/CanvasEffects";

export type PageHeroVariant =
  | "default"
  | "editorial"
  | "bold"
  | "split"
  | "manifesto";

type SceneName = "hero" | "story" | "rites" | "night" | "finale";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  aside?: ReactNode;
  variant?: PageHeroVariant;
  /** Kept for compatibility with existing route call sites. */
  tone?: "dark" | "light";
  scene?: SceneName;
}

const SCENE_BY_VARIANT: Record<PageHeroVariant, SceneName> = {
  default: "hero",
  editorial: "story",
  bold: "night",
  split: "rites",
  manifesto: "finale",
};

const PAGE_PARTICLE_BOX = { x: 0, y: 0, w: 100, h: 100 };
const PAGE_FALL_STYLE: CSSProperties = {
  left: "74%",
  top: "0",
  width: "7%",
  height: "100%",
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  aside,
  variant = "default",
  scene,
}: PageHeroProps) {
  const image = HOLLOWMERE_ASSETS[scene ?? SCENE_BY_VARIANT[variant]];
  const artStyle = {
    "--page-image": `url('${image}')`,
  } as CSSProperties;

  return (
    <section
      aria-labelledby="page-title"
      className={`hm-internal-hero hm-internal-hero--${variant}`}
      style={artStyle}
    >
      <div className="hm-page-art" aria-hidden="true">
        <div className="hm-page-art-image" />
        <div className="hm-page-art-shade" />
        <FallCanvas
          speed={0.8}
          style={PAGE_FALL_STYLE}
          className="hm-page-fall"
        />
        <div className="hm-page-glow" />
        <ParticleCanvas
          kind="mote"
          count={38}
          box={PAGE_PARTICLE_BOX}
          className="hm-page-particles"
        />
      </div>

      <div
        className={`hm-internal-hero__inner ${aside ? "" : "hm-internal-hero__inner--wide"}`}
      >
        <div className="hm-page-heading">
          <p className="hm-kicker">{eyebrow}</p>
          <h1 id="page-title" className="hm-page-title">
            {title}
          </h1>
        </div>
        <div className="hm-page-bottom">
          <div className="hm-internal-hero__copy">
            <p className="hm-page-description">{description}</p>
            {children ? <div className="hm-page-actions">{children}</div> : null}
          </div>
          {aside ? <aside className="hm-page-aside">{aside}</aside> : null}
        </div>
      </div>
      <span className="hm-page-index" aria-hidden="true">
        {eyebrow} / StackCraft Studios
      </span>
    </section>
  );
}

export default PageHero;
