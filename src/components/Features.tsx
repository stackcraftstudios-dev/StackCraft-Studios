import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import WordsPullUpMultiStyle from "./WordsPullUpMultiStyle";

const FEATURE_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4";

const ICON_STORYBOARD =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85";
const ICON_CRITIQUES =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85";
const ICON_IMMERSION =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85";

interface TextCardData {
  number: string;
  title: string;
  icon: string;
  items: string[];
}

const TEXT_CARDS: TextCardData[] = [
  {
    number: "01",
    title: "Project Storyboard.",
    icon: ICON_STORYBOARD,
    items: [
      "Frame-by-frame shot planning",
      "Drag-and-drop timeline editor",
      "Shared collaborative canvas",
      "One-click format export",
    ],
  },
  {
    number: "02",
    title: "Smart Critiques.",
    icon: ICON_CRITIQUES,
    items: [
      "AI-driven scene analysis",
      "Contextual creative notes",
      "Seamless tool integrations",
    ],
  },
  {
    number: "03",
    title: "Immersion Capsule.",
    icon: ICON_IMMERSION,
    items: [
      "Silence distracting notifications",
      "Curated ambient soundscapes",
      "Smart schedule syncing",
    ],
  },
];

const CARD_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function LearnMore() {
  return (
    <a
      href="#"
      className="group inline-flex items-center gap-1.5 text-primary text-xs sm:text-sm mt-5"
    >
      Learn more
      <ArrowRight className="w-3.5 h-3.5 -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5" />
    </a>
  );
}

function TextCard({ data, index }: { data: TextCardData; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: CARD_EASE,
      }}
      className="flex flex-col rounded-2xl bg-[#212121] p-5 sm:p-6 lg:h-[480px]"
    >
      <img
        src={data.icon}
        alt=""
        className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded"
        loading="lazy"
      />

      <div className="mt-auto">
        <span className="block text-primary/60 text-xs sm:text-sm mb-1">
          {data.number}
        </span>
        <h3 className="text-primary text-lg sm:text-xl md:text-2xl font-medium mb-4">
          {data.title}
        </h3>

        <ul className="space-y-2.5">
          {data.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-gray-400 text-xs sm:text-sm"
            >
              <Check className="text-primary w-4 h-4 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <LearnMore />
      </div>
    </motion.div>
  );
}

function VideoCard({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: CARD_EASE,
      }}
      className="relative min-h-[280px] overflow-hidden rounded-2xl lg:h-[480px] lg:min-h-0"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={FEATURE_VIDEO}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute inset-0 flex items-end p-5 sm:p-6">
        <span
          className="text-lg sm:text-xl font-medium"
          style={{ color: "#E1E0CC" }}
        >
          Your creative canvas.
        </span>
      </div>
    </motion.div>
  );
}

export function Features() {
  return (
    <section className="relative min-h-screen bg-black px-4 sm:px-6 md:px-8 py-20 sm:py-28">
      <div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <WordsPullUpMultiStyle
            className="w-full text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-primary"
            segments={[
              {
                text: "Studio-grade workflows for visionary creators.",
                className: "",
              },
            ]}
          />
          <WordsPullUpMultiStyle
            className="w-full mt-1 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-gray-500"
            segments={[
              { text: "Built for pure vision. Powered by art.", className: "" },
            ]}
          />
        </div>

        {/* Card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1">
          <VideoCard index={0} />
          {TEXT_CARDS.map((card, i) => (
            <TextCard key={card.number} data={card} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
