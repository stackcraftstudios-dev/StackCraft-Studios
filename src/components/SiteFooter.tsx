import { Link } from "react-router-dom";
import {
  CONTACT_EMAIL,
  CONTACT_HREF,
  STUDIO_CO_FOUNDERS,
  STUDIO_NAME,
  STUDIO_TEAM_SIZE,
} from "../constants";

const FOOTER_LINKS = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Values", to: "/values" },
  { label: "Approach", to: "/approach" },
  { label: "FAQs", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-primary/15 bg-black px-4 py-12 sm:px-6 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center text-lg font-bold text-primary"
          >
            {STUDIO_NAME}
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary/80">
            {STUDIO_CO_FOUNDERS} are co-founders leading a {STUDIO_TEAM_SIZE}-member
            team of designers and developers, with 5+ years of experience
            building websites for businesses.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="text-xs uppercase tracking-[0.2em] text-primary/80">
            Explore
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-1">
            {FOOTER_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="inline-flex min-h-11 items-center text-sm text-primary/80 hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-primary/80">
            Contact
          </h2>
          <a
            href={CONTACT_HREF}
            className="mt-3 inline-flex min-h-11 max-w-full items-center break-all text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:text-primary"
          >
            {CONTACT_EMAIL}
          </a>
          <p className="mt-2 text-sm leading-relaxed text-primary/80">
            Project inquiries, collaborations, and website improvements.
          </p>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-primary/10 pt-5 text-xs text-primary/80 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {STUDIO_NAME}. All rights reserved.</p>
        <p>Thoughtful design. Reliable code. Real results.</p>
      </div>
    </footer>
  );
}

export default SiteFooter;
