import Hero from "../components/Hero";
import About from "../components/About";
import Features from "../components/Features";
import HomeDetails from "../components/HomeDetails";
import HomeProcess from "../components/HomeProcess";
import HomeFaq from "../components/HomeFaq";
import CallToAction from "../components/CallToAction";

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Features />
      <HomeProcess />
      <HomeDetails />
      <HomeFaq />
      <CallToAction eyebrow="Start a project" />
    </>
  );
}

export default HomePage;
