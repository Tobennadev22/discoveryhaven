import CourseLandingPage from "./CourseLandingPage";

// Evergreen programme page. Dates and fee belong to `schedule` and only
// show on the campaign page (/courses/curiosity-box/enrol) while
// enrolment is open. February 2027 appeared in the old listing; confirm
// it before adding it as `dateLabel`.
const COURSE = {
  slug: "curiosity-box",
  title: "The Curiosity Box",
  price: 50000,
  headline: "Follow the question. See where it takes you.",
  intro:
    "A four-week virtual exploration of science, art and critical thinking for ages 7 to 11 and 12 to 16.",
  sections: [
    {
      title: "Think like an investigator. Create like an artist.",
      body: "Children explore connections between scientific questions and creative ideas. They use clues, observations and discussion to explain their thinking.",
    },
    {
      title: "What happens in class?",
      body: "Investigations, artwork analysis, logic puzzles and collaborative thinking challenges. Children observe, ask questions, compare possibilities and share what they discover.",
    },
    {
      title: "What children practise",
      body: "Using evidence, explaining a line of reasoning, looking at art from different perspectives and working through a challenge with others.",
    },
    {
      // The planned digital thinking portfolio: confirm its delivery
      // format before describing it as an included output.
      title: "A record of their discoveries",
      body: "Along the way, children keep investigation notes, art observations, creative thinking maps and reflections.",
    },
    {
      title: "How it works",
      body: "Live online via Zoom over four weeks, in separate groups for ages 7 to 11 and 12 to 16. Exact dates and times are published when the next group is confirmed.",
    },
  ],
  nextGroupTitle: "Hear about the next group",
  faqs: [
    {
      q: "Does my child need to be good at science?",
      a: "No. The programme welcomes children who enjoy asking questions and trying ideas.",
    },
    {
      q: "Does my child need to be good at art?",
      a: "No. Children use art to explore and express ideas. The focus is on their thinking and participation.",
    },
  ],
  schedule: {
    dateLabel: "",
    sessions: "Saturdays · 90 minutes",
    investment: "₦50,000",
  },
  campaignQanda: [],
};

export default function CuriosityBox({ mode }) {
  return <CourseLandingPage course={COURSE} mode={mode} />;
}
