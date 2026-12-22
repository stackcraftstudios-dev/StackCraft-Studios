import Hero from "../components/Hero";
import About from "../components/About";
import Features from "../components/Features";
import HomeDetails from "../components/HomeDetails";
import CallToAction from "../components/CallToAction";

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Features />
      <HomeDetails />
      <CallToAction />
    </>
  );
}

export default HomePage;
