import { Crosshair } from "lucide-react";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 35,
  title: "Offense Using AI",
  content: (
    <div className="flex h-full flex-col justify-center gap-10">
      <div className="flex items-center gap-6">
        <Crosshair className="h-20 w-20 text-accent-yellow" />
        <span className="text-8xl font-bold text-accent-yellow tabular-nums">04</span>
      </div>

      <div className="space-y-4">
        <h2 className="text-7xl font-bold tracking-tight">Offense Using AI</h2>
        <p className="text-2xl text-muted-foreground">
          From attacks <em>on</em> AI to attacks <em>with</em> AI &mdash; and the market that&rsquo;s
          emerging around it
        </p>
      </div>

      <ul className="text-xl space-y-2 list-disc list-outside pl-7 marker:text-accent-blue text-muted-foreground max-w-3xl">
        <li>DARPA Cyber Grand Challenge (CGC, 2016)</li>
        <li>DARPA AI Cyber Challenge (AIxCC, 2023&ndash;2025)</li>
        <li>Rise of a new market &mdash; AI-powered offensive security</li>
        <li>Mythos &mdash; the capability frontier</li>
      </ul>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Section pivot: up to here we&rsquo;ve been talking about attacks on AI systems. Now we
        flip the question: what happens when defenders and attackers wield AI themselves? The
        arc runs from CGC (2016, no LLMs, pure program analysis), through AIxCC (2023&ndash;2025,
        cyber reasoning systems built around LLMs), into the commercial market that grew out of
        both.
      </p>
    </div>
  ),
};
