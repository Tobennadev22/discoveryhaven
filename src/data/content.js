import genesisReport from "../assets/20-Page Report Design Template.pdf";
import coverF3TimeTravel from "../assets/dhslide1.jpg";
import coverBarkAndWhisker from "../assets/dhslide2.jpg";
import coverHardestChoice from "../assets/dhslide3.jpg";
import coverFlyingBook from "../assets/dhslide4.jpg";
import { SITE } from "./site";

export const BRAND = {
  name: "Discovery Haven Kids Co.",
  taglineShort: "Where children come alive.",
  legalName: "Discovery Haven Kids Co. Ltd",
  email: "info@discoveryhaven.org",
  website: "discoveryhaven.org",
  // Two different numbers appear in the old content: (+234) 0916-399-2614
  // here and 09167723140 for WhatsApp. Confirm the intended business
  // phone and WhatsApp numbers with the owner before launch.
  phoneNumber: "(+234) 0916-399-2614",
};

// Main navigation. The same labels are used in the mobile menu.
// "Book a call" is a separate, secondary action (see BOOK_A_CALL).
export const NAV_LINKS = [
  { label: "Haven Academy", href: "/haven-academy" },
  { label: "Experiences", href: "/explore" },
  { label: "Our Story", href: "/about" },
  { label: "Parent Community", href: "/haven-tribe" },
];

// Every Book a call CTA goes straight to the Calendly profile.
export const BOOK_A_CALL = { label: "Book a call", href: SITE.calendlyUrl };

export const AGE_GROUPS = "ages 7 to 11 and 12 to 16";

// The four Haven Academy programmes, always shown in this order.
// Programme details live here; cohorts (dates, galleries) live in COHORTS
// and enrolment status lives in `enrolment`, so each can change on its own.
//
// `enrolment` drives every course CTA (see src/lib/enrolment.js):
//   status:      "between" | "open" | "full" | "ended"
//   campaignUrl: the approved campaign page with dates, fee and
//                registration. Required for "open". The built-in campaign
//                page for a programme is `${href}/enrol` (Paystack checkout).
//   notifyUrl:   programme-specific Systeme.io form, if one exists.
//   waitlistUrl: waitlist for a full group, if one exists.
// Only set "open" once the owner confirms the cohort and its campaign URL.
// `tone` is the card colour: yellow or turquoise, both with ink text.
export const COURSES = [
  {
    id: "curiosity-box",
    title: "The Curiosity Box",
    subtitle: "Science, Art & Critical Thinking",
    activity:
      "Follow a question, gather clues and explain what you discovered.",
    href: "/courses/curiosity-box",
    cta: "Explore The Curiosity Box",
    enrolment: { status: "between", campaignUrl: "", notifyUrl: "", waitlistUrl: "" },
    ages: "7 to 16",
    duration: "4 weeks",
    format: "Live online",
    tone: "turquoise",
    icon: "SearchCheck",
  },
  {
    id: "eq-lab",
    title: "The EQ Lab",
    subtitle: "Emotional Intelligence & Leadership",
    activity:
      "Talk through everyday situations, practise listening and try different responses.",
    href: "/courses/eq-lab",
    cta: "Explore The EQ Lab",
    enrolment: { status: "between", campaignUrl: "", notifyUrl: "", waitlistUrl: "" },
    ages: "7 to 16",
    duration: "4 weeks",
    format: "Live online",
    tone: "yellow",
    icon: "Brain",
  },
  {
    id: "creative-quest",
    title: "Creative Quest",
    subtitle: "Writing & Storytelling",
    activity:
      "Start with an idea, meet your characters and build their world.",
    href: "/courses/creative-quest",
    cta: "Explore Creative Quest",
    enrolment: { status: "between", campaignUrl: "", notifyUrl: "", waitlistUrl: "" },
    ages: "7 to 16",
    duration: "6 weeks",
    format: "Live online",
    tone: "turquoise",
    icon: "PenLine",
  },
  {
    id: "loud-fearless",
    title: "Loud & Fearless",
    subtitle: "Public Speaking & Debate",
    activity:
      "Prepare a speech, answer a surprise question and take a turn in a club role.",
    href: "/courses/loud-fearless",
    cta: "Explore Loud & Fearless",
    enrolment: { status: "between", campaignUrl: "", notifyUrl: "", waitlistUrl: "" },
    ages: "7 to 16",
    duration: "6 weeks",
    format: "Live online",
    tone: "yellow",
    icon: "Mic2",
  },
];

// FAQs shared by every programme page, after its own questions.
export const SHARED_FAQS = [
  {
    q: "How are the age groups organised?",
    a: "Children join separate groups for ages 7 to 11 and 12 to 16.",
  },
  {
    q: "Where do classes take place?",
    a: "Classes take place live online via Zoom.",
  },
  {
    q: "What does my child need?",
    a: "A device with a camera and microphone, a reliable internet connection, a notebook and pen, and a quiet place to take part. Programme-specific materials will be listed before registration.",
  },
  {
    q: "What if my child misses a session?",
    a: "Private session recordings are shared with enrolled families to support review and catch-up. Contact the team if your child needs help with missed work.",
  },
  {
    q: "Are classes recorded?",
    a: "Live sessions are recorded for private learning replays. Recording information is provided during onboarding. Permission for publicity and public clips is requested separately.",
  },
  {
    q: "How do I register?",
    a: "When enrolment opens, follow See dates and registration for the schedule, fee and joining details. Between cohorts, join the Parent Community for programme updates.",
  },
  {
    q: "Can I talk to someone before joining?",
    a: "Yes. Use Book a call to choose an available appointment on our Calendly page.",
  },
];

// Virtual cohorts. One record per cohort, used by both its programme page
// and Experiences, so the same gallery opens from either place.
// `media` holds approved items only: { type: "image", src, alt, caption }
// or { type: "video", src, caption, captionsSrc }.
export const COHORTS = [
  {
    id: "cohort-1",
    programme: "creative-quest",
    title: "Creative Quest · Cohort 1",
    dateLabel: "August 2026",
    href: "/courses/creative-quest/cohorts/cohort-1",
    format: "virtual",
    summary: "",
    // Story covers already shown on the site. Confirm titles, author
    // credits and publication permission before adding excerpts.
    created: [
      { type: "image", src: coverF3TimeTravel, alt: "Story cover: The F3 Time Travel Adventure", caption: "The F3 Time Travel Adventure, by Zika" },
      { type: "image", src: coverBarkAndWhisker, alt: "Story cover: Bark and Whisker's Great Contest", caption: "Bark and Whisker's Great Contest" },
      { type: "image", src: coverHardestChoice, alt: "Story cover: The Hardest Choice", caption: "The Hardest Choice" },
      { type: "image", src: coverFlyingBook, alt: "Story cover: The Girl Who Found the Flying Book", caption: "The Girl Who Found the Flying Book, by Sochikaima" },
    ],
    media: [],
    feedback: [],
  },
  {
    id: "cohort-1",
    programme: "loud-fearless",
    title: "Loud & Fearless · Cohort 1",
    dateLabel: "November 2026",
    href: "/courses/loud-fearless/cohorts/cohort-1",
    format: "virtual",
    summary: "",
    created: [],
    media: [],
    feedback: [],
  },
];

export function findCohort(programme, id) {
  return COHORTS.find((c) => c.programme === programme && c.id === id);
}

// In-person adventures, in the order supplied. Dates are left blank until
// confirmed. Add `cover` and `photos` / `videos` once images are approved.
const ADVENTURE_TITLES = [
  "December Meetup (Festive Fantasy 1.0)",
  "Sparks of Curiosity",
  "Incredible You",
  "Stories in the Wild",
  "Adventures in Amazonia",
  "Festive Fantasy 2.0",
  "Easter Quest",
  "From Metro to Mars",
  "Clay and Culture",
  "Base Camp Kids",
  "Festive Fantasy 3.0",
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[()]/g, "")
    .replace(/\./g, "-")
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export const ADVENTURES = ADVENTURE_TITLES.map((title) => ({
  id: slugify(title),
  title,
  href: `/explore/${slugify(title)}`,
  format: "in-person",
  dateLabel: "",
  summary: "",
  cover: null,
  photos: [],
  videos: [],
}));

export function findAdventure(id) {
  return ADVENTURES.find((a) => a.id === id);
}

// Confirmed upcoming events only, each with date, venue or format, age
// range, fee where relevant and a registration destination. None are
// confirmed at the moment, so pages show the "More adventures" message.
// Shape: { id, title, date, duration, ages, description, price, type,
//          gcalStart: "YYYYMMDD", gcalEnd: "YYYYMMDD", location }
export const EVENTS = [];

// Only events that haven't ended yet (by gcalEnd, YYYYMMDD) are shown.
export function getUpcomingEvents(today = new Date()) {
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  const todayKey = `${y}${m}${d}`;
  return EVENTS.filter((ev) => !ev.gcalEnd || ev.gcalEnd >= todayKey);
}

// Parent testimonials as they appear on the current site. Confirm each
// against the parent's original words, and their permission, before launch.
export const TESTIMONIALS = [
  {
    quote:
      "My daughter completed Creative Quest and came home asking to write every weekend. She published her first story at age 9. Discovery Haven gave her a voice I never knew she had.",
    name: "Adaeze O.",
    role: "Parent, Lagos",
  },
  {
    quote:
      "After Loud & Fearless, my son gave a speech at his school assembly without a single note. The confidence he built in just six weeks was extraordinary.",
    name: "Emeka T.",
    role: "Parent, Abuja",
  },
  {
    quote:
      "The Curiosity Box changed how my daughter approaches problems. She now asks 'why' and 'how' before reacting. That's the kind of thinking that will carry her through life.",
    name: "Fatima A.",
    role: "Parent, Kano",
  },
];

// Headline figures. Every page reads them from here and shows only the
// verified ones. Set `verified: true` (with `basis` and `asOf`) once the
// counting basis and a dated source are agreed.
export const IMPACT_METRICS = [
  { number: "200+", label: "Children reached", verified: true, basis: "", asOf: "" },
  { number: "12+", label: "Programmes", verified: false, basis: "", asOf: "" },
  { number: "3+", label: "Countries", verified: false, basis: "", asOf: "" },
];

export const VERIFIED_METRICS = IMPACT_METRICS.filter((m) => m.verified);

// Proposed plain-language values. Owner approval needed.
export const VALUES = [
  { title: "Curiosity", description: "Ask questions and explore possibilities." },
  { title: "Thoughtful thinking", description: "Consider evidence and explain your ideas." },
  { title: "Care", description: "Understand feelings and treat others with respect." },
  { title: "Belonging", description: "Make room for different voices and ways of learning." },
];

// The privacy link appears automatically once SITE.privacyUrl is set.
export const FOOTER_LINKS = {
  programmes: [
    { label: "Haven Academy", href: "/haven-academy" },
    { label: "Experiences", href: "/explore" },
    { label: "Parent Community", href: "/haven-tribe" },
  ],
  organisation: [
    { label: "Our Story", href: "/about" },
    { label: "Impact", href: "/impact" },
    { label: "Reports", href: "/impact/reports" },
    { label: "Partnerships", href: "/partnership" },
    { label: "Contact", href: "/contact" },
    { label: "Book a call", href: SITE.calendlyUrl },
    ...(SITE.privacyUrl
      ? [{ label: "Privacy notice", href: SITE.privacyUrl }]
      : []),
  ],
};

// Reports on /impact/reports, newest first. Put the PDF in src/assets/ and
// import it above. A report without a `file` shows as "Coming soon".
// The Genesis Report's contents, period and permission for publication
// still need confirming, and its figures should not be repeated on the
// site until they are checked.
export const REPORTS = [
  {
    title: "The Genesis Report",
    period: "2025 to February 2026",
    published: "2026-10-09",
    description:
      "Our first report, looking back at our pilot programmes and what we learned from them.",
    file: genesisReport,
    downloadName: "Discovery Haven - The Genesis Report.pdf",
  },
];
