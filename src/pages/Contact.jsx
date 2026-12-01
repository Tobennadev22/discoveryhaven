import { Mail, Phone, CalendarDays, MessageCircle } from "lucide-react";
import { PageHero, Section } from "../components/ui/Page";
import { motion, stagger, scaleIn, useViewport } from "../components/ui/Motion";
import { Seo } from "../components/Seo";
import { BRAND, BOOK_A_CALL } from "../data/content";
import { SITE } from "../data/site";

// Phone and WhatsApp: the old content lists two different numbers. Both
// come from data, so they can be corrected in one place once confirmed.
const telHref = `tel:${BRAND.phoneNumber.replace(/[^\d+]/g, "").replace("+2340", "+234")}`;

const CARDS = [
  {
    icon: Mail,
    title: "Email us",
    text: BRAND.email,
    href: `mailto:${BRAND.email}`,
    action: "Send an email",
  },
  {
    icon: Phone,
    title: "Call",
    text: BRAND.phoneNumber,
    href: telHref,
    action: "Call us",
  },
  ...(SITE.whatsappNumber
    ? [
        {
          icon: MessageCircle,
          title: "Message us",
          text: `WhatsApp +${SITE.whatsappNumber}`,
          href: `https://wa.me/${SITE.whatsappNumber}`,
          action: "Open WhatsApp",
          external: true,
        },
      ]
    : []),
  {
    icon: CalendarDays,
    title: "Book a call",
    text: "Choose an appointment on our Calendly page.",
    href: BOOK_A_CALL.href,
    action: "Pick a time",
  },
];

const SOCIALS = [
  { label: "Instagram", href: SITE.instagramUrl },
  { label: "Facebook", href: SITE.facebookUrl },
].filter((s) => s.href);

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        description="Ask Discovery Haven about programmes, partnerships or something you’d like to explore."
      />

      <PageHero
        label="Contact"
        title="We’d love to hear from you."
        intro="Ask about programmes, partnerships or something you’d like to explore with Discovery Haven."
      />

      <Section tone="panel">
        <div className="mx-auto max-w-7xl">
          <motion.ul
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            {CARDS.map(({ icon: Icon, title, text, href, action, external }, i) => (
              <motion.li
                key={title}
                variants={scaleIn}
                className={`${i % 2 ? "bg-turquoise" : "bg-yellow"} flex flex-col rounded-4xl p-7 text-ink`}
              >
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h2 className="mb-2 font-cherry text-h4">{title}</h2>
                <p className="mb-6 font-body font-bold text-ink/85 [overflow-wrap:anywhere]">{text}</p>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="mt-auto inline-flex min-h-[44px] w-fit items-center font-body font-extrabold underline decoration-[3px] underline-offset-[6px]"
                >
                  {action}
                </a>
              </motion.li>
            ))}
          </motion.ul>

          {SOCIALS.length > 0 && (
            <div className="mt-14">
              <h2 className="mb-4 font-cherry text-h3">Stay connected</h2>
              <ul className="flex flex-wrap gap-4">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center rounded-full border-2 border-white px-5 font-body font-extrabold hover:bg-white hover:text-ink"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
