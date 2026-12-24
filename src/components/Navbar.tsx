import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Approach", to: "/approach" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div className="hm-nav">
      <nav aria-label="Primary navigation" className="hm-desktop-nav">
        <ul>
          {NAV_ITEMS.map((item) => {
            const current = location.pathname === item.to;
            return (
              <li key={item.to}>
                <Link to={item.to} aria-current={current ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <Link to="/contact" className="hm-nav-contact">
        Contact
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((value) => !value)}
        className="hm-menu-button"
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        <span>{open ? "Close" : "Menu"}</span>
      </button>
      {open ? (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="hm-mobile-nav">
          {[...NAV_ITEMS, { label: "Contact", to: "/contact" }].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={location.pathname === item.to ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </div>
  );
}

export default Navbar;
