import {
  HybridIcon,
  LearningIcon,
  OptimizationIcon,
  PhysicalIcon,
  ProbabilisticIcon,
  ReasoningIcon,
  SearchIcon,
} from "@/components/mechanism-icons";
import type { Slide } from "@/types/slides";

type Mech = {
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  name: string;
  subtitle: string;
};

// Seven mechanism cards laid out 4 + 3 centered below. Grouping is loosely
// "what it does" on top (learning, reasoning, searching, acting) and "how it
// combines or quantifies" on the bottom.
const rowA: Mech[] = [
  { Icon: LearningIcon, name: "Learning", subtitle: "ML" },
  { Icon: ReasoningIcon, name: "Reasoning", subtitle: "symbolic" },
  { Icon: SearchIcon, name: "Search", subtitle: "planning" },
  { Icon: PhysicalIcon, name: "Physical", subtitle: "robotics" },
];

const rowB: Mech[] = [
  { Icon: ProbabilisticIcon, name: "Probabilistic", subtitle: "Bayesian" },
  { Icon: OptimizationIcon, name: "Optimization", subtitle: "efficiency" },
  { Icon: HybridIcon, name: "Hybrid", subtitle: "approaches" },
];

const cardClass =
  "rounded-md border border-border bg-card p-4 flex flex-col items-center gap-3 text-center";
const svgClass = "h-16 w-full text-accent-blue";

function MechCard({ Icon, name, subtitle }: Mech) {
  return (
    <div className={cardClass}>
      <Icon className={svgClass} />
      <div className="text-base font-semibold leading-tight">{name}</div>
      <div className="-mt-1 text-xs text-muted-foreground">{subtitle}</div>
    </div>
  );
}

export const slide: Slide = {
  id: 5,
  title: "What is AI?",
  content: (
    <div className="flex h-full flex-col gap-6">
      <h2 className="text-5xl font-bold tracking-tight">What is AI?</h2>

      {/* Definition + standard reference side-by-side */}
      <div className="grid grid-cols-[2fr_1fr] gap-4">
        <div className="rounded-md border border-border bg-card p-5 flex items-center">
          <p className="text-2xl leading-snug">
            <span className="font-bold text-accent-blue">AI</span> = systems that{" "}
            <strong>perceive</strong>, <strong>reason</strong>, <strong>decide</strong>, or{" "}
            <strong>act</strong> intelligently under uncertainty.
          </p>
        </div>

        <a
          href="https://aima.cs.berkeley.edu/"
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-md border border-border bg-card p-3 flex items-center gap-3 hover:border-accent-blue transition-colors"
        >
          <img
            src="/landscape/russell-norvig.jpg"
            alt="Russell &amp; Norvig, Artificial Intelligence: A Modern Approach"
            className="h-20 w-auto rounded-sm shadow-sm shrink-0"
            loading="lazy"
          />
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-widest text-accent-blue">
              Standard reference
            </div>
            <div className="text-sm font-semibold leading-tight mt-0.5 group-hover:text-accent-blue transition-colors">
              Russell &amp; Norvig
            </div>
            <div className="text-xs text-muted-foreground mt-0.5 leading-snug">
              AI: A Modern Approach &middot; 4th ed.
            </div>
          </div>
        </a>
      </div>

      {/* Mechanisms — 4 on top, 3 centered below */}
      <div className="space-y-3">
        <p className="text-xl text-muted-foreground">That can be implemented via:</p>

        <div className="grid grid-cols-8 gap-3">
          {rowA.map((m, i) => (
            <div
              key={m.name}
              className={`col-span-2 ${i === 0 ? "" : ""}`}
            >
              <MechCard {...m} />
            </div>
          ))}

          {rowB.map((m, i) => (
            <div
              key={m.name}
              className={`col-span-2 ${i === 0 ? "col-start-2" : ""}`}
            >
              <MechCard {...m} />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Anchor the section by widening students&rsquo; frame: AI is a goal (intelligent behavior
        under uncertainty), not a technique. ML dominates the conversation today, but symbolic
        reasoning, search and planning, probabilistic methods, optimization, and physical AI are
        all still AI &mdash; and most production systems combine several.
      </p>
      <p>
        Russell &amp; Norvig is the canonical reference. For this course we only need to
        recognize the families, not master them.
      </p>
    </div>
  ),
};
