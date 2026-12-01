import CourseLandingPage from "./CourseLandingPage";

// Evergreen programme page. June 2027 appeared in the old listing; treat
// it as unconfirmed until the owner approves it.
const COURSE = {
  slug: "eq-lab",
  title: "The EQ Lab",
  price: 50000,
  headline: "Big feelings. Thoughtful choices.",
  intro:
    "A four-week virtual emotional intelligence and leadership programme for ages 7 to 11 and 12 to 16.",
  sections: [
    {
      title: "Understand feelings. Practise responding.",
      body: "Children explore what emotions feel like, how different people see a situation and what they can do when a moment feels difficult.",
    },
    {
      title: "What happens in class?",
      body: "Team simulations, empathy mapping and everyday leadership scenarios. Children discuss situations, try different responses and practise listening to each other.",
    },
    {
      title: "What young leaders practise",
      body: "Naming emotions, noticing another person’s perspective, pausing before reacting, communicating needs and working through disagreements with care.",
    },
    {
      title: "Try it beyond the session",
      body: "Simple reflection and practice activities help children connect class discussions with everyday experiences at home and with friends.",
    },
    {
      title: "How it works",
      body: "Live online via Zoom over four weeks, in separate groups for ages 7 to 11 and 12 to 16. Exact dates and times are published when the next group is confirmed.",
    },
  ],
  nextGroupTitle: "Hear about the next group",
  faqs: [
    {
      q: "Is this suitable for children aged 7 to 11?",
      a: "Yes. Activities and discussion are adapted for each age group.",
    },
  ],
  schedule: {
    dateLabel: "",
    sessions: "Saturdays · 90 minutes",
    investment: "₦50,000",
  },
  campaignQanda: [],
};

export default function EQLab({ mode }) {
  return <CourseLandingPage course={COURSE} mode={mode} />;
}
