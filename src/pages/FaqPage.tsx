import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import FaqDirectory from "../components/faq/FaqDirectory";
import CallToAction from "../components/CallToAction";
import { FAQS } from "../data/site";

export function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Questions, answered."
        description="A few practical answers about working with StackCraft Studios, from existing brands to website improvements and content."
        variant="split"
        aside={
          <div className="rounded-3xl bg-primary p-6 text-black sm:p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-black/60">
              In this guide
            </p>
            <p className="mt-8 text-7xl font-medium leading-none tracking-[-0.06em]">
              {String(FAQS.length).padStart(2, "0")}
            </p>
            <p className="mt-3 text-sm font-medium">practical answers</p>
            <Link
              to="/contact"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline decoration-black/30 underline-offset-4 hover:decoration-black"
            >
              Ask a question
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        }
      />
      <FaqDirectory />
      <CallToAction
        eyebrow="FAQ next"
        tone="light"
        title="Still have a question?"
        description="Send us the details and we’ll discuss what would work best for your business."
      />
    </>
  );
}

export default FaqPage;
