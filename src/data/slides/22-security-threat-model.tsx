import { KeyInsight } from "@/components/key-insight";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 22,
  title: "Threat Model",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Threat Model</h2>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-lg leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          before we name attacks, name the attacker. Three axes cover both
          classical ML and LLM-era systems.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 flex-1">
        {/* Knowledge */}
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-4 space-y-3"
        >
          <h3 className="text-base font-semibold">
            Knowledge{" "}
            <span className="text-xs text-muted-foreground font-normal">
              what the attacker sees
            </span>
          </h3>
          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>
              <strong className="text-accent-blue">White-box</strong> &mdash;
              model architecture &amp; weights
            </li>
            <li>
              <strong className="text-accent-blue">Black-box</strong> &mdash;
              query access only
            </li>
            <li>
              <strong className="text-accent-blue">Gray-box</strong> &mdash;
              partial (e.g., logits, embeddings)
            </li>
            <li>
              <strong className="text-accent-blue">Open-weight</strong> &mdash;
              weights publicly downloadable, fine-tunable
            </li>
          </ul>
        </Reveal>

        {/* Position */}
        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-4 space-y-3"
        >
          <h3 className="text-base font-semibold">
            Position{" "}
            <span className="text-xs text-muted-foreground font-normal">
              where they sit in the stack
            </span>
          </h3>
          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>
              <strong className="text-accent-teal">Direct user</strong> &mdash;
              talking to the system
            </li>
            <li>
              <strong className="text-accent-teal">Indirect</strong> &mdash;
              via retrieved content, email, image metadata, repo files
            </li>
            <li>
              <strong className="text-accent-teal">Tool target</strong> &mdash;
              the thing a tool call hits (DB, shell, remote API)
            </li>
            <li>
              <strong className="text-accent-teal">Supply chain</strong> &mdash;
              weights, adapters, datasets, packages the system ingests
            </li>
            <li>
              <strong className="text-accent-teal">Training pipeline</strong>{" "}
              &mdash; insider or data poisoning upstream of deployment
            </li>
          </ul>
        </Reveal>

        {/* Goal */}
        <Reveal
          step={3}
          className="rounded-md border border-border bg-card p-4 space-y-3"
        >
          <h3 className="text-base font-semibold">
            Goal{" "}
            <span className="text-xs text-muted-foreground font-normal">
              what they want to happen
            </span>
          </h3>
          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>
              <strong className="text-accent-red">Misclassification</strong>{" "}
              &mdash; targeted or untargeted
            </li>
            <li>
              <strong className="text-accent-red">Data exfiltration</strong>{" "}
              &mdash; training data, private context, secrets
            </li>
            <li>
              <strong className="text-accent-red">Unauthorized action</strong>{" "}
              &mdash; tools fire with attacker-chosen arguments
            </li>
            <li>
              <strong className="text-accent-red">Goal drift / hijack</strong>{" "}
              &mdash; redirect the agent across a plan
            </li>
            <li>
              <strong className="text-accent-red">Persistent backdoor</strong>{" "}
              &mdash; memory poisoning, sleeper trigger in weights
            </li>
            <li>
              <strong className="text-accent-red">Availability</strong>{" "}
              &mdash; cost-attack, runaway loops, denial of service
            </li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={4} className="mt-auto">
        <KeyInsight>
          Every attack in this section pins one point on each axis. When you
          read a new paper or incident, locate it on the three axes first
          &mdash; the defense usually follows.
        </KeyInsight>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Classical adversarial-ML threat models stopped at Knowledge &times;
        Goal (e.g., white-box targeted FGSM). LLM-era systems need Position
        too &mdash; an indirect attacker pasting instructions into a retrieved
        document has the same &ldquo;black-box&rdquo; knowledge as a direct
        user but a very different capability profile. Locating a finding on
        all three axes is the fastest way to spot which defenses apply.
      </p>
    </div>
  ),
};
