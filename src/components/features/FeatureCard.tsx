import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { CARD_EASE, cardEntranceVariants } from "../../animation/cards";
import type { TextCardData } from "./data";
import { CONTACT_HREF, STUDIO_NAME } from "../../constants";

function LearnMore({ title }: { title: string }) {
  return (
    <a
      href={CONTACT_HREF}
      aria-label={`Discuss ${title} with ${STUDIO_NAME}`}
      className="group inline-flex items-center gap-1.5 text-primary text-xs sm:text-sm mt-5"
    >
      Learn more
      <ArrowRight
        aria-hidden="true"
        className="w-3.5 h-3.5 -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5"
      />
    </a>
  );
}

interface FeatureCardProps {
  data: TextCardData;
  index: number;
}

export function FeatureCard({ data, index }: FeatureCardProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const titleId = `feature-title-${data.number}`;

  return (
    <motion.article
      ref={ref}
      variants={cardEntranceVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={index}
      whileHover={{
        y: -6,
        scale: 1.01,
        boxShadow: "0 24px 60px rgba(222, 219, 200, 0.08)",
        transition: { duration: 0.25, ease: CARD_EASE },
      }}
      whileTap={{ scale: 0.99 }}
      aria-labelledby={titleId}
      className="group flex flex-col rounded-2xl border border-transparent bg-[#212121] p-5 sm:p-6 lg:h-[480px] hover:border-primary/20"
    >
      <img
        src={data.icon}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded"
        loading="lazy"
      />

      <div className="mt-auto">
        <span className="block text-primary/60 text-xs sm:text-sm mb-1">
          {data.number}
        </span>
        <h3
          id={titleId}
          className="text-primary text-lg sm:text-xl md:text-2xl font-medium mb-4"
        >
          {data.title}
        </h3>

        <ul className="space-y-2.5">
          {data.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-gray-400 text-xs sm:text-sm transition-transform duration-300 group-hover:translate-x-1"
            >
              <Check
                aria-hidden="true"
                className="text-primary w-4 h-4 shrink-0 mt-0.5"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <LearnMore title={data.title} />
      </div>
    </motion.article>
  );
}

export default FeatureCard;
