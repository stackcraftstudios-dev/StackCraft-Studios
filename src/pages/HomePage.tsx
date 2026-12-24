import HollowmereDescent from "../components/hollowmere/HollowmereDescent";
import Features from "../components/Features";
import HomeProcess from "../components/HomeProcess";
import HomeDetails from "../components/HomeDetails";
import HomeFaq from "../components/HomeFaq";
import CallToAction from "../components/CallToAction";

export function HomePage() {
  return (
    <>
      <HollowmereDescent />
      <Features />
      <HomeProcess />
      <HomeDetails />
      <HomeFaq />
      <CallToAction eyebrow="Start a project" />
    </>
  );
}

export default HomePage;
