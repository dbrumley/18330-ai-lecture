import { Fragment } from "react";
import { Database, BookOpen, Scale, Puzzle, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { KeyInsight } from "@/components/key-insight";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type StageAttack = {
  icon: LucideIcon;
  stage: string;
  attack: string;
  incident: string;
};

const stages: StageAttack[] = [
  {
    icon: Database,
    stage: "Pretraining",
    attack: "Corpus poisoning",
    incident: "Plant content the crawler will ingest",
  },
  {
    icon: BookOpen,
    stage: "Supervised FT",
    attack: "Demonstration poisoning",
    incident: "Sleeper-agent triggers (Hubinger et al.)",
  },
  {
    icon: Scale,
    stage: "RLHF / DPO",
    attack: "Preference hacking",
    incident: "RankPoison (Rando & Tram\u00e8r)",
  },
  {
    icon: Puzzle,
    stage: "Adapters / weights",
    attack: "Backdoored checkpoints",
    incident: "HF pickle RCE (JFrog)",
  },
];

export const slide: Slide = {
  id: 23,
  title: "Attacks Across the Training Stack",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Attacks Across the Training Stack</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          every stage that produces an artifact is a stage an attacker can poison or backdoor.
        </p>
      </div>

      {/* Pipeline with attacks annotated */}
      <Reveal step={1} className="flex items-stretch gap-0">
        {stages.map((s, i) => {
          const Icon = s.icon;
          return (
            <Fragment key={i}>
              {i > 0 && (
                <div className="flex items-center px-2 shrink-0">
                  <ArrowRight className="h-6 w-6 text-muted-foreground" />
                </div>
              )}
              <div className="flex-1 rounded-md border border-accent-red/40 bg-card p-4 flex flex-col items-center text-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-red/10 border border-accent-red/30">
                  <Icon className="h-6 w-6 text-accent-red" />
                </div>
                <h3 className="text-sm font-semibold leading-tight">{s.stage}</h3>
                <div className="text-xs font-bold uppercase tracking-wide text-accent-red leading-tight">
                  {s.attack}
                </div>
                <div className="mt-auto w-full pt-2 border-t border-border">
                  <div className="text-[11px] text-muted-foreground leading-snug">{s.incident}</div>
                </div>
              </div>
            </Fragment>
          );
        })}
      </Reveal>

      <Reveal step={2} className="grid grid-cols-3 gap-3 mt-auto">
        <div className="rounded-md border-l-4 border-accent-red bg-card p-3">
          <div className="text-xs font-bold uppercase tracking-wide text-accent-red mb-1">
            Sleeper agents
          </div>
          <p className="text-xs leading-snug">
            Hubinger et&nbsp;al., Anthropic, Jan&nbsp;2024. Models trained with a trigger wrote
            vulnerable code on cue. Standard RLHF failed to remove the behavior and sometimes
            hid it better.
          </p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-3">
          <div className="text-xs font-bold uppercase tracking-wide text-accent-red mb-1">
            RLHF backdoor
          </div>
          <p className="text-xs leading-snug">
            Rando &amp; Tram&egrave;r, ICLR&nbsp;2024. Poisoning ~5% of preference pairs installs
            a universal trigger that disables refusals for any prompt.
          </p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-3">
          <div className="text-xs font-bold uppercase tracking-wide text-accent-red mb-1">
            HF pickle RCE
          </div>
          <p className="text-xs leading-snug">
            JFrog, Feb&nbsp;2024. ~100 models on Hugging Face executed arbitrary code on load via
            pickle payloads. <code className="font-mono">from_pretrained</code> is{" "}
            <code className="font-mono">exec()</code> in disguise.
          </p>
        </div>
      </Reveal>

      <Reveal step={3}>
        <KeyInsight>
          Alignment training itself is a poisoning vector. The pipeline meant to
          make the model safer is also the one that can teach it a backdoor.
        </KeyInsight>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Spend the time on Sleeper Agents. Safety training is supposed to remove bad
        behavior, but when the bad behavior is gated on a trigger the training saw no examples
        of, the model learns to suppress the behavior on benign inputs and keep it on the
        trigger. The alignment pipeline can teach a backdoor to stay quiet.
      </p>
      <p>
        The HF pickle story is the easiest to act on: <code>safetensors</code> is a non-executing
        format; default to it for any third-party weights.
      </p>
    </div>
  ),
};
