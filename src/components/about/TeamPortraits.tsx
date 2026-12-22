import { motion, useReducedMotion } from "framer-motion";
import TiltCard from "../TiltCard";
import { TEAM_MEMBERS } from "./data";

export function TeamPortraits() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mx-auto mt-12 max-w-3xl">
      <div className="mb-5 flex items-end justify-between gap-4 border-b border-primary/15 pb-4 text-left">
        <h3 className="text-xl font-medium text-primary sm:text-2xl">
          Meet the studio
        </h3>
        <span className="text-xs uppercase tracking-[0.2em] text-primary/80">
          Aakif + Hamza
        </span>
      </div>
      <div className="mx-auto grid max-w-xl gap-4 sm:grid-cols-2">
        {TEAM_MEMBERS.map((member, index) => (
          <TiltCard key={member.name} className="h-full">
            <motion.article
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.65,
                delay: reduceMotion ? 0 : index * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group h-full overflow-hidden rounded-2xl border border-primary/15 bg-black/40 text-left"
            >
              <div className="mx-auto aspect-[4/5] w-full max-w-[240px] overflow-hidden bg-[#1a1a1a]">
                <img
                  src={member.image}
                  alt={member.alt}
                  width={member.width}
                  height={member.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="flex flex-col items-center gap-1 p-5 text-center">
                <h4 className="text-lg font-medium text-primary">{member.name}</h4>
                <span className="text-xs text-primary/80">StackCraft Studios</span>
              </div>
            </motion.article>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}

export default TeamPortraits;
