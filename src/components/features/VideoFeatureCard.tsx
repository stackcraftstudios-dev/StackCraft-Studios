import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CARD_EASE, cardEntranceVariants } from "../../animation/cards";
import { FEATURE_VIDEO } from "./data";
import VideoControl from "../VideoControl";

interface VideoFeatureCardProps {
  index: number;
}

export function VideoFeatureCard({ index }: VideoFeatureCardProps) {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();

  return (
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
              boxShadow: "0 24px 60px rgba(222, 219, 200, 0.08)",
              transition: { duration: 0.25, ease: CARD_EASE },
            }
      }
      aria-labelledby="feature-video-title"
      className="group relative min-h-[280px] overflow-hidden rounded-2xl lg:h-[480px] lg:min-h-0"
    >
      <motion.video
        ref={videoRef}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        src={FEATURE_VIDEO}
        autoPlay={!reduceMotion}
        loop
        muted
        playsInline
        preload="metadata"
        whileHover={reduceMotion ? undefined : { scale: 1.06 }}
        transition={{ duration: 0.8, ease: CARD_EASE }}
      />
      <VideoControl
        videoRef={videoRef}
        label="feature video"
        className="absolute right-4 top-4 z-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
      />
      <div className="pointer-events-none absolute inset-0 flex items-end p-5 sm:p-6">
        <h3
          id="feature-video-title"
          className="pointer-events-auto text-lg font-medium sm:text-xl"
          style={{ color: "#E1E0CC" }}
        >
          <Link
            to="/services#business-websites"
            className="inline-flex min-h-11 items-center gap-2 text-left"
          >
            Websites built for business.
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
            />
          </Link>
        </h3>
      </div>
    </motion.article>
  );
}

export default VideoFeatureCard;
