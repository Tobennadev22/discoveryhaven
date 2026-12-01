import CourseLandingPage from "./CourseLandingPage";

// Evergreen programme page. The August 2026 group is now in the cohort
// archive (COHORTS in data/content.js).
//
// The August 2026 campaign flyers (src/assets/CreativeQuest1-10.jpg) have
// that group's dates and fee printed on them, so they are no longer
// shown. For the next campaign, add its approved images to
// `campaignImages` as { src, alt } and its dates to `campaignQanda`.
const COURSE = {
  slug: "creative-quest",
  title: "Creative Quest",
  price: 75000,
  headline: "Write a story only you could tell.",
  intro:
    "Turn a spark of an idea into characters, scenes and stories you’re excited to share. Creative Quest gives young writers space to experiment, develop their craft and learn from encouraging feedback.",
  sections: [
    {
      title: "What happens in Creative Quest?",
      body: "Start with an idea. Meet your characters. Build their world. Through writing prompts, guided practice and group discussion, children develop their stories one step at a time.",
    },
    {
      title: "What young writers practise",
      body: "Fiction, creative nonfiction and flash fiction, character development, setting, plot, dialogue, self-editing and thoughtful peer feedback.",
    },
    {
      title: "A place for different voices",
      body: "Some children arrive with notebooks full of stories. Others are still finding their first idea. We give them prompts, encouragement and opportunities to practise.",
    },
    {
      // Add the Certificate of Completion here once the team confirms
      // it is included.
      title: "How the classes work",
      body: "Six weeks, with one live 90-minute Zoom session each week. Separate groups for ages 7 to 11 and 12 to 16. The programme helps each child take one story from idea to final draft.",
    },
  ],
  cohortId: "cohort-1",
  cohortHeading: "Stories from our first cohort",
  cohortBody:
    "Explore class moments, original story covers and excerpts from Creative Quest Cohort 1.",
  // Add a purchase or download button only once publication is confirmed.
  extra: {
    title: "What the Calabash Carried",
    body: "Stories by young Nigerian writers, brought together through Creative Quest. Explore the voices and ideas behind our 2026 anthology.",
  },
  nextGroupTitle: "Join the next chapter",
  faqs: [
    {
      q: "Does my child need to be a confident writer already?",
      a: "No. Beginners and confident writers can take part. Activities and feedback support children as they develop their writing.",
    },
    {
      q: "What does my child produce?",
      a: "The programme supports each child to develop a story from an initial idea to a final draft. Any anthology selection or publication opportunity has its own confirmed terms.",
    },
  ],
  schedule: {
    dateLabel: "",
    sessions: "Weekly · 90 minutes",
    investment: "₦75,000",
  },
  campaignImages: [],
  campaignQanda: [],
};

export default function CreativeQuest({ mode }) {
  return <CourseLandingPage course={COURSE} mode={mode} />;
}
