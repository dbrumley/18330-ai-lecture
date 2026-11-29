import { KeyInsight } from "@/components/key-insight";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 20,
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
          <ul className="text-base space-y-2 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>
              <strong className="text-accent-blue">White-box</strong> &mdash; weights and architecture, including any open-weight model
            </li>
            <li>
              <strong className="text-accent-blue">Gray-box</strong> &mdash; partial: logits, embeddings
            </li>
            <li>
              <strong className="text-accent-blue">Black-box</strong> &mdash; queries only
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
          <ul className="text-base space-y-2 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>
              <strong className="text-accent-teal">Direct</strong> &mdash; the user talking to the system
            </li>
            <li>
              <strong className="text-accent-teal">Indirect</strong> &mdash; text in content the model reads: web, email, repos
            </li>
            <li>
              <strong className="text-accent-teal">Upstream</strong> &mdash; training data, weights, adapters, packages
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
          <ul className="text-base space-y-2 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>
              <strong className="text-accent-red">Wrong output</strong> &mdash; misclassification, jailbreak
            </li>
            <li>
              <strong className="text-accent-red">Exfiltration</strong> &mdash; training data, private context, secrets
            </li>
            <li>
              <strong className="text-accent-red">Unauthorized action</strong> &mdash; tools fire with attacker-chosen arguments
            </li>
            <li>
              <strong className="text-accent-red">Persistence</strong> &mdash; backdoored weights, poisoned memory
            </li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={4} className="mt-auto">
        <KeyInsight>
          Every attack in this section pins one point on each axis. When you
          read a new paper or incident, locate it on the three axes first.
          The defense usually follows from there.
        </KeyInsight>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Classical adversarial-ML threat models stopped at Knowledge &times;
        Goal (e.g., white-box targeted FGSM). LLM-era systems need Position
        too. An indirect attacker pasting instructions into a retrieved
        document has the same &ldquo;black-box&rdquo; knowledge as a direct
        user but a very different capability profile. Locating a finding on
        all three axes is the fastest way to spot which defenses apply.
        Availability (cost attacks, runaway loops) is a fifth goal if anyone asks.
      </p>
    </div>
  ),
};
