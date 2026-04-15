import { Crosshair, Layers, Network, Shield, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Slide } from "@/types/slides";

type Recap = {
  icon: LucideIcon;
  color: string;
  label: string;
  takeaway: string;
};

const recap: Recap[] = [
  {
    icon: Layers,
    color: "text-accent-blue",
    label: "The Landscape",
    takeaway: "AI is a goal, not a technique. ML is one mechanism among many.",
  },
  {
    icon: Network,
    color: "text-accent-teal",
    label: "Anatomy",
    takeaway:
      "Modern AI is a system: training stack, context window, tools, agents. Each layer is attack surface.",
  },
  {
    icon: Shield,
    color: "text-accent-red",
    label: "Securing AI",
    takeaway:
      "Classical adversarial ML still bites. Prompts, tools, memory, and plans are the new attack primitives.",
  },
  {
    icon: Crosshair,
    color: "text-accent-yellow",
    label: "Offense Using AI",
    takeaway:
      "CGC &rarr; AIxCC &rarr; commercial market. Autonomous cyber is shipping.",
  },
  {
    icon: ShieldCheck,
    color: "text-accent-green",
    label: "Defense Using AI",
    takeaway:
      "AI-driven patching, SOC triage, and governance. The compliance clock is running.",
  },
];

export const slide: Slide = {
  id: 45,
  title: "TL;DR",
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">TL;DR</h2>

      {/* The headline claim */}
      <div className="rounded-md border-2 border-accent-blue bg-accent-blue/5 p-5">
        <p className="text-3xl font-bold leading-tight">
          <span className="text-accent-blue">AI fluency is increasingly a requirement</span> in
          security work.
        </p>
        <p className="text-base text-muted-foreground mt-2 leading-snug">
          The baseline for many security roles &mdash; offense and defense &mdash; appears to be
          shifting to include knowing how these systems work, where they fail, and how to build
          on them. How fast and how far that shift goes is still open, but the direction is
          visible in hiring, tooling, and the research agenda.
        </p>
      </div>

      {/* Recap: 3 on top, 2 centered below, mirroring the agenda layout */}
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-3">
          {recap.slice(0, 3).map((r) => (
            <RecapTile key={r.label} r={r} />
          ))}
        </div>
        <div className="grid grid-cols-6 gap-3">
          <div className="col-span-2 col-start-2">
            <RecapTile r={recap[3]} />
          </div>
          <div className="col-span-2">
            <RecapTile r={recap[4]} />
          </div>
        </div>
      </div>

      <div className="rounded-md border-l-4 border-accent-yellow bg-card p-4 mt-auto">
        <p className="text-base leading-snug">
          For students heading into security roles: the people combining traditional security
          skills with LLM-era literacy are working at the frontiers of AI security research and
          practice today.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Land the one line: <em>AI fluency is increasingly a requirement in security work.</em>{" "}
        Hedged intentionally &mdash; the shift is visible in hiring and research agendas, but
        the final shape of the market is still open. The five-box recap gives students the
        section hooks to remember where everything sits.
      </p>
    </div>
  ),
};

function RecapTile({ r }: { r: Recap }) {
  const Icon = r.icon;
  return (
    <div className="flex h-full items-start gap-3 rounded-md border border-border bg-card p-4">
      <Icon className={`h-6 w-6 shrink-0 mt-0.5 ${r.color}`} />
      <div className="space-y-1">
        <div className={`text-sm font-bold uppercase tracking-wide ${r.color}`}>
          {r.label}
        </div>
        <p
          className="text-sm leading-snug"
          dangerouslySetInnerHTML={{ __html: r.takeaway }}
        />
      </div>
    </div>
  );
}
