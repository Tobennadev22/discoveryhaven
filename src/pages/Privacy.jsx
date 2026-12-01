import { PageHero, Section } from "../components/ui/Page";
import { BRAND } from "../data/content";
import { Seo } from "../components/Seo";

// Layout placeholder only. This is NOT approved policy text. Replace the
// body with the owner-approved privacy notice, then set SITE.privacyUrl to
// "/privacy" (or to wherever the notice is published) so the signup and
// footer link to it. The notice must cover: the contact details collected,
// email and programme purposes, services used, retention, contact
// preferences, participant media arrangements and how to contact us.
export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy notice"
        description="How Discovery Haven handles your information."
        path="/privacy"
      />
      <PageHero label="Privacy notice" title="How we handle your information." />
      <Section tone="panel">
        <div className="mx-auto max-w-3xl">
          <p className="font-body text-lead text-white/80">
            Our privacy notice is being finalised and will be published here.
            In the meantime, if you have a question about your information,
            email us at{" "}
            <a href={`mailto:${BRAND.email}`} className="font-bold text-yellow underline underline-offset-4">
              {BRAND.email}
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
