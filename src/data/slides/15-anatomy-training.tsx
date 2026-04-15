import { Fragment } from "react";
import { Database, BookOpen, Scale, Puzzle, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type Stage = {
  icon: LucideIcon;
  name: string;
  input: string;
  output: string;
  artifact: string;
};

const stages: Stage[] = [
  {
    icon: Database,
    name: "Pretraining",
    input: "Web-scale corpus",
    output: "Base model",
    artifact: "base weights",
  },
  {
    icon: BookOpen,
    name: "Supervised FT",
    input: "Demonstrations",
    output: "Instruction model",
    artifact: "SFT checkpoint",
  },
  {
    icon: Scale,
    name: "RLHF / DPO",
    input: "Preference data",
    output: "Aligned model",
    artifact: "aligned checkpoint",
  },
  {
    icon: Puzzle,
    name: "Adapters / LoRA",
    input: "Domain data",
    output: "Specialized model",
    artifact: "adapter weights",
  },
];

export const slide: Slide = {
  id: 15,
  title: "Training Stack",
  reveals: 5,
  content: (
    <div className="flex h-full flex-col gap-6">
      <h2 className="text-5xl font-bold tracking-tight">Training Stack</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          models are built in stages, each producing an artifact you can attack or defend.
        </p>
      </div>

      {/* Pipeline — each stage reveals on its own click */}
      <div className="flex items-stretch gap-0">
        {stages.map((s, i) => {
          const Icon = s.icon;
          const step = i + 1;
          return (
            <Fragment key={i}>
              {i > 0 && (
                <Reveal step={step} className="flex items-center px-2 shrink-0">
                  <ArrowRight className="h-6 w-6 text-accent-blue" />
                </Reveal>
              )}
              <Reveal
                step={step}
                className="flex-1 rounded-md border border-border bg-card p-4 flex flex-col items-center text-center gap-2"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-blue/10 border border-accent-blue/30">
                  <Icon className="h-7 w-7 text-accent-blue" />
                </div>
                <h3 className="text-base font-semibold leading-tight">{s.name}</h3>
                <div className="text-xs text-muted-foreground leading-snug">
                  <div>{s.input}</div>
                  <div className="text-accent-blue">&darr;</div>
                  <div>{s.output}</div>
                </div>
                <div className="mt-auto w-full pt-3 border-t border-border">
                  <div className="text-[11px] uppercase tracking-wide text-muted-foreground mb-0.5">Artifact</div>
                  <div className="text-xs font-mono text-accent-teal">{s.artifact}</div>
                </div>
              </Reveal>
            </Fragment>
          );
        })}
      </div>

      {/* Glossary appears with the first pipeline card so readers can
          reference each acronym the moment it's introduced. */}
      <Reveal step={1} className="text-xs text-muted-foreground text-center leading-relaxed px-2">
        <span className="font-semibold text-accent-blue">SFT</span> Supervised Fine-Tuning
        <span className="mx-2 text-border">·</span>
        <span className="font-semibold text-accent-blue">RLHF</span> Reinforcement Learning from Human Feedback
        <span className="mx-2 text-border">·</span>
        <span className="font-semibold text-accent-blue">DPO</span> Direct Preference Optimization
        <span className="mx-2 text-border">·</span>
        <span className="font-semibold text-accent-blue">LoRA</span> Low-Rank Adaptation
      </Reveal>

      <Reveal step={5} className="grid grid-cols-2 gap-4 mt-auto">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">What it enables</div>
          <p className="text-base">Capability from scale, alignment from preferences</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">What it exposes</div>
          <p className="text-base">Data poisoning, backdoored weights, preference-hacking</p>
        </div>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Each stage is an attack surface. Pretraining poisoning is cheap if you can get content into
        the crawl. SFT and RLHF datasets are smaller and curated but still injectable. Adapter
        weights distributed via Hugging Face have been found to contain backdoors.
      </p>
    </div>
  ),
};
