import { Database, BookOpen, Scale, Puzzle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type Stage = {
  icon: LucideIcon;
  name: string;
  expansion?: string;
  goal: string;
  learnsFrom: string;
  answer: React.ReactNode;
};

// Same question asked after each stage, so students see what each stage adds.
const stages: Stage[] = [
  {
    icon: Database,
    name: "Pretraining",
    goal: "Learn language and facts",
    learnsFrom: "Trillions of tokens of web text, books, code",
    answer: (
      <>
        &hellip;How do I change my username? How do I delete my account?{" "}
        <span className="text-muted-foreground not-italic">(it continues the FAQ page)</span>
      </>
    ),
  },
  {
    icon: BookOpen,
    name: "SFT",
    expansion: "Supervised Fine-Tuning",
    goal: "Act like an assistant",
    learnsFrom: "~10K–100K example conversations written by people",
    answer: <>Go to Settings &rarr; Security &rarr; Reset password.</>,
  },
  {
    icon: Scale,
    name: "RLHF / DPO",
    expansion: "learning from preferences",
    goal: "Prefer helpful, honest, harmless answers",
    learnsFrom: "People ranking pairs of answers",
    answer: (
      <>
        Clearer steps. And for &ldquo;reset <em>my ex&rsquo;s</em> password&rdquo;: a refusal.
      </>
    ),
  },
  {
    icon: Puzzle,
    name: "LoRA adapter",
    expansion: "Low-Rank Adaptation",
    goal: "Specialize cheaply for one domain",
    learnsFrom: "A deployer’s own data, often a few thousand examples",
    answer: <>In the Acme portal, click your avatar, then &ldquo;Security.&rdquo;</>,
  },
];

const cell = "py-3 px-4 flex items-center";

export const slide: Slide = {
  id: 11,
  title: "Training the Model (LLM)",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <div className="space-y-1">
        <h2 className="text-5xl font-bold tracking-tight">Training the Model (LLM)</h2>
        <p className="text-xl text-muted-foreground">What each stage is for</p>
      </div>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          pretraining builds knowledge; every later stage shapes <em>behavior</em>. Same question,
          asked after each stage:{" "}
          <span className="font-mono text-accent-teal">&ldquo;How do I reset my password?&rdquo;</span>
        </p>
      </div>

      <div className="rounded-md border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-[1.3fr_1.4fr_1.6fr_2.2fr] text-xs font-bold uppercase tracking-widest text-muted-foreground">
          <div className="py-2 px-4">Stage</div>
          <div className="py-2 px-4">Goal</div>
          <div className="py-2 px-4">Learns from</div>
          <div className="py-2 px-4">The model now says</div>
        </div>
        {stages.map((s, i) => (
          <Reveal key={s.name} step={i + 1}>
            <div className="grid grid-cols-[1.3fr_1.4fr_1.6fr_2.2fr] border-t border-border">
              <div className={`${cell} gap-3`}>
                <s.icon className="h-7 w-7 shrink-0 text-accent-blue" />
                <div>
                  <div className="text-lg font-semibold leading-tight">{s.name}</div>
                  {s.expansion && (
                    <div className="text-xs text-muted-foreground">{s.expansion}</div>
                  )}
                </div>
              </div>
              <div className={`${cell} text-lg`}>{s.goal}</div>
              <div className={`${cell} text-base text-muted-foreground`}>{s.learnsFrom}</div>
              <div className={`${cell} text-base italic`}>
                <div>{s.answer}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal step={4} className="mt-auto">
        <div className="rounded-md border-l-4 border-accent-blue bg-card p-4">
          <p className="text-lg leading-snug">
            <strong>Poisoning takes a fixed number of examples, not a fraction</strong>: about 250
            documents backdoored models from 600M to 13B parameters. The small later stages are
            even easier to steer.
          </p>
        </div>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The base model is a document completer, not an assistant. Ask it a question and it
        writes the rest of the web page the question probably came from. SFT teaches the format
        of a conversation by imitation. Preference training teaches which of two reasonable
        answers is better, including when to refuse. DPO gets the same effect as RLHF without
        training a separate reward model.
      </p>
      <p>
        The 250-document result is Souly et al., Anthropic + UK AISI + Turing Institute, 2025.
        Their backdoor was benign (a trigger that produces gibberish), but the count held across
        model sizes. Reasoning models (o1, DeepSeek-R1) add RL on problems with checkable answers, such as
        math and code that must pass tests. Adapters are usually trained by whoever deploys the
        model, not the lab, so they are often the least-reviewed weights in the system.
      </p>
    </div>
  ),
};
