import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ServiceMenu from "../components/services/ServiceMenu";
import CallToAction from "../components/CallToAction";
import { ProjectInquiryButton } from "../components/ProjectInquiry";
import { TEXT_CARDS } from "../components/features/data";

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Services that cover the whole website."
        description="From the first page structure to the final interface details, we bring design and development together around your business goals."
        variant="split"
        scene="rites"
        aside={
          <nav aria-label="Service sections" className="hm-side-index">
            <p className="hm-kicker">Service index</p>
            <ol>
              {TEXT_CARDS.map((card) => (
                <li key={card.slug}>
                  <Link to={`/services#${card.slug}`}>
                    <span className="hm-side-index-number">{card.number}</span>
                    <span>{card.title.replace(".", "")}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        }
      >
        <ProjectInquiryButton className="hm-btn">
          Ask about a service
          <ArrowUpRight aria-hidden="true" />
        </ProjectInquiryButton>
      </PageHero>
      <ServiceMenu />
      <CallToAction
        eyebrow="Services next"
        title="Not sure which service fits?"
        description="Tell us what you’re trying to achieve and we’ll help you identify a practical starting point."
      />
    </>
  );
}

export default ServicesPage;
