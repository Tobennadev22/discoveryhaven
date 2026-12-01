import { useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "../components/ui/Button";
import { PageHero, Section, SectionHeading, MediaPending } from "../components/ui/Page";
import { COURSES, findCohort } from "../data/content";
import { Seo } from "../components/Seo";
import NotFound from "./NotFound";

// One virtual cohort: /courses/:programme/cohorts/:cohort. The same record
// (COHORTS in data/content.js) is linked from the programme page and from
// Experiences. Private replay links, passcodes and homework never go here.
export default function CohortGallery() {
  const { programme, cohort: cohortId } = useParams();
  const cohort = findCohort(programme, cohortId);
  const course = COURSES.find((c) => c.id === programme);
  if (!cohort || !course) return <NotFound />;

  const createdLabel =
    programme === "loud-fearless"
      ? "Speeches, persuasive pitches, club roles and showcase highlights will appear here once approved."
      : "Story covers, excerpts and readings will appear here once approved.";

  return (
    <>
      <Seo
        title={cohort.title}
        description={`${cohort.title}, ${cohort.dateLabel}. Virtual Haven Academy classes.`}
        path={cohort.href}
      />

      <PageHero
        label={`${cohort.dateLabel} · Virtual Haven Academy classes`}
        title={cohort.title}
        aside={
          <div className="aspect-[4/3] overflow-hidden rounded-4xl">
            {cohort.created[0] ? (
              <img src={cohort.created[0].src} alt="" className="h-full w-full object-cover" />
            ) : (
              <MediaPending title={cohort.title} note={cohort.dateLabel} tone="turquoise" />
            )}
          </div>
        }
      />

      <Section tone="panel">
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="What we explored" />
          <p className="font-body text-lead text-white/80">
            {cohort.summary || "A summary of this cohort’s activities is coming soon."}
          </p>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Class moments" />
          {cohort.media.length > 0 ? (
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cohort.media.map((m) => (
                <li key={m.src}>
                  <figure>
                    {m.type === "video" ? (
                      <video controls preload="metadata" className="w-full rounded-3xl bg-ink">
                        <source src={m.src} />
                        {m.captionsSrc && (
                          <track kind="captions" src={m.captionsSrc} srcLang="en" label="English" default />
                        )}
                      </video>
                    ) : (
                      <img src={m.src} alt={m.alt} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
                    )}
                    {m.caption && (
                      <figcaption className="mt-2 font-body text-sm text-white/75">{m.caption}</figcaption>
                    )}
                  </figure>
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-body text-lead text-white/75">Class moments coming soon.</p>
          )}
        </div>
      </Section>

      <Section tone="panel">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Created by our young people" />
          {cohort.created.length > 0 ? (
            <ul className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {cohort.created.map((c) => (
                <li key={c.src}>
                  <figure>
                    <img src={c.src} alt={c.alt} loading="lazy" className="w-full rounded-2xl" />
                    {c.caption && (
                      <figcaption className="mt-2 font-body text-sm font-bold text-white/85">{c.caption}</figcaption>
                    )}
                  </figure>
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-body text-lead text-white/75">{createdLabel}</p>
          )}
        </div>
      </Section>

      {cohort.feedback.length > 0 && (
        <Section>
          <div className="mx-auto max-w-6xl">
            <SectionHeading title="What families shared" />
            <div className="grid gap-5 md:grid-cols-2">
              {cohort.feedback.map((f) => (
                <figure key={f.quote} className="rounded-4xl border border-white/10 bg-panel p-8">
                  <blockquote className="font-body text-[1.0625rem] leading-relaxed">“{f.quote}”</blockquote>
                  <figcaption className="mt-4 font-body text-sm font-bold text-white/75">{f.attribution}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Section>
      )}

      <Section tone="yellow">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <h2 className="font-cherry text-h2">Explore the programme</h2>
          <p className="max-w-prose font-body text-lead text-ink/85">
            See what {course.title} covers and when the next group opens.
          </p>
          <ButtonLink to={course.href} variant="ink" size="lg">
            {course.cta} <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
