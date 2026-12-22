import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import AboutPageContent from "../components/about/AboutPageContent";
import CallToAction from "../components/CallToAction";

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About StackCraft Studios"
        title="Two friends. One shared standard."
        description="Meet Aakif and Hamza, the two friends behind a studio built around thoughtful web design and reliable development."
        variant="editorial"
        aside={
          <div className="rounded-3xl bg-primary p-6 text-black sm:p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-black/60">
              Studio snapshot
            </p>
            <p className="mt-8 text-4xl font-medium leading-tight sm:text-5xl">
              Aakif
              <br />+ Hamza
            </p>
            <div className="mt-8 border-t border-black/20 pt-5">
              <p className="text-sm font-medium">Web design & development</p>
              <p className="mt-2 text-sm leading-relaxed text-black/70">
                Professional experience with 5+ years behind the work.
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
