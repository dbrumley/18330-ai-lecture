import { KeyInsight } from "@/components/key-insight";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type Layer = {
  name: string;
  gives: string;
  accent: string;
  items: { name: string; detail: string }[];
};

// Organized by where the defense sits relative to the model. Only the outer
// layer enforces anything; the inner two lower the success rate.
const layers: Layer[] = [
  {
    name: "In the model",
    gives: "raises attacker cost",
    accent: "border-t-accent-yellow",
    items: [
      { name: "Adversarial training", detail: "train on perturbed inputs" },
      { name: "Instruction hierarchy", detail: "train to rank system > user > tool" },
      { name: "Certified robustness", detail: "provable, but only for small Lp" },
    ],
  },
  {
    name: "Beside the model",
    gives: "catches some attacks",
    accent: "border-t-accent-blue",
    items: [
      { name: "Guardrail classifiers", detail: "Llama Guard, Prompt Shields" },
      { name: "Spotlighting", detail: "mark untrusted text as data" },
      { name: "Output checks", detail: "schema validation, second-model review" },
    ],
  },
  {
    name: "Around the model",
    gives: "enforces policy",
    accent: "border-t-accent-teal",
    items: [
      { name: "Privilege separation", detail: "CaMeL: untrusted data never picks actions" },
      { name: "Least privilege + sandbox", detail: "narrow tools, no secrets in reach" },
      { name: "Human approval", detail: "for destructive or high-value actions" },
      { name: "Provenance", detail: "safetensors, signed weights" },
    ],
  },
];

export const slide: Slide = {
  id: 38,
  title: "Defenses",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Defenses</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          treat the model as untrusted compute. Defenses inside it lower the attack rate; only
          defenses around it give guarantees.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {layers.map((l, i) => (
          <Reveal key={l.name} step={i + 1} className="h-full">
            <div className={`h-full rounded-md border border-border border-t-4 ${l.accent} bg-card p-5 space-y-3`}>
              <div>
                <h3 className="text-xl font-semibold">{l.name}</h3>
                <div className="text-sm uppercase tracking-wide text-muted-foreground">{l.gives}</div>
              </div>
              <ul className="text-base space-y-2 list-disc list-outside pl-5 marker:text-accent-blue">
                {l.items.map((it) => (
                  <li key={it.name}>
                    <strong>{it.name}</strong>
                    <div className="text-sm text-muted-foreground">{it.detail}</div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal step={3} className="mt-auto">
        <KeyInsight>
          You can&rsquo;t train away prompt injection. Design so that a fully compromised model
          still can&rsquo;t do damage: scoped tools, sandboxed actions, and a human on anything
          irreversible.
        </KeyInsight>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The defenses that work best are the boring ones: narrow tools, sandboxes, and human
        approval on destructive actions. Inner-layer defenses are probabilistic. A guardrail
        that blocks 99% of injections still loses to an attacker who gets unlimited tries.
      </p>
      <p>
        CaMeL (Debenedetti et al., Google DeepMind, 2025) is the clearest example of the outer
        layer. A privileged LLM plans from the user&rsquo;s request alone. A quarantined LLM reads
        untrusted content but can&rsquo;t call tools. An interpreter tracks where every value came
        from and blocks flows the policy forbids. It descends from Willison&rsquo;s dual-LLM
        pattern (2023). Spotlighting is Hines et al., Microsoft, 2024.
      </p>
    </div>
  ),
};
