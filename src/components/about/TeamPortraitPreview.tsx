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
  const number = String(index + 1).padStart(2, "0");

  return (
    <TiltCard className="w-full">
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 32, rotateX: 8 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        whileHover={
          reduceMotion
            ? undefined
            : {
                y: -10,
                scale: 1.02,
                rotateZ: index % 2 === 0 ? -1.5 : 1.5,
              }
        }
        whileTap={reduceMotion ? undefined : { scale: 0.99 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 1000, transformStyle: "preserve-3d" }}
        className="group relative"
      >
        <div
          aria-hidden="true"
          className={`absolute -inset-2 rounded-3xl border ${
            isLight ? "border-black/10" : "border-white/10"
          }`}
        />
        <div
          className={`relative aspect-[4/5] overflow-hidden rounded-2xl border ${
            isLight
              ? "border-black/15 bg-black/5"
              : "border-white/20 bg-neutral-900"
          }`}
        >
          <img
            src={member.image}
            alt={member.alt}
            width={member.width}
            height={member.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center grayscale contrast-125 transition duration-700 ease-out group-hover:scale-105 group-hover:contrast-100 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-white/10 opacity-70 transition-opacity duration-500 group-hover:opacity-90"
          />
          <span
            aria-hidden="true"
            className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[10px] font-medium tracking-[0.2em] text-white/80 backdrop-blur-sm"
          >
            {number}
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/70">
              StackCraft Studios
            </p>
            <Heading className="mt-1 text-2xl font-medium text-white sm:text-3xl">
              {member.name}
            </Heading>
          </div>
        </div>
        <div
          className={`mt-4 flex items-center justify-between border-t pt-3 text-xs uppercase tracking-[0.18em] ${
            isLight
              ? "border-black/15 text-black/60"
              : "border-white/15 text-white/60"
          }`}
        >
          <span>Design + Development</span>
          <span aria-hidden="true" className="font-serif text-lg italic">
            {number}
          </span>
        </div>
      </motion.article>
    </TiltCard>
  );
}

export default TeamPortraitPreview;
