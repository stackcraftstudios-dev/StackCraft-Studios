import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import AboutPageContent from "../components/about/AboutPageContent";
import CallToAction from "../components/CallToAction";
import { STUDIO_TEAM_SIZE } from "../constants";

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About StackCraft Studios"
        title="Two co-founders. One bold team."
        description={`Meet Aakif and Hamza, the co-founders leading a ${STUDIO_TEAM_SIZE}-member StackCraft Studios team built around thoughtful web design and reliable development.`}
        variant="editorial"
        aside={
          <div className="rounded-3xl bg-primary p-6 text-black sm:p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-black/60">
              Studio snapshot
            </p>
            <p className="mt-8 text-7xl font-medium leading-none tracking-[-0.06em]">
              {STUDIO_TEAM_SIZE}
            </p>
            <p className="mt-3 text-sm font-medium">people behind the work</p>
            <div className="mt-8 border-t border-black/20 pt-5">
              <p className="text-lg font-medium">Aakif + Hamza</p>
              <p className="mt-2 text-sm leading-relaxed text-black/70">
                Co-founders · 5+ years of professional experience
              </p>
            </div>
          </div>
        }
      >
        <Link
          to="/contact"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary py-2 pl-5 pr-3 text-sm font-medium text-black"
        >
          Start a conversation
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
          />
        </Link>
      </PageHero>
      <AboutPageContent />
      <CallToAction
        eyebrow="About next"
        tone="light"
        title="Let’s make something together."
        description="Tell us about your business and we’ll discuss how we can help."
      />
    </>
  );
}

export default AboutPage;
