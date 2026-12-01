import campingNigeriaLogo from "../assets/campingNigerialogo.png";
import socLogo from "../assets/soc.png";
import schoolofconfidenceLogo from "../assets/schoolofconfidence.png";
import nigeriaMagazineLogo from "../assets/Nigeriamagazine.png";
import { Users, Sparkles, Handshake } from "lucide-react";
import { ButtonLink } from "../components/ui/Button";
import { PageHero, Section, SectionHeading } from "../components/ui/Page";
import { motion, stagger, scaleIn, useViewport } from "../components/ui/Motion";
import { BRAND, BOOK_A_CALL } from "../data/content";
import { Seo } from "../components/Seo";

const enquiryHref = (topic) =>
  `mailto:${BRAND.email}?subject=${encodeURIComponent(`Partnership enquiry: ${topic}`)}`;

// The three partnership paths. Projects are described as opportunities
// until terms are agreed.
const PATHS = [
  {
    icon: Users,
    title: "Support a child’s participation",
    desc: "Discuss sponsoring places in a confirmed programme. We agree the number of places, eligibility, delivery and reporting before inviting payment.",
    tone: "bg-yellow",
  },
  {
    icon: Sparkles,
    title: "Support a programme or experience",
    desc: "Explore sponsorship of a defined learning programme, creative project or in-person adventure. We can discuss the scope, budget and ways to share progress.",
    tone: "bg-turquoise",
  },
  {
    icon: Handshake,
    title: "Create something together",
    desc: "Host a visit, contribute expertise, mentor young creators or design an experience with us.",
    tone: "bg-yellow",
  },
];

// Listed relationships from the current site. Confirm each relationship,
// description and logo permission before launch.
const PARTNERS = [
  { name: "Our Nigeria Publishing", logo: socLogo },
  { name: "Camping Nigeria", logo: campingNigeriaLogo },
  { name: "School of Confidence", logo: schoolofconfidenceLogo },
  { name: "Our Nigeria News Magazine", logo: nigeriaMagazineLogo },
];

export default function Partnership() {
  return (
    <>
      <Seo
        title="Partnerships"
        description="We work with schools and organisations that want children to explore, create and lead beyond the classroom."
      />

      <PageHero
        label="Partnerships"
        title="Let’s create something children will remember."
        intro="We work with schools and organisations that want children to explore, create and lead beyond the classroom."
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <ButtonLink to={enquiryHref("General")} size="lg">
            Discuss a partnership
          </ButtonLink>
          <ButtonLink to={BOOK_A_CALL.href} variant="outline" size="lg">
            Book a call
          </ButtonLink>
        </div>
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
            {PATHS.map(({ icon: Icon, title, desc, tone }) => (
              <motion.li
                key={title}
                variants={scaleIn}
                className={`${tone} flex flex-col rounded-4xl p-8 text-ink`}
              >
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h2 className="mb-3 font-cherry text-h3">{title}</h2>
                <p className="mb-8 font-body leading-relaxed text-ink/85">{desc}</p>
                <a
                  href={enquiryHref(title)}
                  className="mt-auto inline-flex min-h-[44px] w-fit items-center font-body font-extrabold underline decoration-[3px] underline-offset-[6px]"
                >
                  Discuss this<span className="sr-only">: {title}</span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-6xl">
          <SectionHeading align="center" title="People we’ve worked with" />
          <ul className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {PARTNERS.map((p) => (
              <li
                key={p.name}
                className="flex flex-col items-center justify-center gap-4 rounded-3xl bg-white p-6 text-center"
              >
                <img src={p.logo} alt="" loading="lazy" className="h-20 w-full object-contain" />
                <span className="font-body text-sm font-bold text-ink">{p.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="yellow" className="text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 font-cherry text-h2">Let’s talk</h2>
          <p className="mx-auto mb-9 max-w-prose font-body text-lead text-ink/85">
            Discuss a partnership by email, or book a call to talk it through.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <ButtonLink to={enquiryHref("General")} variant="ink" size="lg">
              Discuss a partnership
            </ButtonLink>
            <ButtonLink to={BOOK_A_CALL.href} variant="outline" size="lg" className="border-ink text-ink hover:bg-ink hover:text-white">
              Book a call
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
