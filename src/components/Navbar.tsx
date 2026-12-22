import { type CSSProperties } from "react";
import { motion } from "framer-motion";
import { WORD_PULL_UP_EASE } from "../animation/wordsPullUp";

const NAV_ITEMS = [
  "Our story",
  "Collective",
  "Workshops",
  "Programs",
  "Inquiries",
];

const linkStyle: CSSProperties = {
  color: "rgba(225, 224, 204, 0.8)",
};

const linkHoverStyle: CSSProperties = {
  color: "#E1E0CC",
};

export function Navbar() {
  return (
    <motion.nav
      aria-label="Primary navigation"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: WORD_PULL_UP_EASE }}
      style={{ x: "-50%" }}
      className="absolute top-0 left-1/2 z-30"
    >
      <ul className="flex items-center bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8 gap-3 sm:gap-6 md:gap-12 lg:gap-14">
        {NAV_ITEMS.map((item, index) => (
          <motion.li
            key={item}
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.4,
              delay: 0.15 + index * 0.08,
              ease: WORD_PULL_UP_EASE,
            }}
          >
            <a
              href="#"
              className="text-[10px] sm:text-xs md:text-sm transition-colors duration-200"
              style={linkStyle}
              onMouseEnter={(event) => {
                event.currentTarget.style.color = linkHoverStyle.color!;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.color = linkStyle.color!;
              }}
              onFocus={(event) => {
                event.currentTarget.style.color = linkHoverStyle.color!;
              }}
              onBlur={(event) => {
                event.currentTarget.style.color = linkStyle.color!;
              }}
            >
              {item}
            </a>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
}

export default Navbar;
