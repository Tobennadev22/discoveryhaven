import { Mail, Phone } from "lucide-react";
import { BRAND, FOOTER_LINKS } from "../../data/content";
import { SITE } from "../../data/site";
import { SmartLink } from "../ui/SmartLink";
import { ButtonLink } from "../ui/Button";
import discoveryHavenLogo from "../../assets/dh.png";

// Social links appear once their verified URLs are set in data/site.js.
const SOCIALS = [
  { label: "Instagram", href: SITE.instagramUrl },
  { label: "Facebook", href: SITE.facebookUrl },
].filter((s) => s.href);

function FooterList({ title, links }) {
  return (
    <div>
      <p className="mb-5 font-body text-sm font-extrabold text-yellow">
        {title}
      </p>
      <ul className="space-y-1">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <SmartLink
              href={l.href}
              className="inline-block py-1.5 font-body text-[0.9375rem] text-white/75 transition-colors hover:text-white hover:underline"
            >
              {l.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="dh-background-icons border-t-8 border-yellow bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8 lg:pt-24">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-14 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl font-cherry text-h2 text-white">
            {BRAND.taglineShort}
          </p>
          <ButtonLink to="/haven-academy" size="lg" className="w-fit">
            Explore Haven Academy
          </ButtonLink>
        </div>

        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            {/* Swap for the full wordmark image once the original file is
                supplied. */}
            <div className="mb-5 flex items-center gap-2">
              <img
                src={discoveryHavenLogo}
                alt=""
                width="36"
                height="36"
                className="h-9 w-9 object-contain"
              />
              <span className="font-logo text-xl">Discovery Haven</span>
            </div>
            <p className="mb-6 max-w-xs font-body text-[0.9375rem] leading-relaxed text-white/75">
              Helping children explore their interests, build confidence
              through practice and learn to lead with care.
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              className="mb-2 flex w-fit items-center gap-2 py-1 font-body text-[0.9375rem] font-semibold text-white/85 transition-colors hover:text-yellow"
            >
              <Mail size={16} aria-hidden="true" />
              {BRAND.email}
            </a>
            <p className="flex items-center gap-2 font-body text-[0.9375rem] font-semibold text-white/85">
              <Phone size={16} aria-hidden="true" />
              {BRAND.phoneNumber}
            </p>
            {SOCIALS.length > 0 && (
              <ul className="mt-4 flex gap-4">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-[0.9375rem] font-bold text-white/85 underline underline-offset-4 hover:text-yellow"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <FooterList title="Programmes" links={FOOTER_LINKS.programmes} />
          <FooterList title="Discovery Haven" links={FOOTER_LINKS.organisation} />
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="font-body text-sm text-white/65">
            © {new Date().getFullYear()} {BRAND.legalName}. All rights
            reserved.
          </p>
          <p className="font-body text-sm text-white/65">{BRAND.website}</p>
        </div>
      </div>
    </footer>
  );
}
