import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../components/ui/Page";
import { Seo } from "../components/Seo";

const DESTINATIONS = [
  { label: "Home", href: "/" },
  { label: "Haven Academy", href: "/haven-academy" },
  { label: "Experiences", href: "/explore" },
  { label: "Parent Community", href: "/haven-tribe" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page could not be found." />
      <PageHero
        label="Page not found"
        title="This path needs a new direction."
        intro="Let’s help you find what you came for."
      >
        <h2 className="mb-5 font-cherry text-h3">Where would you like to go?</h2>
        <ul className="flex flex-wrap gap-3">
          {DESTINATIONS.map((d, i) => (
            <li key={d.href}>
              <Link
                to={d.href}
                className={`inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 font-body font-extrabold text-ink transition-transform hover:-translate-y-px ${
                  i % 2 ? "bg-turquoise" : "bg-yellow"
                }`}
              >
                {d.label} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>
    </>
  );
}
