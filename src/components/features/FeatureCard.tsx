import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import TiltCard from "../TiltCard";
import { CARD_EASE, cardEntranceVariants } from "../../animation/cards";
import type { TextCardData } from "./data";
import { STUDIO_NAME } from "../../constants";
import "./feature-card.css";

const CUBE_FACES = [
  { name: "front", label: "</>" },
  { name: "back", label: "{ }" },
  { name: "right", label: "=>" },
  { name: "left", label: "#" },
  { name: "top", label: "UI" },
  { name: "bottom", label: "JS" },
] as const;

function LearnMore({ title, slug }: { title: string; slug: string }) {
  return (
    <Link
      to={`/services#${slug}`}
      aria-label={`Learn more about ${title} with ${STUDIO_NAME}`}
      className="feature-card__link group/link"
    >
      Explore this service
      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none"
      />
    </Link>
  );
}

interface FeatureCardProps {
  data: TextCardData;
  index: number;
}

export function FeatureCard({ data, index }: FeatureCardProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();
  const titleId = `feature-title-${data.number}`;

  return (
    <TiltCard className="feature-card-tilt">
      <motion.article
        ref={ref}
        variants={cardEntranceVariants}
        initial={reduceMotion ? "visible" : "hidden"}
        animate={reduceMotion || inView ? "visible" : "hidden"}
        custom={index}
        whileHover={
          reduceMotion
            ? undefined
            : {
                y: -4,
                boxShadow: "0 24px 60px rgba(140, 205, 255, 0.1)",
                transition: { duration: 0.25, ease: CARD_EASE },
              }
        }
        whileTap={reduceMotion ? undefined : { scale: 0.99 }}
        aria-labelledby={titleId}
        className="feature-card group"
      >
        <div className="feature-card__inner">
          <div className="feature-card__visual" aria-hidden="true">
            <div className="feature-card__cube">
              {CUBE_FACES.map((face) => (
                <span
                  key={face.name}
                  className={`feature-card__cube-face feature-card__cube-face--${face.name}`}
                >
                  {face.label}
                </span>
              ))}
            </div>
          </div>
          <div className="feature-card__content">
            <span className="feature-card__index">{data.number}</span>
            <h3 id={titleId}>{data.title}</h3>
            <p className="feature-card__description">{data.description}</p>
            <ul className="feature-card__list">
              {data.items.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <LearnMore title={data.title} slug={data.slug} />
          </div>
        </div>
      </motion.article>
    </TiltCard>
  );
}

export default FeatureCard;
