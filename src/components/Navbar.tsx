import { type CSSProperties } from "react";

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
    <nav className="absolute top-0 left-1/2 -translate-x-1/2 z-30">
      <ul className="flex items-center bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8 gap-3 sm:gap-6 md:gap-12 lg:gap-14">
        {NAV_ITEMS.map((item) => (
          <li key={item}>
            <a
              href="#"
              className="text-[10px] sm:text-xs md:text-sm transition-colors duration-200"
              style={linkStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = linkHoverStyle.color!;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = linkStyle.color!;
              }}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
