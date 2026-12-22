import PageHero from "../components/PageHero";
import About from "../components/About";
import CallToAction from "../components/CallToAction";

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Meet the people behind the pixels."
        description="Aakif and Hamza bring together design, development, and a shared care for making business websites feel right."
      />
      <About />
      <CallToAction
        title="Let’s make something together."
        description="Tell us about your business and we’ll discuss how we can help."
      />
    </>
  );
}

export default AboutPage;
