import CourseLandingPage from "./CourseLandingPage";

// Evergreen programme page. Cohort 1 (November 2026) is in the cohort
// archive. Publish the next cohort's confirmed session length and
// schedule in `schedule` with its registration details.
const COURSE = {
  // Matches the slug in api/create-checkout.js and the webhook.
  slug: "loud-and-fearless",
  title: "Loud & Fearless",
  price: 80000,
  headline: "Big ideas deserve to be heard.",
  intro:
    "From a prepared speech to an unexpected question, Loud & Fearless gives children opportunities to organise their thoughts, express themselves and speak with growing confidence.",
  sections: [
    {
      title: "Find your voice through practice",
      body: "Through speeches, games and supportive feedback, children learn to share their ideas with an audience.",
    },
    {
      title: "What young speakers practise",
      body: "Organising a speech, telling a story, supporting an opinion, answering unexpected questions and listening closely to others, along with respectful debate and evidence-based argument.",
    },
    {
      title: "Bring your words to life",
      body: "Explore how your voice, gestures, facial expressions and pauses help an audience understand and connect with your message.",
    },
    {
      title: "Inside a session",
      body: [
        "Prepared Speeches: choose an idea, organise your thoughts and practise delivery.",
        "Table Topics: respond to a surprise question.",
        "Club Roles: introduce speakers, keep time and listen for things worth celebrating.",
      ],
    },
    {
      // Mention the guest panel only where it is confirmed for a cohort.
      title: "Share your progress",
      body: "Each cohort ends with a live virtual showcase. Parents receive the practical details before the event.",
    },
    {
      title: "How it works",
      body: "Six weeks, live online via Zoom. Separate groups for ages 7 to 11 and 12 to 16. The session length and schedule are published with registration details.",
    },
  ],
  cohortId: "cohort-1",
  cohortHeading: "Meet our first cohort",
  cohortBody:
    "Loud & Fearless Cohort 1, November 2026. Showcase highlights will be added after the event and permission review.",
  nextGroupTitle: "Ready for their next speaking adventure?",
  faqs: [
    {
      q: "Is this suitable for a shy child?",
      a: "Children with different levels of confidence can take part. Practice and encouragement help them build their skills over time. Contact us to discuss your child’s participation needs.",
    },
  ],
  schedule: {
    dateLabel: "",
    sessions: "",
    investment: "₦80,000",
  },
  campaignQanda: [],
};

export default function LoudFearless({ mode }) {
  return <CourseLandingPage course={COURSE} mode={mode} />;
}
