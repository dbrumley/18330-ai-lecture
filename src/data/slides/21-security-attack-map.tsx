import { AnatomyDiagram } from "@/components/anatomy-diagram";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 21,
  title: "Where Attacks Enter",
  reveals: 6,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Where Attacks Enter</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          the same map from section 2. Every box and arrow is a place an attacker can get in.
          Each attack in this section lands on one of them.
        </p>
      </div>

      <div className="rounded-md border border-border bg-background/40 p-4">
        <AnatomyDiagram mode="attacks" />
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Reveal one entry point at a time and say which slide covers it. 1 and 2: the training
        stack attacks. 3: jailbreaks and direct injection. 4: indirect injection through web pages
        and tool results. 5: tool abuse and the confused deputy. 6: memory poisoning in agents.
      </p>
      <p>
        This is the Position axis from the threat model, drawn on the system.
      </p>
    </div>
  ),
};
