import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import TiltCard from "../TiltCard";
import { CARD_EASE, cardEntranceVariants } from "../../animation/cards";
import type { TextCardData } from "./data";
import { STUDIO_NAME } from "../../constants";

function LearnMore({ title, slug }: { title: string; slug: string }) {
  return (
    <Link
      to={`/services#${slug}`}
      aria-label={`Learn more about ${title} with ${STUDIO_NAME}`}
      className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-xs text-primary sm:text-sm"
    >
      Learn more
      <ArrowRight
        aria-hidden="true"
        className="h-3.5 w-3.5 -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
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
    <TiltCard className="h-full">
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
              y: -6,
              scale: 1.01,
              boxShadow: "0 24px 60px rgba(255, 255, 255, 0.12)",
              transition: { duration: 0.25, ease: CARD_EASE },
            }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      aria-labelledby={titleId}
      className="group flex flex-col rounded-2xl border border-transparent bg-[#212121] p-5 hover:border-primary/20 sm:p-6 lg:h-[480px]"
    >
      <img
        src={data.icon}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="h-2.5 w-2.5 rounded grayscale sm:h-3 sm:w-3"
        loading="lazy"
      />

      <div className="mt-auto">
        <span className="mb-1 block text-xs text-primary/80 sm:text-sm">
          {data.number}
        </span>
        <h3
          id={titleId}
          className="mb-4 text-lg font-medium text-primary sm:text-xl md:text-2xl"
        >
          {data.title}
        </h3>

        <ul className="space-y-2.5">
          {data.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs text-primary/80 sm:text-sm"
            >
              <Check
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <LearnMore title={data.title} slug={data.slug} />
      </div>
      </motion.article>
    </TiltCard>
  );
}

export default FeatureCard;
