import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Star, Phone } from "lucide-react";
import havenVideoLp from "../assets/discoveryhaven-LP-video.mp4";
import discoveryhavenHeroImg from "../assets/discoveryhaven-Hero1.jpg";
import discoveryhavenHeroImg1 from "../assets/discoveryhaven-haventribe.jpg";
import {
  motion,
  fadeUp,
  stagger,
  slideLeft,
  slideRight,
  scaleIn,
  useViewport,
} from "../components/ui/Motion";
import { Button, ButtonLink } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { EnrollModal } from "../components/ui/EnrollModal";
import { TrackCard } from "../components/ui/TrackCard";
import { ParentSignup } from "../components/ui/ParentSignup";
import { Section, SectionHeading } from "../components/ui/Page";
import {
  COURSES,
  COHORTS,
  ADVENTURES,
  TESTIMONIALS,
  VERIFIED_METRICS,
  BOOK_A_CALL,
  getUpcomingEvents,
} from "../data/content";
import { buildGoogleCalendarUrl } from "../lib/calendar";
import { Seo } from "../components/Seo";
import { COMMUNITY_HREF } from "../data/site";

// SDG relevance, described without implying UN endorsement.
const SDG_CARDS = [
  {
    number: "SDG 4",
    title: "Quality Education",
    desc: "Our programmes support learning beyond the classroom, with room for children to explore, create and practise.",
    tone: "bg-yellow text-ink",
  },
  {
    number: "SDG 17",
    title: "Partnerships for the Goals",
    desc: "We work with schools, organisations and families to create learning opportunities together.",
    tone: "bg-turquoise text-ink",
  },
];

export default function Home() {
  const [enrollEvent, setEnrollEvent] = useState(null);
  const upcomingEvents = getUpcomingEvents();

  return (
    <>
      <Seo
        title="Discovery Haven"
        description="Big questions. Brave voices. Stories waiting to be told. Discovery Haven gives children aged 7 to 16 room to explore, create and grow through learning beyond the classroom."
      />

      {/* ─── HERO ─── */}
      <section className="dh-background-icons overflow-hidden px-4 pt-32 sm:px-8 lg:pt-40">
        <div className="mx-auto max-w-7xl">
          <motion.h1
            className="mb-7 mt-2 text-center font-cherry text-h1"
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            Where children <span className="text-yellow">come alive.</span>
          </motion.h1>

          <motion.p
            className="mx-auto mb-10 max-w-prose text-center font-body text-lead text-white/85"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.15 }}
          >
            Big questions. Brave voices. Stories waiting to be told. Discovery
            Haven gives children room to explore, create and grow through
            learning beyond the classroom.
          </motion.p>

          <motion.div
            className="mb-16 flex flex-col justify-center gap-4 sm:flex-row lg:mb-20"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.25 }}
          >
            <ButtonLink to="/haven-academy" size="lg">
              Explore Haven Academy <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/explore" size="lg" variant="secondary">
              See our experiences
            </ButtonLink>
          </motion.div>

          {/* Swap for approved editorial photos once publication
              permission is confirmed. */}
          <motion.div
            className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3 lg:gap-5"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.div
              variants={slideLeft}
              className="relative h-[340px] overflow-hidden rounded-4xl md:h-[440px] lg:h-[520px]"
            >
              <img
                src={discoveryhavenHeroImg}
                alt="Children smiling on a Discovery Haven outing"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex flex-col gap-4 md:h-[440px] lg:h-[520px] lg:gap-5"
            >
              <div className="flex flex-1 flex-col justify-between gap-8 rounded-4xl bg-yellow p-7 text-ink">
                <p className="font-body text-sm font-extrabold">Haven Academy</p>
                <div>
                  <p className="font-cherry text-h2">Four programmes</p>
                  <p className="mt-2 font-body text-[0.9375rem] font-bold text-ink/80">
                    Thinking, creating, communicating and leading
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-6 rounded-4xl bg-turquoise p-7 text-ink">
                <p className="font-cherry text-h3">
                  Separate groups for ages 7 to 11 and 12 to 16
                </p>
                <p className="font-body text-sm font-bold text-ink/80">
                  Live online, wherever your family is
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={slideRight}
              className="relative h-[340px] overflow-hidden rounded-4xl md:h-[440px] lg:h-[520px]"
            >
              <img
                src={discoveryhavenHeroImg1}
                alt="A Discovery Haven group of children and educators"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── PROGRAMMES ─── */}
      <Section>
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            label="Haven Academy"
            title="What will they discover next?"
            intro="Our live online courses help children practise thinking, creating, communicating and leading. Explore The Curiosity Box, The EQ Lab, Creative Quest and Loud & Fearless, with separate groups for ages 7 to 11 and 12 to 16."
          />
          <div className="mb-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COURSES.map((course) => (
              <TrackCard key={course.id} course={course} />
            ))}
          </div>
          <div className="text-center">
            <ButtonLink to="/haven-academy" size="lg">
              Explore Haven Academy
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* ─── UPCOMING ─── */}
      <Section tone="yellow">
        <div className="mx-auto max-w-7xl">
          {upcomingEvents.length > 0 ? (
            <>
              <SectionHeading
                tone="yellow"
                align="center"
                title="Something exciting to look forward to."
                intro="Check the age range on each event before registering."
              />
              <motion.div
                className="grid grid-cols-1 gap-5 md:grid-cols-3"
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={useViewport}
              >
                {upcomingEvents.map((ev) => (
                  <motion.div key={ev.id} variants={scaleIn}>
                    <Card className="flex h-full flex-col text-white">
                      <div className="flex items-center justify-between bg-turquoise px-7 py-3.5 font-body text-sm font-extrabold text-ink">
                        <span>{ev.date}</span>
                        <span>{ev.ages ? `Ages ${ev.ages}` : ev.duration}</span>
                      </div>
                      <div className="flex flex-1 flex-col p-7">
                        <h3 className="mb-3 font-cherry text-h3">{ev.title}</h3>
                        <p className="mb-6 font-body text-[0.9375rem] leading-relaxed text-white/80">
                          {ev.description}
                        </p>
                        {ev.price ? (
                          <p className="mb-6 mt-auto font-cherry text-h3">
                            ₦{ev.price.toLocaleString()}
                          </p>
                        ) : null}
                        <div className="flex flex-col gap-2">
                          <Button className="w-full" onClick={() => setEnrollEvent(ev)}>
                            Register
                            <span className="sr-only"> for {ev.title}</span>
                          </Button>
                          <a
                            href={buildGoogleCalendarUrl(ev)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full font-body text-sm font-bold text-white/80 hover:bg-white/10 hover:text-white"
                          >
                            <Calendar size={14} aria-hidden="true" /> Add to calendar
                          </a>
                        </div>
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
              <h2 className="mb-5 font-cherry text-h2">
                Something exciting to look forward to.
              </h2>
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

      {/* ─── WHAT WE'VE DONE TOGETHER ─── */}
      <Section>
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="What we’ve done together"
            intro="From hands-on adventures to stories and speeches shared online, explore the moments we’ve created together."
          />
          <ul className="mb-12 flex flex-wrap gap-3">
            {[...COHORTS, ...ADVENTURES.slice(0, 6)].map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/15 bg-panel px-5 py-2 font-body text-[0.9375rem] font-bold text-white transition-colors hover:border-yellow hover:text-yellow"
                >
                  {item.title}
                  {item.dateLabel ? ` · ${item.dateLabel}` : ""}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink to="/explore" variant="secondary" size="lg">
            See all experiences <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
        </div>
      </Section>

      {/* ─── ROOM TO TRY ─── */}
      <Section tone="panel">
        <motion.div
          className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={useViewport}
        >
          <motion.div variants={slideLeft}>
            <h2 className="mb-6 font-cherry text-h2">Room to try. Space to grow.</h2>
            <p className="mb-8 max-w-prose font-body text-lead text-white/80">
              Children build confidence when they get to ask questions, test
              ideas, share their work and try again. We create experiences that
              give them those opportunities, with encouragement along the way.
            </p>
            <ButtonLink to="/about" variant="outline">
              Read our story
            </ButtonLink>
          </motion.div>
          {/* Portrait footage: keep 9:16 so faces aren't cropped. Add a
              captions track once the captions file is ready. */}
          <motion.div variants={slideRight} className="flex justify-center">
            <div className="relative w-[calc(100%-1rem)] max-w-sm">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-4xl bg-yellow"
              />
              <video
                className="relative aspect-[9/16] w-full rounded-4xl bg-ink object-cover"
                controls
                preload="metadata"
                aria-label="Discovery Haven programme highlights"
              >
                <source src={havenVideoLp} type="video/mp4" />
              </video>
            </div>
          </motion.div>
        </motion.div>
      </Section>

      {/* ─── IN THEIR WORDS ─── */}
      <Section>
        <div className="mx-auto max-w-7xl">
          <SectionHeading align="center" title="In their words" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col rounded-4xl border border-white/10 bg-panel p-8"
              >
                <div className="mb-5 flex gap-1" role="img" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={18} className="fill-yellow text-yellow" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mb-8 font-body text-[1.0625rem] leading-relaxed text-white/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-auto">
                  <p className="font-body font-extrabold">{t.name}</p>
                  <p className="font-body text-sm text-white/70">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── LEARNING BEYOND THE CLASSROOM ─── */}
      <Section tone="panel">
        <div className="mx-auto max-w-6xl">
          <SectionHeading align="center" title="Learning beyond the classroom" />
          <dl className="mb-14 flex flex-wrap justify-center gap-x-16 gap-y-10 text-center">
            {VERIFIED_METRICS.map((m) => (
              <div key={m.label} className="flex flex-col">
                <dt className="mt-2 font-body text-sm font-bold text-white/75">{m.label}</dt>
                <dd className="order-first font-cherry text-h1 text-yellow">{m.number}</dd>
              </div>
            ))}
          </dl>
          <motion.div
            className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            {SDG_CARDS.map((sdg) => (
              <motion.div
                key={sdg.number}
                variants={scaleIn}
                className={`${sdg.tone} flex flex-col gap-5 rounded-4xl p-8 lg:p-10`}
              >
                <span className="w-fit rounded-full bg-ink px-4 py-1.5 font-body text-sm font-extrabold text-white">
                  {sdg.number}
                </span>
                <div>
                  <h3 className="mb-3 font-cherry text-h3">{sdg.title}</h3>
                  <p className="font-body leading-relaxed text-ink/85">{sdg.desc}</p>
                </div>
                <Link
                  to="/impact"
                  className="mt-auto inline-flex min-h-[44px] w-fit items-center gap-2 font-body font-extrabold underline decoration-[3px] underline-offset-[6px] transition-all hover:gap-3"
                >
                  How our work relates to {sdg.number}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ─── BOOK A CALL ─── */}
      <Section className="text-center">
        <div className="mx-auto max-w-3xl">
          <span className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-yellow">
            <Phone size={28} className="text-ink" aria-hidden="true" />
          </span>
          <h2 className="mb-5 font-cherry text-h2">Need help choosing?</h2>
          <p className="mx-auto mb-9 max-w-prose font-body text-lead text-white/80">
            Tell us a little about your child’s interests. We’ll help you
            explore the options.
          </p>
          <ButtonLink to={BOOK_A_CALL.href} variant="outline" size="lg">
            Book a call
          </ButtonLink>
        </div>
      </Section>

      <ParentSignup />

      <EnrollModal
        isOpen={!!enrollEvent}
        onClose={() => setEnrollEvent(null)}
        event={enrollEvent}
      />
    </>
  );
}
