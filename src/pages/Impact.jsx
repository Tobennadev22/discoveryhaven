import { ArrowRight } from "lucide-react";
import { ButtonLink } from "../components/ui/Button";
import { PageHero, Section, SectionHeading } from "../components/ui/Page";
import { motion, stagger, scaleIn, useViewport } from "../components/ui/Motion";
import { VERIFIED_METRICS, BRAND, BOOK_A_CALL } from "../data/content";
import { Seo } from "../components/Seo";

const PARTNERSHIP_HREF = `mailto:${BRAND.email}?subject=${encodeURIComponent("Partnership enquiry")}`;

// Relevance to the UN goals, without implying endorsement or certification.
const SDGS = [
  {
    number: "SDG 4",
    title: "Quality Education",
    desc: "Our programmes support learning beyond the classroom, giving children room to explore, create and practise.",
    tone: "bg-yellow",
  },
  {
    number: "SDG 17",
    title: "Partnerships for the Goals",
    desc: "We look for opportunities to collaborate with schools, organisations and families to create learning experiences together.",
    tone: "bg-turquoise",
  },
];

export default function Impact() {
  return (
    <>
      <Seo
        title="Impact"
        description="See the experiences Discovery Haven has created, the work children have shared and what we’re learning along the way."
      />

      <PageHero
        label="Impact"
        title="Small discoveries. Meaningful progress."
        intro="See the experiences we’ve created, the work children have shared and what we’re learning along the way."
      />

      {/* OUR REACH */}
      <Section tone="yellow">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mb-10 font-cherry text-h2">Our reach</h2>
          <dl className="flex flex-wrap justify-center gap-x-16 gap-y-10">
            {VERIFIED_METRICS.map((m) => (
              <div key={m.label} className="flex flex-col">
                <dt className="mt-2 font-body font-bold text-ink/85">{m.label}</dt>
                <dd className="order-first font-cherry text-h1">{m.number}</dd>
                {(m.basis || m.asOf) && (
                  <dd className="mt-1 font-body text-sm text-ink/75">
                    {[m.basis, m.asOf && `as of ${m.asOf}`].filter(Boolean).join(", ")}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section>
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-5 font-cherry text-h3">What children create and practise</h2>
            <p className="font-body text-lead text-white/80">
              Children write stories, prepare speeches, investigate questions
              and work together on challenges. See their work in our
              experiences and cohort galleries.
            </p>
            <ButtonLink to="/explore" variant="outline" className="mt-8">
              See our experiences
            </ButtonLink>
          </div>
          <div>
            <h2 className="mb-5 font-cherry text-h3">What we’re learning</h2>
            <p className="font-body text-lead text-white/80">
              We use session observations, children’s work and parent feedback
              to improve our programmes.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="panel">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            title="Reports and reflections"
            intro="Read the reports we have published so far."
          />
          <ButtonLink to="/impact/reports" size="lg">
            Go to reports <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            title="Our wider purpose"
            intro="Our work supports learning beyond the classroom and opportunities to collaborate. Here is how it relates to two of the UN Sustainable Development Goals."
          />
          <motion.div
            className="grid gap-5 md:grid-cols-2"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            {SDGS.map((sdg) => (
              <motion.div
                key={sdg.number}
                variants={scaleIn}
                className={`${sdg.tone} rounded-4xl p-8 text-ink lg:p-10`}
              >
                <span className="mb-5 inline-block rounded-full bg-ink px-4 py-1.5 font-body text-sm font-extrabold text-white">
                  {sdg.number}
                </span>
                <h3 className="mb-3 font-cherry text-h3">{sdg.title}</h3>
                <p className="font-body leading-relaxed text-ink/85">{sdg.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      <Section tone="turquoise" className="text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 font-cherry text-h2">Help more children take part</h2>
          <p className="mx-auto mb-9 max-w-prose font-body text-lead text-ink/85">
            Explore ways to collaborate, host an experience or discuss
            programme sponsorship.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <ButtonLink to={PARTNERSHIP_HREF} variant="ink" size="lg">
              Discuss a partnership
            </ButtonLink>
            <ButtonLink to={BOOK_A_CALL.href} variant="outline" size="lg" className="border-ink text-ink hover:bg-ink hover:text-white">
              Book a call
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
