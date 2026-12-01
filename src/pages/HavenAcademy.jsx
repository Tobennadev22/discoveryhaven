import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink } from "../components/ui/Button";
import { TrackCard } from "../components/ui/TrackCard";
import { PageHero, Section, SectionHeading, MediaPending } from "../components/ui/Page";
import { motion, fadeUp, stagger, scaleIn, useViewport } from "../components/ui/Motion";
import { COURSES, COHORTS, BOOK_A_CALL } from "../data/content";
import { Seo } from "../components/Seo";

export default function HavenAcademy() {
  return (
    <>
      <Seo
        title="Haven Academy"
        description="Live online programmes for ages 7 to 16 where children explore ideas, create work they’re proud of and practise leading with confidence."
      />

      <PageHero
        label="Haven Academy"
        title="Big interests. New possibilities."
        intro="Live online programmes where children explore ideas, create work they’re proud of and practise leading with confidence."
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <ButtonLink to="#programmes" size="lg">
            Choose a programme
          </ButtonLink>
          <ButtonLink to={BOOK_A_CALL.href} variant="outline" size="lg">
            <Phone size={18} aria-hidden="true" /> Book a call
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="panel" id="programmes" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Choose a programme"
            intro="The Curiosity Box: Science, Art & Critical Thinking, 4 weeks. The EQ Lab: Emotional Intelligence & Leadership, 4 weeks. Creative Quest: Writing & Storytelling, 6 weeks. Loud & Fearless: Public Speaking & Debate, 6 weeks."
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COURSES.map((course) => (
              <TrackCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <motion.div
            className="rounded-4xl bg-yellow p-8 text-ink sm:p-10"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            <h2 className="mb-4 font-cherry text-h3">How learning happens</h2>
            <p className="font-body text-lead text-ink/85">
              Children learn by taking part. They try activities, share ideas,
              get feedback and reflect on what they’ve discovered.
            </p>
          </motion.div>
          <motion.div
            className="rounded-4xl bg-turquoise p-8 text-ink sm:p-10"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            <h2 className="mb-4 font-cherry text-h3">Find the right group</h2>
            <p className="font-body text-lead text-ink/85">
              Courses are for ages 7 to 16, grouped into ages 7 to 11 and 12 to
              16. Read each programme page for its session format and
              participation details.
            </p>
          </motion.div>
        </div>
      </Section>

      <Section tone="panel">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            title="Inside our classes"
            intro="Explore Creative Quest Cohort 1, August 2026, and Loud & Fearless Cohort 1, November 2026."
          />
          <motion.div
            className="grid gap-6 sm:grid-cols-2"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            {COHORTS.map((c, i) => (
              <motion.div key={c.href} variants={scaleIn}>
                <Link
                  to={c.href}
                  className="group block overflow-hidden rounded-4xl border border-white/10 bg-ink"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    {c.created[0] ? (
                      <img
                        src={c.created[0].src}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <MediaPending
                        title={c.title}
                        note="Gallery coming soon"
                        tone={i % 2 ? "yellow" : "turquoise"}
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-4 p-6">
                    <span>
                      <span className="block font-cherry text-h4">{c.title}</span>
                      <span className="block font-body text-sm font-bold text-white/70">
                        {c.dateLabel} · Virtual
                      </span>
                    </span>
                    <ArrowRight
                      size={22}
                      aria-hidden="true"
                      className="shrink-0 text-yellow transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      <Section tone="yellow" className="text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 font-cherry text-h2">Need help choosing?</h2>
          <p className="mx-auto mb-9 max-w-prose font-body text-lead text-ink/85">
            Tell us a little about your child’s interests. We’ll help you
            explore the options.
          </p>
          <ButtonLink to={BOOK_A_CALL.href} variant="ink" size="lg">
            Book a call
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
