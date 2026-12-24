import SectionReveal from "./SectionReveal";
import FeatureCard from "./features/FeatureCard";
import VideoFeatureCard from "./features/VideoFeatureCard";
import { TEXT_CARDS } from "./features/data";

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
    >
      <SectionReveal className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-5 text-xs uppercase tracking-[0.24em] text-primary/80">
              Capabilities
            </p>
            <h2
              id="features-title"
              className="max-w-4xl text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-primary sm:text-5xl md:text-6xl"
            >
              Websites designed and built for businesses.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-primary/80 lg:col-span-4 lg:justify-self-end">
            Thoughtful design. Reliable code. Real results.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <VideoFeatureCard index={0} />
          </div>
          <div className="grid gap-4 lg:col-span-7">
            {TEXT_CARDS.map((card, index) => (
              <FeatureCard key={card.slug} data={card} index={index} />
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

export default Features;
