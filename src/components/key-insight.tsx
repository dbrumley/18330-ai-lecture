import { Brain } from "lucide-react";

/**
 * A scannable "notice me" callout for the single takeaway line on a slide.
 * Always accent-blue regardless of section, so students learn to recognize
 * the brain-icon + KEY INSIGHT kicker as "the line to remember."
 */
export function KeyInsight({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-md border-l-4 border-accent-blue bg-card p-4 ${className}`}
    >
      <div className="mb-1 flex items-center gap-2">
        <Brain className="h-4 w-4 text-accent-blue" />
        <span className="text-xs font-bold uppercase tracking-widest text-accent-blue">
          Key insight
        </span>
      </div>
      <div className="text-base leading-snug">{children}</div>
    </div>
  );
}
