import { motion, useReducedMotion } from "framer-motion";
import { TEAM_MEMBERS } from "./data";

export function TeamPortraits() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mt-14">
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-black/20 pb-4">
        <h3 className="text-xl font-medium text-black sm:text-2xl">
          Meet the studio
        </h3>
        <span className="text-xs uppercase tracking-[0.2em] text-black/60">
          Aakif + Hamza
        </span>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
        {TEAM_MEMBERS.map((member, index) => (
          <motion.article
            key={member.name}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.65,
              delay: reduceMotion ? 0 : index * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={index === 1 ? "sm:mt-10" : ""}
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-black/10">
              <img
                src={member.image}
                alt={member.alt}
                width={member.width}
                height={member.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-black/20 pb-4">
              <h4 className="text-lg font-medium text-black">{member.name}</h4>
              <span className="text-xs text-black/60">StackCraft Studios</span>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default TeamPortraits;
