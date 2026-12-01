import { cn } from "../../lib/utils";

// A small "sticker" tag above a section heading. Yellow by default; use
// tone="ink" when it sits on a yellow or turquoise band.
export function SectionLabel({ children, className, tone = "yellow" }) {
  const tones = {
    yellow: "bg-yellow text-ink",
    turquoise: "bg-turquoise text-ink",
    ink: "bg-ink text-white",
  };
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 -rotate-2 rounded-full px-3.5 py-1 mb-5 font-body text-[0.8125rem] font-extrabold leading-snug shadow-press-sm",
        tones[tone] || tones.yellow,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          tone === "ink" ? "bg-yellow" : "bg-ink",
        )}
      />
      {children}
    </p>
  );
}
