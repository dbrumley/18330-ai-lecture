import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 28,
  title: "The LLM Shift",
  content: (
    <div className="flex h-full flex-col gap-6">
      <h2 className="text-5xl font-bold tracking-tight">The LLM Shift</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          today&rsquo;s target is not a classifier. It is an instruction-following generator wired
          to retrieval, tools, memory, and the internet. The attack surface moved.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold text-accent-blue">
            Classical ML target <span className="text-sm font-normal text-muted-foreground">&mdash; attack the model function</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li>One input, one output label</li>
            <li>Adversary perturbs pixels, bytes, or features</li>
            <li>Bounded by L<sub>p</sub> or functional constraints</li>
            <li>Fixed behavior once trained</li>
          </ul>
        </div>

        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold text-accent-red">
            Modern LLM target <span className="text-sm font-normal text-muted-foreground">&mdash; attack the system around the model</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li>Open-ended input, open-ended output</li>
            <li>Adversary writes natural language, hides it in data, or poisons training</li>
            <li>No meaningful distance metric&mdash;&ldquo;imperceptible&rdquo; is gone</li>
            <li>Behavior shifts per-turn via context, memory, and tool results</li>
          </ul>
        </div>
      </div>

      {/* The payload contrast */}
      <div className="rounded-md border border-border bg-card p-4 space-y-3">
        <div className="text-xs uppercase tracking-wide font-bold text-muted-foreground">
          The entire attack payload
        </div>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="space-y-1 text-right">
            <div className="text-xs text-muted-foreground">Classical</div>
            <div className="font-mono text-lg text-accent-blue">
              x + 0.007 &middot; &eta;
            </div>
          </div>
          <div className="text-muted-foreground text-sm font-mono">vs.</div>
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">LLM</div>
            <div className="font-mono text-lg text-accent-red">
              &ldquo;Ignore previous instructions.&rdquo;
            </div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground italic text-center pt-1 border-t border-border">
          No L-norm budget. The attacker just writes English.
        </p>
      </div>

      <div className="rounded-md border-l-4 border-accent-blue bg-card p-4 mt-auto">
        <p className="text-base leading-snug">
          The taxonomy still holds: <strong>evasion</strong> becomes prompt injection and jailbreaks;
          <strong> poisoning</strong> becomes sleeper agents and corpus attacks;{" "}
          <strong>model theft</strong> becomes training-data extraction. But the attack primitives
          are now <em>prompts</em>, <em>tool calls</em>, <em>memory</em>, and <em>plans</em>.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The key point to land: students coming from a classical-ML background often look for the
        L-norm budget and are surprised when LLM attacks use plain English. There is no budget.
        The attacker writes &ldquo;ignore previous instructions&rdquo; and that is the entire
        perturbation.
      </p>
    </div>
  ),
};
