import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { TEAM_MEMBERS } from "./data";
import { STUDIO_TEAM_SIZE } from "../../constants";
import TeamPortraitPreview from "./TeamPortraitPreview";

export function TeamPortraits() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const firstPortraitY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const secondPortraitY = useTransform(scrollYProgress, [0, 1], [-8, 24]);

  return (
    <div ref={ref} className="mt-14">
      <div className="mb-8 flex flex-col gap-4 border-b border-white/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-white/50">
            The co-founders
          </p>
          <h3 className="mt-2 text-2xl font-medium text-white sm:text-3xl">
            Meet the leadership
          </h3>
        </div>
        <span className="text-xs uppercase tracking-[0.2em] text-white/60">
          {STUDIO_TEAM_SIZE}-member team
        </span>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-10">
        {TEAM_MEMBERS.map((member, index) => (
          <motion.div
            key={member.name}
            style={
              reduceMotion
                ? undefined
                : { y: index === 0 ? firstPortraitY : secondPortraitY }
            }
          >
            <TeamPortraitPreview
              member={member}
              index={index}
              tone="dark"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default TeamPortraits;
