import { ButtonLink } from "../components/ui/Button";
import { PageHero, Section } from "../components/ui/Page";
import { Seo } from "../components/Seo";
import { SITE } from "../data/site";

// Book a call: the existing Calendly profile, embedded, with a link to the
// booking page in case the embed doesn't load.
export default function CommunityHour() {
  return (
    <>
      <Seo
        title="Book a call"
        description="Want help choosing a programme or exploring a partnership? Pick a time to talk with Discovery Haven."
      />

      <PageHero
        label="Book a call"
        title="Let’s find a good place to start."
        intro="Want help choosing a programme or exploring a partnership? Pick a time to talk with us."
      />

      <Section tone="panel">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <h2 className="mb-4 font-cherry text-h3">Before we speak</h2>
            <p className="mb-8 font-body text-lead text-white/80">
              Bring your questions about your child’s interests, programme
              participation or a possible partnership. The meeting format and
              length are shown on each appointment.
            </p>
            <h2 className="mb-4 font-cherry text-h3">Pick a time</h2>
            <p className="mb-6 font-body text-white/80">
              If the calendar doesn’t load, open the booking page.
            </p>
            <ButtonLink to={SITE.calendlyUrl} variant="secondary">
              Open the booking page
            </ButtonLink>
          </div>
          <div className="overflow-hidden rounded-4xl bg-white">
            <iframe
              src={SITE.calendlyUrl}
              width="100%"
              height="660"
              frameBorder="0"
              title="Book a call with Discovery Haven (Calendly)"
              className="w-full"
              loading="lazy"
            />
          </div>
        </div>
      </Section>
    </>
  );
}
