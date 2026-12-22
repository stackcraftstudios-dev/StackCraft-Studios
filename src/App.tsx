import { MotionConfig } from "framer-motion";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import ScrollProgress from "./components/ScrollProgress";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <main className="bg-black">
        <Hero />
        <About />
        <Features />
      </main>
    </MotionConfig>
  );
}
