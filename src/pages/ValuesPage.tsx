import PageHero from "../components/PageHero";
import HomeDetails from "../components/HomeDetails";
import CallToAction from "../components/CallToAction";

export function ValuesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our values"
        title="Built around what matters."
        description="Clear thinking, careful building, and accessible experiences are the principles behind every StackCraft Studios project."
      />
      <HomeDetails standalone />
      <CallToAction
        title="Bring us your next idea."
        description="We’ll help shape a website around your business, audience, and goals."
      />
    </>
  );
}

export default ValuesPage;
