import { Download, FileText } from "lucide-react";
import { ButtonLink } from "../components/ui/Button";
import { PageHero, Section, SectionHeading } from "../components/ui/Page";
import { motion, fadeUp, stagger, scaleIn, slideLeft, slideRight, useViewport } from "../components/ui/Motion";
import { VALUES } from "../data/content";
import { useFileSize } from "../hooks/useFileSize";
import FounderImg from "../assets/stellaChibuikeEzike.jpg";
import FaithImg from "../assets/faithjosephutuat.jpg";
import ElizabethImg from "../assets/Elizabeth.jpeg";
import companyProfilePdf from "../assets/Discovery Haven — Company Profile.pdf";
import discoveryHavenLogo from "../assets/dh.png";
import { Seo } from "../components/Seo";

// Team profiles from the current site, shortened to role, relevant
// experience and contribution. Confirm each with the person before launch.
// This is not presented as the full or current team.
const TEAM = [
  {
    name: "Faith Joseph Utuat",
    role: "Lead Researcher & Executive Assistant",
    image: FaithImg,
    bio: "Faith has a background in medical biochemistry and public health. At Discovery Haven she supports research, programme design and the systems behind our work.",
  },
  {
    name: "Barimah Elizabeth",
    role: "Resident Facilitator",
    image: ElizabethImg,
    imagePosition: "center 15%",
    bio: "Elizabeth is an educator with experience in early childhood education and educational administration. She facilitates learning both in person and online.",
  },
];

export default function About() {
  const profileSize = useFileSize(companyProfilePdf);

  return (
    <>
      <Seo
        title="Our Story"
        description="Parents are children’s first teachers. Discovery Haven gives families more ways to keep curiosity alive at home, in our programmes and out in the world."
      />

      <PageHero
        label="Our Story"
        title="Learning starts with the people who know them best."
        intro="Parents are children’s first teachers. Discovery Haven gives families more ways to keep curiosity alive at home, in our programmes and out in the world."
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <ButtonLink to="#founder" size="lg">
            Meet our founder
          </ButtonLink>
          <ButtonLink to="/haven-academy" variant="outline" size="lg">
            Explore Haven Academy
          </ButtonLink>
        </div>
      </PageHero>

      {/* WHY WE EXIST */}
      <Section tone="panel">
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="Why Discovery Haven exists" />
          <p className="font-body text-lead text-white/80">
            Stella Chibuike-Ezike loved learning and excelled at school. As she
            grew, she began asking what children need alongside academic
            knowledge: a sense of who they are, the confidence to share ideas
            and opportunities to use what they know. That conviction helped
            shape Discovery Haven.
          </p>
        </div>
      </Section>

      {/* MISSION AND VISION */}
      <Section>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <motion.div
            className="rounded-4xl bg-yellow p-8 text-ink sm:p-10"
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            <h2 className="mb-4 font-cherry text-h3">Our mission</h2>
            <p className="font-body text-lead text-ink/85">
              To help children explore their interests, think clearly, express
              themselves and grow as thoughtful young leaders through learning
              beyond the classroom.
            </p>
          </motion.div>
          <motion.div
            className="rounded-4xl bg-turquoise p-8 text-ink sm:p-10"
            variants={slideRight}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            <h2 className="mb-4 font-cherry text-h3">Our vision</h2>
            <p className="font-body text-lead text-ink/85">
              A world where children have opportunities to discover their
              strengths, use their voices and contribute with confidence and
              care.
            </p>
          </motion.div>
        </div>
      </Section>

      {/* VALUES */}
      <Section tone="panel">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="What we stand for" />
          <motion.ul
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            {VALUES.map((v) => (
              <motion.li
                key={v.title}
                variants={scaleIn}
                className="rounded-3xl border border-white/10 bg-ink p-7"
              >
                <h3 className="mb-3 font-cherry text-h4 text-yellow">{v.title}</h3>
                <p className="font-body leading-relaxed text-white/80">{v.description}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Section>

      {/* FOUNDER */}
      <Section id="founder" className="scroll-mt-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <motion.div variants={slideLeft} initial="hidden" whileInView="show" viewport={useViewport}>
            <h2 className="mb-6 font-cherry text-h2">Meet our founder</h2>
            <p className="font-body text-lead text-white/80">
              Stella Chibuike-Ezike is the founder of Discovery Haven, an
              educator and author of{" "}
              <span className="italic">Family Time Unplugged: Play, Connect, Explore</span>.
              She brings experience in building products and services to
              designing learning experiences for children and families.
            </p>
          </motion.div>
          <motion.figure
            className="flex flex-col items-center text-center"
            variants={slideRight}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            <img
              src={FounderImg}
              alt="Stella Chibuike-Ezike"
              loading="lazy"
              decoding="async"
              width="288"
              height="288"
              className="mb-6 h-72 w-72 rounded-full object-cover ring-8 ring-yellow"
            />
            <figcaption>
              <span className="block font-cherry text-h3">Stella Chibuike-Ezike</span>
              <span className="block font-body text-sm font-bold text-yellow">Founder</span>
            </figcaption>
          </motion.figure>
        </div>
      </Section>

      {/* TEAM */}
      <Section tone="panel">
        <div className="mx-auto max-w-5xl">
          <SectionHeading title="The people behind the Haven" />
          <motion.ul
            className="grid grid-cols-1 gap-6 sm:grid-cols-2"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            {TEAM.map((member) => (
              <motion.li
                key={member.name}
                variants={scaleIn}
                className="rounded-3xl border border-white/10 bg-ink p-8"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  style={{ objectPosition: member.imagePosition || "center" }}
                  className="mb-5 h-[200px] w-[200px] rounded-2xl object-cover"
                />
                <h3 className="mb-1 font-cherry text-h4">{member.name}</h3>
                <p className="mb-4 font-body text-sm font-bold text-yellow">{member.role}</p>
                <p className="font-body leading-relaxed text-white/80">{member.bio}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Section>

      {/* COMPANY PROFILE */}
      <Section>
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <motion.div variants={slideLeft} initial="hidden" whileInView="show" viewport={useViewport}>
            <h2 className="mb-6 font-cherry text-h2">Discovery Haven in one document</h2>
            <p className="mb-9 max-w-prose font-body text-lead text-white/80">
              Download our company profile for a picture of who we are, what
              we offer and how we work with families, schools and partners.
            </p>
            <a
              href={companyProfilePdf}
              download="Discovery Haven - Company Profile.pdf"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-ink bg-yellow px-7 py-3.5 font-body text-[1.0625rem] font-extrabold text-ink shadow-press transition-[transform,box-shadow] duration-150 hover:-translate-y-px active:translate-y-1 active:shadow-none"
            >
              <Download size={20} aria-hidden="true" />
              Download company profile
            </a>
            <p className="mt-5 font-body text-sm font-semibold text-white/70">
              PDF{profileSize ? `, ${profileSize}` : ""}
            </p>
          </motion.div>

          <motion.a
            href={companyProfilePdf}
            download="Discovery Haven - Company Profile.pdf"
            aria-label="Download the Discovery Haven company profile"
            className="group relative mx-auto block w-[calc(100%-1rem)] max-w-[16rem] sm:max-w-sm"
            variants={slideRight}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-4xl bg-yellow" />
            <div className="relative flex aspect-[3/4] flex-col justify-between rounded-4xl bg-turquoise p-8 text-ink transition-transform duration-300 group-hover:-rotate-1">
              <img src={discoveryHavenLogo} alt="" className="h-14 w-14 object-contain" />
              <div>
                <p className="mb-3 font-body text-sm font-extrabold">Discovery Haven Kids Co. Ltd</p>
                <p className="font-cherry text-h2 leading-none">Company Profile</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-body text-sm font-bold">
                  <FileText size={16} aria-hidden="true" /> PDF
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white transition-transform group-hover:translate-y-0.5">
                  <Download size={20} aria-hidden="true" />
                </span>
              </div>
            </div>
          </motion.a>
        </div>
      </Section>

      {/* WHO CAN JOIN */}
      <Section tone="yellow" className="text-center">
        <motion.div
          className="mx-auto max-w-3xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={useViewport}
        >
          <h2 className="mb-5 font-cherry text-h2">Who can join?</h2>
          <p className="mx-auto mb-9 max-w-prose font-body text-lead text-ink/85">
            Courses welcome ages 7 to 16, in two age groups. Selected
            experiences welcome children from age 4.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <ButtonLink to="/haven-academy" variant="ink" size="lg">
              Explore Haven Academy
            </ButtonLink>
            <ButtonLink to="/explore" variant="outline" size="lg" className="border-ink text-ink hover:bg-ink hover:text-white">
              Explore Experiences
            </ButtonLink>
          </div>
        </motion.div>
      </Section>
    </>
  );
}
