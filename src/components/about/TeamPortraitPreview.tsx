import { motion, useReducedMotion } from "framer-motion";
import TiltCard from "../TiltCard";
import { TEAM_MEMBERS } from "./data";

type TeamMember = (typeof TEAM_MEMBERS)[number];

interface TeamPortraitPreviewProps {
  member: TeamMember;
  index: number;
  /** Retained for the older, unmounted About composition. */
  tone?: "light" | "dark";
  headingLevel?: "h3" | "h4";
}

export function TeamPortraitPreview({
  member,
  index,
  headingLevel = "h4",
}: TeamPortraitPreviewProps) {
  const reduceMotion = useReducedMotion();
  const Heading = headingLevel;
  const number = String(index + 1).padStart(2, "0");

  return (
    <TiltCard className="hm-portrait-tilt">
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 32, rotateX: 8 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        whileHover={
          reduceMotion
            ? undefined
            : {
                y: -8,
                scale: 1.015,
                rotateZ: index % 2 === 0 ? -1 : 1,
              }
        }
        whileTap={reduceMotion ? undefined : { scale: 0.99 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 1000, transformStyle: "preserve-3d" }}
        className="hm-portrait-card"
      >
        <div className="hm-portrait-frame">
          <img
            src={member.image}
            alt={member.alt}
            width={member.width}
            height={member.height}
            loading="lazy"
            decoding="async"
            className="hm-portrait-image"
          />
          <div className="hm-portrait-shade" aria-hidden="true" />
          <span className="hm-portrait-number" aria-hidden="true">
            {number}
          </span>
          <div className="hm-portrait-caption">
            <p className="hm-portrait-role">{member.role}</p>
            <Heading className="hm-portrait-name">{member.name}</Heading>
          </div>
        </div>
        <div className="hm-portrait-meta">
          <span>Design + Development</span>
          <span aria-hidden="true" className="hm-serif">
            {number}
          </span>
        </div>
      </motion.article>
    </TiltCard>
  );
}

export default TeamPortraitPreview;
