import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 34,
  title: "Defenses",
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Defenses</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          no single defense removes an attack class. The realistic posture is defense-in-depth
          across the training stack, the runtime, and the tools.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            Classical <span className="text-sm font-normal text-muted-foreground">&mdash; for the model function</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Adversarial training</strong> &mdash; augment with perturbed examples</li>
            <li><strong>Robust features</strong> &mdash; avoid brittle shortcut features</li>
            <li><strong>Explainable AI</strong> &mdash; surface why a decision was made</li>
            <li><strong>Certified defenses</strong> &mdash; randomized smoothing, interval bounds</li>
            <li><strong>Know when not to use ML</strong> &mdash; some decisions should stay rule-based</li>
          </ul>
        </div>

        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            Modern <span className="text-sm font-normal text-muted-foreground">&mdash; for LLM systems</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li>
              <strong>Guardrail models</strong> &mdash; separate classifier on input/output
              (Llama Guard, Prompt Shield)
            </li>
            <li>
              <strong>Structured tool schemas</strong> &mdash; strict types, allowlists, no
              free-form shell
            </li>
            <li>
              <strong>Sandboxing</strong> &mdash; run agent actions in an isolated, revocable
              environment
            </li>
            <li>
              <strong>Provenance</strong> &mdash; prefer <code className="font-mono">safetensors</code>,
              signed releases, known-good registries
            </li>
            <li>
              <strong>Output verifiers</strong> &mdash; schema-validate, type-check, cross-check
              with a second model
            </li>
            <li>
              <strong>Human-in-the-loop</strong> &mdash; confirm destructive or high-value actions
            </li>
          </ul>
        </div>
      </div>

      <div className="rounded-md border-l-4 border-accent-blue bg-card p-4 mt-auto">
        <p className="text-base leading-snug">
          Most real deployments stack several of these. The important shift from the classical
          era: the model itself cannot be trusted to enforce security properties. Enforcement
          belongs in the <em>system</em> around the model.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Worth landing: the most effective defenses right now are the least glamorous ones&mdash;
        structured tool schemas, sandboxing, and human approval on destructive actions. Trying to
        make the model itself refuse every bad instruction is the wrong level of the stack. Treat
        the model as untrusted compute; enforce policy outside it.
      </p>
    </div>
  ),
};
