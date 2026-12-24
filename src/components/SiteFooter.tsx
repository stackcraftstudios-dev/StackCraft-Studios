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
    <footer className="hm-footer">
      <div className="hm-footer__inner">
        <div>
          <Link to="/" className="hm-footer__brand-link" aria-label="StackCraft Studios home">
            <svg viewBox="0 0 26 24" aria-hidden="true" className="hm-footer__mark">
              <path d="M13 1L25 23H1Z" fill="currentColor" />
              <circle cx="13" cy="15.2" r="3.4" fill="#110A2A" />
              <circle cx="14.4" cy="14.4" r="3" fill="currentColor" />
            </svg>
            <span>{STUDIO_NAME}</span>
          </Link>
          <p className="hm-footer__brand-copy">
            {STUDIO_CO_FOUNDERS} are co-founders leading a {STUDIO_TEAM_SIZE}-member
            team of designers and developers, with 5+ years of experience
            building websites for businesses.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="hm-footer__title">Explore</h2>
          <ul className="hm-footer__links">
            {FOOTER_LINKS.map((item) => (
              <li key={item.label}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="hm-footer__title">Contact</h2>
          <a href={CONTACT_HREF} className="hm-footer__email">
            {CONTACT_EMAIL}
          </a>
          <p className="hm-footer__contact-copy">
            Project inquiries, collaborations, and website improvements.
          </p>
        </div>
      </div>
      <div className="hm-footer__bottom">
        <p>© {new Date().getFullYear()} {STUDIO_NAME}. All rights reserved.</p>
        <p>Thoughtful design. Reliable code. Real results.</p>
      </div>
    </footer>
  );
}

export default SiteFooter;
