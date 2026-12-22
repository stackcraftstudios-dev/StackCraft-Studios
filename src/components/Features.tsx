import FeatureHeader from "./features/FeatureHeader";
import FeatureCard from "./features/FeatureCard";
import VideoFeatureCard from "./features/VideoFeatureCard";
import { TEXT_CARDS } from "./features/data";
import AmbientGlow from "./AmbientGlow";
import SectionReveal from "./SectionReveal";

export function Features() {
  return (
    <section
      id="features"
      className="relative min-h-screen overflow-hidden bg-black px-4 sm:px-6 md:px-8 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none"
      />
      <AmbientGlow className="-right-24 top-1/3 h-80 w-80" delay={5} />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionReveal>
          <FeatureHeader />
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1">
          <VideoFeatureCard index={0} />
          {TEXT_CARDS.map((card, index) => (
            <FeatureCard key={card.number} data={card} index={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
