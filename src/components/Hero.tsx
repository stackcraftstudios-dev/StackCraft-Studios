import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import Navbar from "./Navbar";
import WordsPullUp from "./WordsPullUp";
import AmbientGlow from "./AmbientGlow";
import { CONTACT_HREF, STUDIO_NAME } from "../constants";

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4";

const HERO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section ref={sectionRef} className="h-screen p-4 md:p-6">
      <div className="relative h-full w-full rounded-2xl md:rounded-[2rem] overflow-hidden bg-black">
        <motion.video
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
          src={HERO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          style={reduceMotion ? undefined : { y: videoY, scale: videoScale }}
        />

        <AmbientGlow className="-left-24 top-1/4 h-72 w-72" />

        <div
          aria-hidden="true"
          className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60"
        />

        <Navbar />

        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 lg:p-10">
          <div className="grid grid-cols-12 gap-4 items-end">
            <div
              className="col-span-12 md:col-span-8"
              style={{ color: "#E1E0CC" }}
            >
              <span className="mb-3 block text-[10px] sm:text-xs uppercase tracking-[0.24em] text-primary/70">
                {STUDIO_NAME}
              </span>
              <WordsPullUp
                text="StackCraft"
                headingLevel={1}
                showAsterisk
                className="text-[18vw] sm:text-[16vw] md:text-[14vw] lg:text-[13vw] xl:text-[12vw] 2xl:text-[13vw] font-medium leading-[0.85] tracking-[-0.07em]"
              />
            </div>

            <div className="col-span-12 md:col-span-4 flex flex-col items-start md:items-end gap-5 md:gap-6 pb-2">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5, ease: HERO_EASE }}
                className="text-primary/70 text-xs sm:text-sm md:text-base text-right"
                style={{ lineHeight: 1.2 }}
              >
                {STUDIO_NAME} is a two-friend studio of professional web
                developers and designers with 5+ years of experience. We build
                fast, beautiful websites that help businesses grow.
              </motion.p>

              <motion.a
                id="contact"
                href={CONTACT_HREF}
                aria-label={`Start a project with ${STUDIO_NAME}`}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7, ease: HERO_EASE }}
                whileHover={{
                  scale: 1.03,
                  transition: { duration: 0.2, ease: HERO_EASE },
                }}
                whileTap={{
                  scale: 0.98,
                  transition: { duration: 0.1, ease: HERO_EASE },
                }}
                className="group inline-flex items-center gap-2 hover:gap-3 transition-all duration-300 bg-primary rounded-full pl-5 pr-2 py-2"
              >
                <span className="text-black font-medium text-sm sm:text-base">
                  Start a project
                </span>
                <span className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <ArrowRight
                    aria-hidden="true"
                    className="text-primary w-4 h-4 sm:w-5 sm:h-5"
                  />
                </span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
