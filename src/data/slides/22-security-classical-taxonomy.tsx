import { Wand2, FlaskConical, EyeOff } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Reveal } from "@/components/reveal"
import type { Slide } from "@/types/slides"

type AttackKind = {
  icon: LucideIcon
  name: string
  when: string
  capability: string
  goal: string
  llm: string
}

// Categories follow NIST AI 100-2 (Adversarial Machine Learning taxonomy).
// Model extraction sits under Privacy there, so it is not its own card.
const kinds: AttackKind[] = [
  {
    icon: Wand2,
    name: "Evasion",
    when: "Test time",
    capability: "Modify the input",
    goal: "Force a wrong output on a chosen input",
    llm: "Jailbreaks",
  },
  {
    icon: FlaskConical,
    name: "Poisoning",
    when: "Training time",
    capability: "Inject or modify training data",
    goal: "Corrupt the learned function itself",
    llm: "Sleeper agents, RLHF backdoors",
  },
  {
    icon: EyeOff,
    name: "Privacy",
    when: "Post-deployment",
    capability: "Query the deployed model",
    goal: "Learn the training data or the model itself: membership inference, inversion, extraction",
    llm: "Training-data extraction",
  },
]

export const slide: Slide = {
  id: 22,
  title: "Classical ML Attack Taxonomy",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-6">
      <h2 className="text-5xl font-bold tracking-tight">
        Classical ML Attack Taxonomy
      </h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          three things an attacker can do to a model: fool it, corrupt it, or make it leak.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {kinds.map((k, i) => {
          const Icon = k.icon
          return (
            <Reveal
              key={i}
              step={i + 1}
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
                <div className="border-t border-border pt-2">
                  <div className="text-xs tracking-wide text-accent-red uppercase">
                    LLM-era version
                  </div>
                  <div>{k.llm}</div>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal step={3} className="mt-auto">
      <div className="rounded-md border-l-4 border-accent-blue bg-card p-4">
        <p className="text-base leading-snug">
          Categories follow <strong>NIST AI 100-2</strong>. Prompt injection is the one LLM-era
          attack that doesn&rsquo;t fit: it attacks the system around the model, not the
          learned function. We get to it after the case studies.
        </p>
      </div>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The three categories still organize LLM attacks. Jailbreaks are evasion against the
        safety behavior. Sleeper agents are poisoning. The ChatGPT &ldquo;repeat this word
        forever&rdquo; divergence attack (Nasr et al., 2023) is a privacy attack: it extracted
        memorized training data. Model stealing (Tram&egrave;r et al., 2016) is also privacy in
        NIST&rsquo;s scheme. Prompt injection is the exception, closer to SQL injection than to
        any of these.
      </p>
    </div>
  ),
}
