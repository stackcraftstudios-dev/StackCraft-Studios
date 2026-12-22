import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { WORD_PULL_UP_EASE } from "../animation/wordsPullUp";

const NAV_ITEMS = [
  { label: "About", to: "/#about" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Approach", to: "/approach" },
  { label: "Contact", to: "/contact" },
];

function isCurrentItem(to: string, pathname: string, hash: string) {
  if (to === "/#about") return pathname === "/" && hash === "#about";
  return pathname === to;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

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

  const renderLinks = (mobile = false) => (
    <ul
      className={
        mobile
          ? "flex flex-col gap-1"
          : "flex items-center gap-3 px-4 py-2 sm:gap-6 md:gap-8 lg:gap-10"
      }
    >
      {NAV_ITEMS.map((item, index) => {
        const current = isCurrentItem(
          item.to,
          location.pathname,
          location.hash,
        );

        return (
          <motion.li
            key={item.label}
            initial={
              !mobile && !reduceMotion ? { y: -8 } : false
            }
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.4,
              delay: !mobile && !reduceMotion ? 0.15 + index * 0.08 : 0,
              ease: WORD_PULL_UP_EASE,
            }}
          >
            <Link
              to={item.to}
              aria-current={current ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`inline-flex min-h-11 items-center rounded-md text-xs transition-colors hover:text-primary focus-visible:text-primary sm:text-sm ${
                mobile ? "w-full px-3" : "px-1"
              } ${current ? "text-primary" : "text-primary/80"}`}
            >
              {item.label}
            </Link>
          </motion.li>
        );
      })}
    </ul>
  );

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/30 bg-black/90 px-3 py-2 text-xs text-primary md:hidden"
      >
        {open ? (
          <X aria-hidden="true" className="h-4 w-4" />
        ) : (
          <Menu aria-hidden="true" className="h-4 w-4" />
        )}
        <span>{open ? "Close" : "Menu"}</span>
      </button>

      <nav aria-label="Primary navigation" className="hidden md:block">
        <div className="rounded-2xl bg-black/90 backdrop-blur-sm md:rounded-3xl">
          {renderLinks()}
        </div>
      </nav>

      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute right-0 top-14 w-56 rounded-2xl border border-primary/20 bg-black p-2 shadow-2xl md:hidden"
        >
          {renderLinks(true)}
        </nav>
      ) : null}
    </div>
  );
}

export default Navbar;
