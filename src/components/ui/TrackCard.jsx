import { Link } from "react-router-dom";
import { ArrowRight, PenLine, Mic2, SearchCheck, Brain } from "lucide-react";
import { SmartLink } from "./SmartLink";
import { enrolmentState } from "../../lib/enrolment";
import { cn } from "../../lib/utils";

const ICONS = { PenLine, Mic2, SearchCheck, Brain };

// One Haven Academy programme: a yellow or turquoise header block with
// ink text, then the details on a charcoal panel.
export function TrackCard({ course, headingLevel = "h3" }) {
  const Icon = ICONS[course.icon];
  const Heading = headingLevel;
  const state = enrolmentState(course);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-4xl border border-white/10 bg-panel">
      <div
        className={cn(
          "p-6 pb-5 text-ink",
          course.tone === "turquoise" ? "bg-turquoise" : "bg-yellow",
        )}
      >
        {Icon && (
          <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white">
            <Icon size={22} aria-hidden="true" />
          </span>
        )}
        <Heading className="font-cherry text-h3">{course.title}</Heading>
        <p className="mt-1 font-body text-sm font-bold text-ink/80">
          {course.subtitle}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2 font-body text-xs font-extrabold uppercase tracking-wider text-white/65">
          What they’ll do
        </p>
        <p className="mb-6 font-body text-[1rem] font-semibold leading-relaxed text-white">
          {course.activity}
        </p>

        <ul className="mb-5 mt-auto flex flex-wrap gap-2" aria-label="Programme details">
          {[`Ages ${course.ages}`, course.duration, course.format].map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-white/10 px-3 py-1 font-body text-xs font-bold text-white/85"
            >
              {tag}
            </li>
          ))}
        </ul>

        <p className="mb-1 flex items-center gap-2 font-body text-sm font-bold text-white/85">
          <span
            aria-hidden="true"
            className={cn(
              "h-2 w-2 rounded-full",
              state.status === "open" ? "bg-yellow" : "bg-white/40",
            )}
          />
          {state.label}
        </p>
        <SmartLink
          href={state.action.href}
          className="mb-3 inline-flex min-h-[44px] w-fit items-center font-body text-sm font-bold text-white/85 underline underline-offset-4 hover:text-yellow"
        >
          {state.action.label}
          <span className="sr-only"> for {course.title}</span>
        </SmartLink>

        <Link
          to={course.href}
          className="inline-flex min-h-[44px] w-fit items-center gap-1.5 font-body text-[0.9375rem] font-extrabold text-white underline decoration-yellow decoration-2 underline-offset-[6px] transition-all hover:gap-2.5 hover:text-yellow"
        >
          {course.cta} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
