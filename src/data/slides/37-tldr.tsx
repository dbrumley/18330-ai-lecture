import { Layers, Network, Shield, Crosshair } from "lucide-react";
import type { Slide } from "@/types/slides";

type Recap = {
  icon: typeof Layers;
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
    label: "AI for Security",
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
];

export const slide: Slide = {
  id: 37,
  title: "TL;DR",
  content: (
    <div className="flex h-full flex-col gap-6">
      <h2 className="text-5xl font-bold tracking-tight">TL;DR</h2>

      {/* The headline claim */}
      <div className="rounded-md border-2 border-accent-blue bg-accent-blue/5 p-6">
        <p className="text-3xl font-bold leading-tight">
          <span className="text-accent-blue">AI fluency is going to be a requirement</span> in
          security going forward.
        </p>
        <p className="text-lg text-muted-foreground mt-3 leading-snug">
          Not a specialization. Not a separate track. The baseline for working in security
          &mdash; offense or defense &mdash; is shifting to include knowing how these systems
          work, where they fail, and how to build on them.
        </p>
      </div>

      {/* Recap grid — what we covered */}
      <div className="grid grid-cols-2 gap-3 flex-1">
        {recap.map((r) => {
          const Icon = r.icon;
          return (
            <div
              key={r.label}
              className="rounded-md border border-border bg-card p-4 flex gap-3 items-start"
            >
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
        })}
      </div>

      <div className="rounded-md border-l-4 border-accent-yellow bg-card p-4">
        <p className="text-base leading-snug">
          If you&rsquo;re graduating into security roles: the people who pair traditional
          security skills with LLM-era literacy will be the ones building both the attacks and
          the defenses that matter.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Land the one line: <em>AI fluency is a requirement, not a specialization.</em> Students
        should leave with that as the single take-home from 110 minutes of material. The four-box
        recap gives them the section hooks to remember where everything sits.
      </p>
    </div>
  ),
};
