import { Wand2, FlaskConical, Copy } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { Slide } from "@/types/slides"

type AttackKind = {
  icon: LucideIcon
  name: string
  when: string
  capability: string
  goal: string
}

const kinds: AttackKind[] = [
  {
    icon: Wand2,
    name: "Evasion",
    when: "Test time",
    capability: "Modify the input",
    goal: "Force a misclassification on a single example",
  },
  {
    icon: FlaskConical,
    name: "Poisoning",
    when: "Training time",
    capability: "Inject or modify training data",
    goal: "Corrupt the learned function itself",
  },
  {
    icon: Copy,
    name: "Model theft",
    when: "Post-deployment",
    capability: "Query the deployed model",
    goal: "Reconstruct weights or training data",
  },
]

export const slide: Slide = {
  id: 23,
  title: "Classical ML Attack Taxonomy",
  content: (
    <div className="flex h-full flex-col gap-6">
      <h2 className="text-5xl font-bold tracking-tight">
        Classical ML Attack Taxonomy
      </h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          three places in the ML lifecycle an attacker can strike.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {kinds.map((k, i) => {
          const Icon = k.icon
          return (
            <div
              key={i}
              className="flex flex-col gap-3 rounded-md border border-border bg-card p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-accent-red/30 bg-accent-red/10">
                  <Icon className="h-5 w-5 text-accent-red" />
                </div>
                <h3 className="text-xl font-semibold">{k.name}</h3>
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  <div className="text-xs tracking-wide text-muted-foreground uppercase">
                    When
                  </div>
                  <div>{k.when}</div>
                </div>
                <div>
                  <div className="text-xs tracking-wide text-muted-foreground uppercase">
                    Attacker capability
                  </div>
                  <div>{k.capability}</div>
                </div>
                <div>
                  <div className="text-xs tracking-wide text-muted-foreground uppercase">
                    Goal
                  </div>
                  <div>{k.goal}</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-auto rounded-md border-l-4 border-accent-blue bg-card p-4">
        <p className="text-base leading-snug">
          Next slides: evasion as the <em>intuition</em>, two physical-world
          case studies, then the LLM-era expansion of this surface.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        This taxonomy is from the classical adversarial ML literature but still
        organizes modern thinking. Prompt injection is evasion. Sleeper agents
        are poisoning. ChatGPT divergence attacks are model theft (data
        extraction). The surface grew, not the categories.
      </p>
    </div>
  ),
}
