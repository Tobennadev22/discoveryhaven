import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { Button, ButtonLink } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { EnrollModal } from "../components/ui/EnrollModal";
import { PageHero, Section, SectionHeading, MediaPending } from "../components/ui/Page";
import { motion, fadeUp, stagger, scaleIn, useViewport } from "../components/ui/Motion";
import { ADVENTURES, COHORTS, getUpcomingEvents } from "../data/content";
import { buildGoogleCalendarUrl } from "../lib/calendar";
import { Seo } from "../components/Seo";
import { COMMUNITY_HREF } from "../data/site";
import eventImg1 from "../assets/EventImg1.jpg";
import eventImg2 from "../assets/EventImg2.jpg";
import eventImg3 from "../assets/EventImg3.jpg";
import eventImg4 from "../assets/EventImg4.jpg";

const FILTERS = [
  { id: "all", label: "All experiences" },
  { id: "in-person", label: "In-person adventures" },
  { id: "virtual", label: "Virtual classes" },
];

// Photos already on the site. They aren't yet matched to a named
// adventure, so they sit in the hero rather than on a gallery card.
const HERO_PHOTOS = [eventImg1, eventImg2, eventImg3, eventImg4];

function ArchiveCard({ item, index }) {
  const cover = item.cover || item.created?.[0]?.src;
  return (
    <Link
      to={item.href}
      className="group flex h-full flex-col overflow-hidden rounded-4xl border border-white/10 bg-panel"
    >
      <div className="aspect-[4/3] overflow-hidden">
        {cover ? (
          <img
            src={cover}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <MediaPending
            title={item.format === "virtual" ? "Virtual class" : "In-person adventure"}
            note="Photos coming soon"
            tone={index % 3 === 0 ? "yellow" : index % 3 === 1 ? "turquoise" : "panel"}
          />
        )}
      </div>
      <div className="flex flex-1 items-start justify-between gap-4 p-6">
        <span>
          <span className="block font-cherry text-h4 leading-tight">{item.title}</span>
          <span className="mt-1 block font-body text-sm font-bold text-white/70">
            {[item.format === "virtual" ? "Virtual class" : "In-person adventure", item.dateLabel]
              .filter(Boolean)
              .join(" · ")}
          </span>
        </span>
        <ArrowRight
          size={20}
          aria-hidden="true"
          className="mt-1 shrink-0 text-yellow transition-transform group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}

export default function Explore() {
  const [enrollEvent, setEnrollEvent] = useState(null);
  const [filter, setFilter] = useState("all");
  const upcoming = getUpcomingEvents();

  const archive = [...ADVENTURES, ...COHORTS].filter(
    (item) => filter === "all" || item.format === filter,
  );

  return (
    <>
      <Seo
        title="Experiences"
        description="In-person adventures and online learning, with room for children to ask, make, share and discover."
        path="/explore"
      />

      <PageHero
        label="Experiences"
        title="Look what happens when we explore together."
        intro="In-person adventures and online learning, with room for children to ask, make, share and discover."
        aside={
          <div className="grid grid-cols-2 gap-3">
            {HERO_PHOTOS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`Children at a Discovery Haven adventure, photo ${i + 1}`}
                loading={i < 2 ? "eager" : "lazy"}
                className={`aspect-square w-full rounded-3xl object-cover ${i % 2 ? "translate-y-6" : ""}`}
              />
            ))}
          </div>
        }
      />

      {/* WHAT'S COMING NEXT */}
      <Section tone="yellow">
        <div className="mx-auto max-w-7xl">
          {upcoming.length > 0 ? (
            <>
              <SectionHeading tone="yellow" title="What’s coming next?" />
              <motion.div
                className="grid grid-cols-1 gap-5 md:grid-cols-3"
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={useViewport}
              >
                {upcoming.map((ev) => (
                  <motion.div key={ev.id} variants={scaleIn}>
                    <Card className="flex h-full flex-col text-white">
                      <div className="bg-turquoise px-7 py-3.5 font-body text-sm font-extrabold text-ink">
                        {[ev.date, ev.location, ev.ages && `Ages ${ev.ages}`].filter(Boolean).join(" · ")}
                      </div>
                      <div className="flex flex-1 flex-col p-7">
                        <h3 className="mb-3 font-cherry text-h3">{ev.title}</h3>
                        <p className="mb-6 font-body text-[0.9375rem] leading-relaxed text-white/80">
                          {ev.description}
                        </p>
                        {ev.price ? (
                          <p className="mb-6 mt-auto font-cherry text-h3">₦{ev.price.toLocaleString()}</p>
                        ) : null}
                        <Button className="w-full" onClick={() => setEnrollEvent(ev)}>
                          Register<span className="sr-only"> for {ev.title}</span>
                        </Button>
                        <a
                          href={buildGoogleCalendarUrl(ev)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full font-body text-sm font-bold text-white/80 hover:bg-white/10"
                        >
                          <Calendar size={14} aria-hidden="true" /> Add to calendar
                        </a>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </>
          ) : (
            <motion.div
              className="mx-auto max-w-3xl text-center"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={useViewport}
            >
              <h2 className="mb-5 font-cherry text-h2">What’s coming next?</h2>
              <p className="mx-auto mb-9 max-w-prose font-body text-lead text-ink/85">
                More adventures are in the works. Join the parent community to
                hear when our next experience opens.
              </p>
              <ButtonLink to={COMMUNITY_HREF} variant="ink" size="lg">
                Join the parent community
              </ButtonLink>
            </motion.div>
          )}
        </div>
      </Section>

      {/* ARCHIVE */}
      <Section>
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="What we’ve done together"
            intro="From hands-on adventures to stories and speeches shared online, take a look at what our young explorers have been creating together."
          />

          <div role="group" aria-label="Filter experiences" className="mb-10 flex flex-wrap gap-3">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-[44px] rounded-full border-2 px-5 py-2 font-body text-[0.9375rem] font-extrabold transition-colors ${
                  filter === f.id
                    ? "border-yellow bg-yellow text-ink"
                    : "border-white/25 text-white hover:border-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <p className="sr-only" aria-live="polite">
            Showing {archive.length} experiences
          </p>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {archive.map((item, i) => (
              <li key={item.href}>
                <ArchiveCard item={item} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* AGE RANGES */}
      <Section tone="turquoise">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-5 font-cherry text-h2">Age ranges</h2>
          <p className="mx-auto max-w-prose font-body text-lead text-ink/85">
            Haven Academy courses are for ages 7 to 16. Selected field trips
            and experiences welcome children from age 4. Check the age range
            for each activity.
          </p>
        </div>
      </Section>

      <EnrollModal
        isOpen={!!enrollEvent}
        onClose={() => setEnrollEvent(null)}
        event={enrollEvent}
      />
    </>
  );
}
