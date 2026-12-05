import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, fadeUp, useViewport } from "./Motion";
import { SectionLabel } from "./SectionLabel";
import { cn } from "../../lib/utils";

// Shared page building blocks, so every page uses the same section
// colours, spacing and type.
//
// Section tones:
//   ink        the charcoal canvas (default), white text
//   panel      a slightly raised charcoal, white text
//   yellow     full-colour band, ink text
//   turquoise  full-colour band, ink text
export const TONES = {
  ink: "bg-ink dh-background-icons text-white",
  panel: "bg-panel text-white",
  yellow: "bg-yellow text-ink",
  turquoise: "bg-turquoise text-ink",
};

// Body text colour for each tone, a step softer than headings.
export const BODY = {
  ink: "text-white/80",
  panel: "text-white/80",
  yellow: "text-ink/85",
  turquoise: "text-ink/85",
};

export function isBright(tone) {
  return tone === "yellow" || tone === "turquoise";
}

export function Section({ tone = "ink", className, children, id, ...props }) {
  return (
    <section
      id={id}
      className={cn(TONES[tone], "px-5 py-20 sm:px-8 md:py-28", className)}
      {...props}
    >
      {children}
    </section>
  );
}

// Label, heading and intro at the top of a section.
export function SectionHeading({
  label,
  title,
  intro,
  tone = "ink",
  align = "left",
  as: Heading = "h2",
  className,
  children,
}) {
  const centered = align === "center";
  return (
    <motion.div
      className={cn(centered && "mx-auto text-center", "mb-12 max-w-3xl", className)}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={useViewport}
    >
      {label && (
        <SectionLabel tone={isBright(tone) ? "ink" : "yellow"}>{label}</SectionLabel>
      )}
      <Heading className="font-cherry text-h2">{title}</Heading>
      {intro && (
        <p className={cn("mt-5 font-body text-lead", BODY[tone], centered && "mx-auto", "max-w-prose")}>
          {intro}
        </p>
      )}
      {children}
    </motion.div>
  );
}

// First section of a page. Pages sit under the floating navbar, so the
// hero carries the top padding.
export function PageHero({ label, title, intro, tone = "ink", children, aside }) {
  return (
    <section className={cn(TONES[tone], "overflow-hidden px-5 pb-16 pt-36 sm:px-8 lg:pb-24 lg:pt-44")}>
      <div
        className={cn(
          "mx-auto max-w-7xl",
          aside && "grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16",
        )}
      >
        <motion.div variants={fadeUp} initial="hidden" animate="show" className={cn(!aside && "max-w-4xl")}>
          {label && (
            <SectionLabel tone={isBright(tone) ? "ink" : "yellow"}>{label}</SectionLabel>
          )}
          <h1 className="font-cherry text-h1">{title}</h1>
          {intro && (
            <p className={cn("mt-6 max-w-prose font-body text-lead", BODY[tone])}>{intro}</p>
          )}
          {children && <div className="mt-10">{children}</div>}
        </motion.div>
        {aside && (
          <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.15 }}>
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  );
}

// A heading and paragraph pair, used for the brief's short copy blocks.
export function CopyBlock({ title, children, tone = "ink", className, as: Heading = "h3" }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={useViewport}
    >
      <Heading className="mb-3 font-cherry text-h3">{title}</Heading>
      <div className={cn("space-y-4 font-body text-[1.0625rem] leading-relaxed", BODY[tone])}>
        {children}
      </div>
    </motion.div>
  );
}

function FaqItem({ q, a, id }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-3xl border border-white/10 bg-panel">
      <h3>
        <button
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-body text-[1.0625rem] font-extrabold text-white"
          aria-expanded={open}
          aria-controls={`faq-${id}`}
          onClick={() => setOpen((o) => !o)}
        >
          {q}
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow text-ink">
            {open ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
          </span>
        </button>
      </h3>
      {open && (
        <div
          id={`faq-${id}`}
          className="-mt-1 px-6 pb-6 font-body leading-relaxed text-white/80 [overflow-wrap:anywhere]"
        >
          {a}
        </div>
      )}
    </div>
  );
}

// FAQ accordion. `idPrefix` keeps ids unique when a page has two lists.
export function FaqList({ items, idPrefix = "faq" }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <FaqItem key={item.q} id={`${idPrefix}-${i}`} q={item.q} a={item.a} />
      ))}
    </div>
  );
}

// An image slot that waits for approved media. Shows a branded panel with
// the title instead of a stock or placeholder photo.
export function MediaPending({ title, note = "Photos coming soon", tone = "panel", className }) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col justify-end p-6",
        tone === "yellow" && "bg-yellow text-ink",
        tone === "turquoise" && "bg-turquoise text-ink",
        tone === "panel" && "bg-panelLight text-white",
        className,
      )}
    >
      <p className="font-cherry text-h4 leading-tight">{title}</p>
      <p className={cn("mt-1 font-body text-sm font-bold", tone === "panel" ? "text-white/75" : "text-ink/85")}>
        {note}
      </p>
    </div>
  );
}
