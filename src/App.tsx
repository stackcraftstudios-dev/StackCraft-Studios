import { useEffect } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import ScrollProgress from "./components/ScrollProgress";
import { ProjectInquiryProvider } from "./components/ProjectInquiry";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import InternalPage from "./components/InternalPage";
import "./components/hollowmere/internal-pages.css";
import "./components/hollowmere/internal-page-home.css";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import WorkPage from "./pages/WorkPage";
import ServicesPage from "./pages/ServicesPage";
import ApproachPage from "./pages/ApproachPage";
import ValuesPage from "./pages/ValuesPage";
import FaqPage from "./pages/FaqPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";
import { STUDIO_CO_FOUNDERS, STUDIO_TEAM_SIZE } from "./constants";
import "./App.css";

const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "StackCraft Studios — Web Design & Development",
    description:
      `StackCraft Studios is a ${STUDIO_TEAM_SIZE}-member team led by co-founders ${STUDIO_CO_FOUNDERS}, with 5+ years of experience building websites for businesses.`,
  },
  "/about": {
    title: "About — StackCraft Studios",
    description:
      `Meet ${STUDIO_CO_FOUNDERS}, the co-founders leading a ${STUDIO_TEAM_SIZE}-member StackCraft Studios team. Discover our story, web design and development experience, and shared principles.`,
  },
  "/work": {
    title: "Work & Capabilities — StackCraft Studios",
    description:
      "Explore business website, brand and UI/UX, and development and growth project directions with StackCraft Studios.",
  },
  "/services": {
    title: "Services — StackCraft Studios",
    description:
      "Business websites, brand and UI/UX design, development, accessibility, and ongoing website support from StackCraft Studios.",
  },
  "/approach": {
    title: "Our Approach — StackCraft Studios",
    description:
      "Discover StackCraft Studios’ clear approach to discovering, designing, building, and refining accessible business websites.",
  },
  "/values": {
    title: "Our Values — StackCraft Studios",
    description:
      "Explore the clear design, responsive building, and accessibility principles behind StackCraft Studios.",
  },
  "/faq": {
    title: "FAQs — StackCraft Studios",
    description:
      "Answers about working with StackCraft Studios, existing brands, website improvements, and content.",
  },
  "/contact": {
    title: "Contact — StackCraft Studios",
    description:
      `Contact ${STUDIO_CO_FOUNDERS} at StackCraft Studios about a business website, design project, or website improvement.`,
  },
};

function getPageMeta(pathname: string) {
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return (
    PAGE_META[normalizedPath] ?? {
      title: "Page Not Found — StackCraft Studios",
      description:
        "The requested page could not be found. Return to StackCraft Studios.",
    }
  );
}

type RouteLocation = ReturnType<typeof useLocation>;

function RouteMetadata({ location }: { location: RouteLocation }) {
  const meta = getPageMeta(location.pathname);

  useEffect(() => {
    document.title = meta.title;
    const description = document.querySelector("meta[name='description']");
    description?.setAttribute("content", meta.description);
  }, [meta.description, meta.title]);

  return null;
}

function RouteEffects({ location }: { location: RouteLocation }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const main = document.getElementById("main-content");
    main?.focus({ preventScroll: true });
  }, [location.pathname]);

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.hash, location.pathname, reduceMotion]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <>
      <RouteMetadata location={location} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          className="page-transition"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 18, filter: "blur(7px)" }
          }
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -12, filter: "blur(7px)" }
          }
          transition={{
            duration: reduceMotion ? 0 : 0.34,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <RouteEffects location={location} />
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/about"
              element={<InternalPage><AboutPage /></InternalPage>}
            />
            <Route
              path="/work"
              element={<InternalPage><WorkPage /></InternalPage>}
            />
            <Route
              path="/services"
              element={<InternalPage><ServicesPage /></InternalPage>}
            />
            <Route
              path="/approach"
              element={<InternalPage><ApproachPage /></InternalPage>}
            />
            <Route
              path="/values"
              element={<InternalPage><ValuesPage /></InternalPage>}
            />
            <Route
              path="/faq"
              element={<InternalPage><FaqPage /></InternalPage>}
            />
            <Route
              path="/contact"
              element={<InternalPage><ContactPage /></InternalPage>}
            />
            <Route
              path="*"
              element={<InternalPage><NotFoundPage /></InternalPage>}
            />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProjectInquiryProvider>
        <ScrollProgress />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="bg-black">
          <AnimatedRoutes />
        </main>
        <SiteFooter />
      </ProjectInquiryProvider>
    </MotionConfig>
  );
}
