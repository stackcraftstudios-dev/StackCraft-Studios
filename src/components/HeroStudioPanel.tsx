import { motion, useReducedMotion } from "framer-motion";
import TiltCard from "./TiltCard";
import { TEAM_MEMBERS } from "./about/data";
import { STUDIO_TEAM_SIZE } from "../constants";

export function HeroStudioPanel() {
  const reduceMotion = useReducedMotion();

  return (
    <TiltCard className="w-full">
      <motion.aside
        aria-label="Studio snapshot"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        whileHover={reduceMotion ? undefined : { scale: 1.02 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl border border-primary/20 bg-black/60 p-5 text-primary shadow-2xl backdrop-blur-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="text-[10px] uppercase tracking-[0.22em] text-primary/70">
            Studio snapshot
          </p>
          <div className="text-right">
            <p className="text-2xl font-medium leading-none">{STUDIO_TEAM_SIZE}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-primary/60">
              members
            </p>
          </div>
        </div>

        <div className="mt-5 flex gap-3">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.name} className="w-16">
              <div className="aspect-square overflow-hidden rounded-xl border border-primary/15 bg-black/40">
                <img
                  src={member.image}
                  alt={member.alt}
                  width={member.width}
                  height={member.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-110 motion-reduce:transition-none motion-reduce:hover:scale-100"
                />
              </div>
              <p className="mt-2 text-center text-xs text-primary/80">
                {member.name}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 border-t border-primary/15 pt-4">
          <p className="text-sm font-medium">Aakif + Hamza · Co-founders</p>
          <p className="mt-1 text-xs leading-relaxed text-primary/70">
            Two founders. One bold team.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 opacity-60"
        />
      </motion.aside>
    </TiltCard>
  );
}

export default HeroStudioPanel;
