import { Link } from "react-router-dom";
import Navbar from "./Navbar";

export function SiteHeader() {
  return (
    <header className="hm-site-header">
      <div className="hm-nav-bar">
        <Link to="/" aria-label="StackCraft Studios home" className="hm-brand">
          <svg viewBox="0 0 26 24" aria-hidden="true" className="hm-brand-mark">
            <path d="M13 1L25 23H1Z" fill="currentColor" />
            <circle cx="13" cy="15.2" r="3.4" fill="#0b0d12" />
            <circle cx="14.4" cy="14.4" r="3" fill="currentColor" />
          </svg>
          <span>StackCraft <span>Studios</span></span>
        </Link>
        <Navbar />
      </div>
    </header>
  );
}

export default SiteHeader;
