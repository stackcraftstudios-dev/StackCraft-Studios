import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CARD_EASE, cardEntranceVariants } from "../../animation/cards";
import { FEATURE_VIDEO } from "./data";

interface VideoFeatureCardProps {
  index: number;
}

export function VideoFeatureCard({ index }: VideoFeatureCardProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.article
      ref={ref}
      variants={cardEntranceVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={index}
      whileHover={{
        y: -6,
        boxShadow: "0 24px 60px rgba(222, 219, 200, 0.08)",
        transition: { duration: 0.25, ease: CARD_EASE },
      }}
      aria-labelledby="feature-video-title"
      className="group relative min-h-[280px] overflow-hidden rounded-2xl lg:h-[480px] lg:min-h-0"
    >
      <motion.video
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        src={FEATURE_VIDEO}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        whileHover={{ scale: 1.06 }}
        transition={{ duration: 0.8, ease: CARD_EASE }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
      />
      <div className="absolute inset-0 flex items-end p-5 sm:p-6">
        <span
          id="feature-video-title"
          className="text-lg sm:text-xl font-medium transition-transform duration-500 group-hover:-translate-y-1"
          style={{ color: "#E1E0CC" }}
        >
          Websites built for business.
        </span>
      </div>
    </motion.article>
  );
}

export default VideoFeatureCard;
