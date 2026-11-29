import { KeyInsight } from "@/components/key-insight";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

const loop = [
  { name: "Plan", detail: "LLM picks the next step" },
  { name: "Act", detail: "emit a tool call" },
  { name: "Observe", detail: "result appended to the transcript" },
];

export const slide: Slide = {
  id: 16,
  title: "Agents",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-6">
      <h2 className="text-5xl font-bold tracking-tight">Agents</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          an agent is the transcript loop, run until a goal is met, with no human reading each
          step.
        </p>
      </div>

      {/* The loop: goal in, three repeating stages, done out */}
      <Reveal step={1} className="flex items-center gap-3">
        <div className="rounded-md border border-accent-teal bg-card px-5 py-4 text-center">
          <div className="text-xs font-bold uppercase tracking-widest text-accent-teal">Goal</div>
          <div className="text-base mt-1">&ldquo;Resolve ticket INC-4821&rdquo;</div>
        </div>
        <div className="text-2xl text-muted-foreground">&rarr;</div>
        <div className="flex-1 rounded-md border-2 border-dashed border-accent-blue/50 p-4">
          <div className="flex items-stretch gap-3">
            {loop.map((s, i) => (
              <div key={s.name} className="flex items-stretch gap-3 flex-1">
                <div className="flex-1 rounded-md border border-border bg-card p-4 text-center">
                  <div className="text-xl font-semibold text-accent-blue">{s.name}</div>
                  <div className="text-sm text-muted-foreground mt-1">{s.detail}</div>
                </div>
                {i < loop.length - 1 && <div className="self-center text-2xl text-muted-foreground">&rarr;</div>}
              </div>
            ))}
          </div>
          <div className="text-center text-sm text-muted-foreground mt-3">
            &#8635; repeat until done or out of budget
          </div>
        </div>
        <div className="text-2xl text-muted-foreground">&rarr;</div>
        <div className="rounded-md border border-border bg-card px-5 py-4 text-center">
          <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Done</div>
        </div>
      </Reveal>

      <Reveal step={2} className="grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border bg-card p-5">
          <h3 className="text-lg font-semibold">Memory</h3>
          <p className="text-base leading-snug mt-1">
            Short-term is the transcript. Long-term is files or a database that get pasted back
            into the transcript later.
          </p>
        </div>
        <div className="rounded-md border border-border bg-card p-5">
          <h3 className="text-lg font-semibold">Permission gate</h3>
          <p className="text-base leading-snug mt-1">
            The host can pause before a tool call and ask you. Per-call approval is safe and
            slow; approve-all is fast and trusts the model.
          </p>
        </div>
      </Reveal>

      <Reveal step={3} className="mt-auto">
      <KeyInsight>
        Every tool result the agent reads is untrusted input, and the agent decides what to do
        next based on it.
      </KeyInsight>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Nothing new is added to the model. An agent is the loop from the transcript slide plus
        a goal and a stopping condition. The next slide walks one real run.
      </p>
    </div>
  ),
};
