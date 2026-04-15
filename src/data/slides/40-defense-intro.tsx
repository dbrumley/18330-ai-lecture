import { ShieldCheck } from "lucide-react";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 40,
  title: "Defense Using AI",
  content: (
    <div className="flex h-full flex-col justify-center gap-10">
      <div className="flex items-center gap-6">
        <ShieldCheck className="h-20 w-20 text-accent-green" />
        <span className="text-8xl font-bold text-accent-green tabular-nums">05</span>
      </div>

      <div className="space-y-4">
        <h2 className="text-7xl font-bold tracking-tight">Defense Using AI</h2>
        <p className="text-2xl text-muted-foreground">
          AI as a force multiplier for defenders &mdash; and a compliance lever
        </p>
      </div>

      <ul className="text-xl space-y-2 list-disc list-outside pl-7 marker:text-accent-blue text-muted-foreground max-w-3xl">
        <li>Autonomous defenders &mdash; find and fix at scale</li>
        <li>AI in the SOC &mdash; alerts, triage, investigation</li>
        <li>Compliance &amp; governance &mdash; NIST AI RMF, EU AI Act</li>
      </ul>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The flip side of section 4. Section 4 was AI used offensively &mdash; finding vulns,
        exploiting them, pentesting. This section is the same capabilities turned toward the
        blue team: patch generation, alert triage, and compliance automation. Different buyer,
        same underlying tech.
      </p>
    </div>
  ),
};
