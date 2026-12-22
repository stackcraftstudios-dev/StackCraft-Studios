import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import WordsPullUp from "./WordsPullUp";
import AmbientGlow from "./AmbientGlow";
import VideoControl from "./VideoControl";
import { STUDIO_NAME } from "../constants";

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4";

const HERO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="min-h-[100svh] p-4 md:p-6"
    >
      <div className="relative h-[100svh] min-h-[36rem] w-full overflow-hidden rounded-2xl bg-black md:rounded-[2rem]">
        <motion.video
          ref={videoRef}
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
          src={HERO_VIDEO}
          autoPlay={!reduceMotion}
          loop
          muted
          playsInline
          preload="metadata"
          style={reduceMotion ? undefined : { y: videoY, scale: videoScale }}
        />

        <AmbientGlow className="-left-24 top-1/4 h-72 w-72" />

        <div
          aria-hidden="true"
          className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.7] mix-blend-overlay"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60"
        />

        <VideoControl
          videoRef={videoRef}
          label="background video"
          className="absolute right-4 top-24 z-20 sm:right-6 md:top-28"
        />

        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 lg:p-10">
          <div className="grid grid-cols-12 items-end gap-4">
            <div
              className="col-span-12 md:col-span-8"
              style={{ color: "#E1E0CC" }}
            >
              <span className="mb-3 block text-[10px] uppercase tracking-[0.24em] text-primary/80 sm:text-xs">
                {STUDIO_NAME}
              </span>
              <WordsPullUp
                id="hero-title"
                text="StackCraft"
                headingLevel={1}
                showAsterisk
                className="text-[18vw] font-medium leading-[0.85] tracking-[-0.07em] sm:text-[16vw] md:text-[14vw] lg:text-[13vw] xl:text-[12vw] 2xl:text-[13vw]"
              />
            </div>

            <div className="col-span-12 flex flex-col items-start gap-5 pb-2 md:col-span-4 md:items-end md:gap-6">
              <motion.p
                initial={reduceMotion ? false : { y: 20 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5, ease: HERO_EASE }}
                className="text-xs text-primary/80 sm:text-sm md:text-base md:text-right"
                style={{ lineHeight: 1.2 }}
              >
                {STUDIO_NAME} is a two-friend studio of professional web
                developers and designers with 5+ years of experience. We build
                fast, beautiful websites that help businesses grow.
              </motion.p>

              <motion.div
                initial={reduceMotion ? false : { y: 20 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7, ease: HERO_EASE }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        scale: 1.03,
                        transition: { duration: 0.2, ease: HERO_EASE },
                      }
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : {
                        scale: 0.98,
                        transition: { duration: 0.1, ease: HERO_EASE },
                      }
                }
                className="inline-flex"
              >
                <Link
                  id="contact"
                  to="/contact"
                  aria-label={`Start a project with ${STUDIO_NAME}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-primary py-2 pl-5 pr-2 transition-all duration-300 hover:gap-3 motion-reduce:transition-none motion-reduce:hover:gap-2"
                >
                  <span className="text-sm font-medium text-black sm:text-base">
                    Start a project
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-10 sm:w-10">
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 text-primary sm:h-5 sm:w-5"
                    />
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
