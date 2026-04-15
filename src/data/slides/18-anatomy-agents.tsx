import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 18,
  title: "Agents",
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Agents</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          a loop around an LLM with memory and tools, pursuing a goal across many steps.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            The loop <span className="text-sm font-normal text-muted-foreground">&mdash; perceive &rarr; plan &rarr; act &rarr; observe</span>
          </h3>
          <ol className="text-base space-y-1.5 list-decimal list-outside pl-6 marker:text-accent-blue">
            <li>Receive goal or task</li>
            <li><strong>Plan</strong> or decide next step</li>
            <li><strong>Act</strong> &mdash; call one or more tools</li>
            <li><strong>Observe</strong> &mdash; read results, update state</li>
            <li>Update memory, repeat until goal or budget</li>
          </ol>
        </div>

        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            Components <span className="text-sm font-normal text-muted-foreground">&mdash; what an agent is made of</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>LLM policy</strong> &mdash; the decision-maker</li>
            <li><strong>Short-term memory</strong> &mdash; the context window</li>
            <li><strong>Long-term memory</strong> &mdash; vector store, database, files</li>
            <li><strong>Tool registry</strong> &mdash; what actions are available</li>
            <li><strong>Planner</strong> (optional) &mdash; external task decomposition</li>
          </ul>
        </div>
      </div>

      <div className="rounded-md border-l-4 border-accent-blue bg-card p-4">
        <div className="text-sm font-bold uppercase tracking-wide text-accent-blue mb-1">
          Permission gate <span className="text-muted-foreground font-normal normal-case tracking-normal">&mdash; the autonomy dial</span>
        </div>
        <p className="text-base leading-snug">
          Before each tool call the host can pause and ask the user to approve. Fine-grained per
          call (high friction, high safety) vs session-wide (low friction, trust the model).
          <span className="text-muted-foreground">
            {" "}Examples: Claude Code before <code className="font-mono">bash</code> or file
            edits, ChatGPT Operator before form submits, Cursor before writes.
          </span>
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-auto">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">What it enables</div>
          <p className="text-base">Autonomous multi-step task completion</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">What it exposes</div>
          <p className="text-base">Plan hijacking, memory poisoning, goal drift, runaway loops</p>
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The agent loop compounds every risk from the previous three slides. Each tool call
        re-enters context (prompt injection), long-term memory persists poisoned content across
        sessions (memory poisoning), and the planner can be redirected toward attacker goals
        (plan hijacking). This is why agentic security is its own topic in section 4.
      </p>
    </div>
  ),
};
