import { Lightbulb, Sprout, Bell } from "lucide-react";
import { ButtonLink } from "../components/ui/Button";
import { ParentSignup } from "../components/ui/ParentSignup";
import { PageHero, Section, SectionHeading, FaqList } from "../components/ui/Page";
import { motion, stagger, scaleIn, useViewport } from "../components/ui/Motion";
import { Seo } from "../components/Seo";
import { SITE } from "../data/site";

const BENEFITS = [
  {
    icon: Lightbulb,
    title: "Activities to try together",
    desc: "Simple ideas for conversations, creative challenges and learning at home.",
  },
  {
    icon: Sprout,
    title: "Raising confident young leaders",
    desc: "Practical ideas for building curiosity, confidence and care.",
  },
  {
    icon: Bell,
    title: "Programme updates",
    desc: "Hear when new courses and experiences open for registration.",
  },
];

const FAQS = [
  {
    q: "Is the community only for enrolled families?",
    a: "No. Parents can join whether or not their child has attended a Discovery Haven programme.",
  },
  {
    q: "Can I leave the mailing list?",
    a: "Yes. Use the unsubscribe link in our emails.",
  },
];

export default function HavenTribe() {
  return (
    <>
      <Seo
        title="Parent Community"
        description="Join the Discovery Haven Parent Community for simple activities to try together, ideas for raising confident young leaders and updates on upcoming programmes."
      />

      <PageHero
        label="Parent Community"
        title="Bring a little discovery home."
        intro="Join the Discovery Haven Parent Community for simple activities to try together, ideas for raising confident young leaders and updates on upcoming programmes."
      >
        <ButtonLink to={SITE.communityOptInUrl || "#join"} size="lg">
          Join the parent community
        </ButtonLink>
      </PageHero>

      <Section tone="panel">
        <div className="mx-auto max-w-7xl">
          <motion.ul
            className="grid gap-5 md:grid-cols-3"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            {BENEFITS.map(({ icon: Icon, title, desc }, i) => (
              <motion.li
                key={title}
                variants={scaleIn}
                className={`${i === 1 ? "bg-turquoise" : "bg-yellow"} rounded-4xl p-8 text-ink`}
              >
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h2 className="mb-3 font-cherry text-h3">{title}</h2>
                <p className="font-body leading-relaxed text-ink/85">{desc}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Section>

      {/* The 15-15-15 welcome guide joins this signup once the original
          framework, final resource and delivery email are ready. */}
      <div id="join" className="scroll-mt-24">
        <ParentSignup heading="Join the parent community" />
      </div>

      <Section>
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="FAQs" />
          <FaqList items={FAQS} />
        </div>
      </Section>
    </>
  );
}
