import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { X, Lock, ArrowRight } from "lucide-react";
import { motion, fadeUp, useViewport } from "../../components/ui/Motion";
import discoveryHavenLogo from "../../assets/dh.png";
import { Button, ButtonLink } from "../../components/ui/Button";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { SectionHeading, FaqList, MediaPending } from "../../components/ui/Page";
import { COURSES, SHARED_FAQS, findCohort } from "../../data/content";
import { SITE } from "../../data/site";
import { enrolmentState, isCampaignOpen } from "../../lib/enrolment";
import { Seo } from "../../components/Seo";

// Book a call goes straight to the Calendly profile.
const CALL_HREF = SITE.calendlyUrl;

const COUNTRY_CODES = [
  { code: "+234", label: "🇳🇬 Nigeria (+234)" },
  { code: "+233", label: "🇬🇭 Ghana (+233)" },
  { code: "+254", label: "🇰🇪 Kenya (+254)" },
  { code: "+27", label: "🇿🇦 South Africa (+27)" },
  { code: "+20", label: "🇪🇬 Egypt (+20)" },
  { code: "+237", label: "🇨🇲 Cameroon (+237)" },
  { code: "+228", label: "🇹🇬 Togo (+228)" },
  { code: "+229", label: "🇧🇯 Benin (+229)" },
  { code: "+256", label: "🇺🇬 Uganda (+256)" },
  { code: "+255", label: "🇹🇿 Tanzania (+255)" },
  { code: "+250", label: "🇷🇼 Rwanda (+250)" },
  { code: "+251", label: "🇪🇹 Ethiopia (+251)" },
  { code: "+221", label: "🇸🇳 Senegal (+221)" },
  { code: "+225", label: "🇨🇮 Côte d'Ivoire (+225)" },
  { code: "+260", label: "🇿🇲 Zambia (+260)" },
  { code: "+263", label: "🇿🇼 Zimbabwe (+263)" },
  { code: "+1", label: "🇺🇸 United States / Canada (+1)" },
  { code: "+44", label: "🇬🇧 United Kingdom (+44)" },
  { code: "+353", label: "🇮🇪 Ireland (+353)" },
  { code: "+49", label: "🇩🇪 Germany (+49)" },
  { code: "+33", label: "🇫🇷 France (+33)" },
  { code: "+34", label: "🇪🇸 Spain (+34)" },
  { code: "+39", label: "🇮🇹 Italy (+39)" },
  { code: "+31", label: "🇳🇱 Netherlands (+31)" },
  { code: "+61", label: "🇦🇺 Australia (+61)" },
  { code: "+971", label: "🇦🇪 United Arab Emirates (+971)" },
  { code: "+966", label: "🇸🇦 Saudi Arabia (+966)" },
  { code: "+91", label: "🇮🇳 India (+91)" },
  { code: "+86", label: "🇨🇳 China (+86)" },
];

const INPUT = "input-field";
const LABEL = "block font-body text-sm font-extrabold text-white mb-1.5";

function EnrolModal({ isOpen, onClose, course }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "+234",
    phone: "",
    childName: "",
    childAge: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const updateField = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (window.fbq) {
      window.fbq("track", "InitiateCheckout", {
        value: Number(course.price),
        currency: "NGN",
        content_name: course.title,
        content_type: "product",
      });
    }

    try {
      const res = await fetch("/api/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, courseSlug: course.slug }),
      });
      const rawText = await res.text();
      let data;
      try {
        data = JSON.parse(rawText);
      } catch {
        console.error("[checkout] non-JSON response from /api/create-checkout:", res.status, rawText.slice(0, 500));
        throw new Error(`Server error (status ${res.status}). Please try again in a moment.`);
      }
      if (!res.ok || !data.authorizationUrl) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      window.location.href = data.authorizationUrl;
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto py-10">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enrol-title"
        className="relative bg-panel text-white rounded-4xl border border-white/15 w-full max-w-md p-7 sm:p-8 z-10 my-auto"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X size={22} />
        </button>
        <p className="font-body text-sm font-extrabold text-white/70 mb-1">
          Enrol your child
        </p>
        <h3 id="enrol-title" className="font-cherry text-h3 mb-1 pr-10">
          {course.title}
        </h3>
        <p className="font-body font-extrabold text-yellow mb-7">
          ₦{course.price.toLocaleString()}
          <span className="font-semibold text-white/70"> per child</span>
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="enrol-firstName" className={LABEL}>
                First Name
              </label>
              <input
                required
                className={INPUT}
                value={form.firstName}
                onChange={updateField("firstName")}
                id="enrol-firstName"
              />
            </div>
            <div>
              <label htmlFor="enrol-lastName" className={LABEL}>
                Last Name
              </label>
              <input
                required
                className={INPUT}
                value={form.lastName}
                onChange={updateField("lastName")}
                id="enrol-lastName"
              />
            </div>
          </div>
          <div>
            <label htmlFor="enrol-email" className={LABEL}>
              Email Address
            </label>
            <input
              required
              type="email"
              className={INPUT}
              value={form.email}
              onChange={updateField("email")}
                id="enrol-email"
            />
          </div>
          <div>
            <label htmlFor="enrol-phone" className={LABEL}>
              Phone Number
            </label>
            <div className="flex gap-2">
              <select
                className="w-[9.75rem] shrink-0 rounded-2xl border-2 border-white/15 bg-ink px-2 font-body text-sm font-semibold text-white focus:border-yellow focus:outline-none"
                aria-label="Country code"
                value={form.countryCode}
                onChange={updateField("countryCode")}
              >
                {COUNTRY_CODES.map(({ code, label }) => (
                  <option key={code} value={code}>
                    {label}
                  </option>
                ))}
              </select>
              <input
                required
                type="tel"
                placeholder="Phone number"
                className={INPUT}
                value={form.phone}
                onChange={updateField("phone")}
                id="enrol-phone"
              />
            </div>
          </div>
          <div>
            <label htmlFor="enrol-childName" className={LABEL}>
              Child's Full Name
            </label>
            <input
              required
              className={INPUT}
              value={form.childName}
              onChange={updateField("childName")}
                id="enrol-childName"
            />
          </div>
          <div>
            <label htmlFor="enrol-childAge" className={LABEL}>
              Child's Age
            </label>
            <input
              required
              type="number"
              min="7"
              max="16"
              aria-describedby="enrol-childAge-hint"
              className={INPUT}
              value={form.childAge}
              onChange={updateField("childAge")}
                id="enrol-childAge"
            />
            <p id="enrol-childAge-hint" className="mt-1 font-body text-xs text-white/70">
              Courses are for ages 7 to 16.
            </p>
          </div>
          {error && (
            <p role="alert" className="rounded-2xl bg-white px-4 py-3 font-body text-sm font-bold text-ink">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full border-2 border-ink bg-yellow px-6 py-3.5 font-body text-[1.0625rem] font-extrabold text-ink shadow-press transition-[transform,box-shadow] duration-150 hover:-translate-y-px active:translate-y-1 active:shadow-none disabled:translate-y-0 disabled:opacity-60"
          >
            {loading
              ? "Redirecting to secure checkout…"
              : `Continue to Payment of ₦${course.price.toLocaleString()}`}
          </button>
          <p className="flex items-center justify-center gap-1.5 text-center font-body text-xs font-semibold text-white/65">
            <Lock size={13} /> Secure checkout with Paystack
          </p>
        </form>
      </div>
    </div>
  );
}

// Two modes share this layout:
//   "track"    (/courses/<programme>): evergreen detail, available all year.
//              No dates, fees or checkout. The CTA follows the programme's
//              enrolment status (notify me, campaign page, waitlist...).
//   "campaign" (/courses/<programme>/enrol): dates, fee and the existing
//              Paystack checkout. Only renders while the programme is
//              "open" with a campaign URL; otherwise it redirects.
export default function CourseLandingPage({ course, mode = "track" }) {
  const [modalOpen, setModalOpen] = useState(false);
  const track = COURSES.find((c) => c.title === course.title);
  const state = enrolmentState(track);
  const campaign = mode === "campaign";
  const cohort = course.cohortId
    ? findCohort(track?.id, course.cohortId)
    : null;

  if (campaign && !isCampaignOpen(track)) {
    return <Navigate to={track?.href || "/haven-academy"} replace />;
  }

  const enrolBtn = (variant = "primary", label) =>
    campaign ? (
      <Button variant={variant} size="lg" onClick={() => setModalOpen(true)}>
        {label || `Enrol my child for ₦${course.price.toLocaleString()}`}
      </Button>
    ) : (
      <ButtonLink to={state.action.href} variant={variant} size="lg">
        {state.action.label}
      </ButtonLink>
    );

  const glance = [
    ...(campaign && course.schedule?.dateLabel
      ? [{ label: "Starts", value: course.schedule.dateLabel }]
      : []),
    { label: "Duration", value: track.duration },
    ...(campaign && course.schedule?.sessions
      ? [{ label: "Sessions", value: course.schedule.sessions }]
      : []),
    { label: "Ages", value: "7 to 16" },
    { label: "Groups", value: "7 to 11 and 12 to 16" },
    { label: "Format", value: "Live online via Zoom" },
    ...(campaign ? [] : [{ label: "Enrolment", value: state.label }]),
  ];

  const faqs = [...(course.faqs || []), ...SHARED_FAQS];

  return (
    <div className="dh-background-icons min-h-screen bg-ink font-body text-white">
      <Seo
        title={campaign ? `Enrol in ${course.title}` : course.title}
        description={course.seoDescription || course.intro}
        path={campaign ? `${track.href}/enrol` : track?.href}
      />

      {/* HEADER: logo plus an always-visible CTA */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <img src={discoveryHavenLogo} alt="" className="h-9 w-9 object-contain" />
            <span className="font-logo text-xl text-white">Discovery Haven</span>
          </Link>
          {campaign ? (
            <div className="flex items-center gap-4">
              <span className="hidden font-body font-extrabold sm:block">
                ₦{course.price.toLocaleString()}
              </span>
              <Button size="sm" onClick={() => setModalOpen(true)}>
                Enrol now
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <span className="hidden font-body text-sm font-bold text-white/80 md:block">
                {state.label}
              </span>
              <ButtonLink to={state.action.href} size="sm">
                <span className="sm:hidden">Updates</span>
                <span className="hidden sm:inline">{state.action.label}</span>
              </ButtonLink>
            </div>
          )}
        </div>
      </header>

      {/* HERO */}
      <section className="px-5 pb-20 pt-14 sm:px-8 md:pb-28 md:pt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <SectionLabel>{`Haven Academy · ${track.subtitle}`}</SectionLabel>
            <h1 className="mb-6 mt-2 font-cherry text-h1">{course.headline}</h1>
            <p className="mb-10 max-w-prose font-body text-lead text-white/85">
              {course.intro}
            </p>
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
              {enrolBtn("primary")}
              <a
                href={CALL_HREF}
                className="inline-flex min-h-[44px] items-center font-body font-extrabold text-white underline decoration-turquoise decoration-[3px] underline-offset-[6px] transition-colors hover:text-turquoise"
              >
                Book a call
              </a>
            </div>
          </motion.div>

          <motion.div
            className="rounded-4xl bg-turquoise p-7 text-ink sm:p-8"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.15 }}
          >
            <p className="mb-3 font-body text-sm font-extrabold">At a glance</p>
            <dl className="divide-y divide-ink/15">
              {glance.map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-6 py-3.5">
                  <dt className="font-body text-[0.9375rem] font-semibold text-ink/75">{label}</dt>
                  <dd className="text-right font-body text-[0.9375rem] font-extrabold">{value}</dd>
                </div>
              ))}
            </dl>
            {campaign && course.schedule?.investment && (
              <div className="mt-3 flex items-end justify-between gap-4 border-t border-ink/15 pt-6">
                <div>
                  <p className="font-body text-sm font-semibold text-ink/75">Fee</p>
                  <p className="font-cherry text-h3">{course.schedule.investment}</p>
                </div>
                <span className="pb-1 font-body text-sm font-semibold text-ink/75">per child</span>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* PROGRAMME SECTIONS: the brief's copy blocks, in order */}
      <section className="bg-panel px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-6xl divide-y divide-white/10">
          {course.sections.map((row) => (
            <motion.div
              key={row.title}
              className="grid gap-6 py-12 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-12 md:py-16"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={useViewport}
            >
              <h2 className="font-cherry text-h3 md:col-span-5">{row.title}</h2>
              <div className="space-y-4 font-body text-lead text-white/80 md:col-span-7">
                {[].concat(row.body).map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CAMPAIGN: schedule and fee, campaign images and Q&A */}
      {campaign && (
        <section className="px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-5xl">
            <SectionHeading label={course.title} title="Schedule and fee" />
            <div className="grid items-stretch gap-5 lg:grid-cols-[1.4fr_1fr]">
              <dl className="divide-y divide-white/10 rounded-4xl border border-white/10 bg-panel px-6 py-2 sm:px-8">
                {glance.map(({ label, value }) => (
                  <div key={label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <dt className="font-body text-sm font-bold text-white/65">{label}</dt>
                    <dd className="font-body font-bold sm:text-right">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col rounded-4xl bg-yellow p-8 text-ink sm:p-10">
                <p className="font-body text-sm font-extrabold">Fee</p>
                <p className="mt-2 font-cherry text-h1">{course.schedule.investment}</p>
                <p className="mt-2 font-body font-semibold text-ink/80">
                  Per child, for the full {track.duration}
                </p>
                <div className="mt-auto pt-10">
                  <Button variant="ink" size="lg" className="w-full" onClick={() => setModalOpen(true)}>
                    Reserve my child’s place
                  </Button>
                  <p className="mt-4 flex items-center justify-center gap-1.5 font-body text-sm font-semibold text-ink/75">
                    <Lock size={14} aria-hidden="true" /> Secure checkout with Paystack
                  </p>
                </div>
              </div>
            </div>

            {course.campaignImages?.length > 0 && (
              <div className="mt-16 grid gap-6 sm:grid-cols-2">
                {course.campaignImages.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-3xl"
                  />
                ))}
              </div>
            )}

            {course.campaignQanda?.length > 0 && (
              <div className="mt-16">
                <h2 className="mb-6 font-cherry text-h3">About this group</h2>
                <FaqList items={course.campaignQanda} idPrefix="campaign" />
              </div>
            )}
          </div>
        </section>
      )}

      {/* COHORT GALLERY LINK */}
      {cohort && (
        <section className="px-5 py-20 sm:px-8 md:py-28">
          <motion.div
            className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.2fr_1fr]"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            <div>
              <SectionLabel>{`${cohort.title} · ${cohort.dateLabel}`}</SectionLabel>
              <h2 className="mb-5 font-cherry text-h2">{course.cohortHeading}</h2>
              <p className="mb-8 max-w-prose font-body text-lead text-white/80">
                {course.cohortBody}
              </p>
              <ButtonLink to={cohort.href} variant="secondary" size="lg">
                Open the cohort gallery <ArrowRight size={18} aria-hidden="true" />
              </ButtonLink>
            </div>
            <Link
              to={cohort.href}
              className="block aspect-[4/3] overflow-hidden rounded-4xl"
              aria-label={`${cohort.title} gallery`}
            >
              {cohort.created[0] ? (
                <img
                  src={cohort.created[0].src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <MediaPending title={cohort.title} note={cohort.dateLabel} tone="yellow" />
              )}
            </Link>
          </motion.div>
        </section>
      )}

      {/* EXTRA: programme-specific blocks after the gallery (e.g. anthology) */}
      {course.extra && (
        <section className="bg-panel px-5 py-20 sm:px-8 md:py-28">
          <motion.div
            className="mx-auto max-w-3xl text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            <h2 className="mb-5 font-cherry text-h2">{course.extra.title}</h2>
            <p className="font-body text-lead text-white/80">{course.extra.body}</p>
          </motion.div>
        </section>
      )}

      {/* NEXT GROUP */}
      {!campaign && (
        <section className="bg-yellow px-5 py-20 text-ink sm:px-8 md:py-24">
          <motion.div
            className="mx-auto max-w-3xl text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            <p className="mb-4 font-body text-sm font-extrabold">{state.label}</p>
            <h2 className="mb-5 font-cherry text-h2">{course.nextGroupTitle}</h2>
            <p className="mx-auto mb-9 max-w-prose font-body text-lead text-ink/85">
              {state.status === "open"
                ? "Enrolment is open. See the dates, fee and registration details."
                : "Join the Parent Community to hear when the next group opens."}
            </p>
            {enrolBtn("ink")}
          </motion.div>
        </section>
      )}

      {/* FAQ */}
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={useViewport}>
            <SectionLabel>FAQs</SectionLabel>
            <h2 className="mb-5 mt-2 font-cherry text-h2">Common questions</h2>
            <p className="mb-6 max-w-sm font-body text-white/80">
              Can’t find your answer? Pick a time to talk with us.
            </p>
            <ButtonLink to={CALL_HREF} variant="outline">
              Book a call
            </ButtonLink>
          </motion.div>
          <FaqList items={faqs} />
        </div>
      </section>

      {/* FINAL CTA (campaign) */}
      {campaign && (
        <section className="bg-yellow px-5 py-20 text-center text-ink sm:px-8 md:py-24">
          <h2 className="mb-10 font-cherry text-h2">Ready to join {course.title}?</h2>
          {enrolBtn("ink")}
        </section>
      )}

      {campaign && (
        <EnrolModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          course={course}
        />
      )}
    </div>
  );
}
