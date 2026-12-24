import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export function NotFoundPage() {
  return (
    <PageHero
      eyebrow="404"
      title="This page took a wrong turn."
      description="The page you’re looking for isn’t here. Head back home or explore our services."
      variant="manifesto"
      scene="hero"
    >
      <Link to="/" className="hm-btn">
        <ArrowLeft aria-hidden="true" />
        Back to home
      </Link>
    </PageHero>
  );
}

export default NotFoundPage;
