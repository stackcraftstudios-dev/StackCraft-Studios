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
      tone="light"
    >
      <Link
        to="/"
        className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-black py-2 pl-5 pr-3 text-sm font-medium text-primary"
      >
        <ArrowLeft
          aria-hidden="true"
          className="h-4 w-4 transition-transform group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        />
        Back to home
      </Link>
    </PageHero>
  );
}

export default NotFoundPage;
