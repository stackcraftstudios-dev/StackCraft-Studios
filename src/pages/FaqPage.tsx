import PageHero from "../components/PageHero";
import HomeFaq from "../components/HomeFaq";
import CallToAction from "../components/CallToAction";

export function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Questions, answered."
        description="A few practical answers about working with StackCraft Studios, from existing brands to website improvements and content."
      />
      <HomeFaq standalone />
      <CallToAction
        title="Still have a question?"
        description="Send us the details and we’ll discuss what would work best for your business."
      />
    </>
  );
}

export default FaqPage;
