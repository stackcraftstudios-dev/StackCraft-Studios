import { Link } from "react-router-dom";
import Navbar from "./Navbar";

export function SiteHeader() {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 md:pt-6">
      <div className="mx-auto flex max-w-7xl items-start justify-between gap-4">
        <Link
          to="/"
          aria-label="StackCraft Studios home"
          className="pointer-events-auto inline-flex min-h-11 items-center rounded-full bg-black/70 px-3 text-sm font-bold uppercase tracking-[0.12em] text-primary backdrop-blur-sm"
        >
          StackCraft <span className="ml-1 font-normal text-primary/80">Studios</span>
        </Link>
        <div className="pointer-events-auto">
          <Navbar />
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
