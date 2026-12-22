import { motion, useReducedMotion } from "framer-motion";
import TiltCard from "../TiltCard";
import { TEAM_MEMBERS } from "./data";

type TeamMember = (typeof TEAM_MEMBERS)[number];

interface TeamPortraitPreviewProps {
  member: TeamMember;
  index: number;
  tone?: "light" | "dark";
  headingLevel?: "h3" | "h4";
}

export function TeamPortraitPreview({
  member,
  index,
  tone = "dark",
  headingLevel = "h4",
}: TeamPortraitPreviewProps) {
  const reduceMotion = useReducedMotion();
  const isLight = tone === "light";
  const Heading = headingLevel;

  return (
    <TiltCard className="w-32 sm:w-36">
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        whileHover={
          reduceMotion
            ? undefined
            : {
                y: -7,
                scale: 1.05,
                rotateZ: index % 2 === 0 ? -2 : 2,
              }
        }
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 800 }}
        className={`group relative overflow-hidden rounded-2xl border p-3 shadow-xl ${
          isLight
            ? "border-black/15 bg-black/5"
            : "border-primary/15 bg-black/40"
        }`}
      >
        <div className="aspect-square w-full overflow-hidden rounded-xl bg-black/10">
          <img
            src={member.image}
            alt={member.alt}
            width={member.width}
            height={member.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/25 via-transparent to-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
        />
        <Heading
          className={`mt-3 text-center text-sm font-medium ${
            isLight ? "text-black" : "text-primary"
          }`}
        >
          {member.name}
        </Heading>
      </motion.article>
    </TiltCard>
  );
}

export default TeamPortraitPreview;
