import { SearchIcon } from "@/components/mechanism-icons";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 8,
  title: "Search & Planning",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <div className="flex items-center gap-4">
        <SearchIcon className="h-12 w-16 text-accent-blue shrink-0" />
        <h2 className="text-5xl font-bold tracking-tight">Search &amp; Planning</h2>
      </div>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          explore possible actions to achieve a goal.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Algorithms <span className="text-sm font-normal text-muted-foreground">&mdash; how the space is explored</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Uninformed</strong> &mdash; BFS, DFS, uniform-cost</li>
            <li><strong>Informed / heuristic</strong> &mdash; A*, greedy best-first</li>
            <li><strong>Adversarial</strong> &mdash; minimax, alpha&ndash;beta, MCTS</li>
          </ul>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Problem classes <span className="text-sm font-normal text-muted-foreground">&mdash; what we&rsquo;re searching over</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Shortest path</strong> &mdash; routing, navigation</li>
            <li><strong>Adversarial games</strong> &mdash; chess, Go pre&ndash;deep learning</li>
            <li><strong>Task planning</strong> &mdash; STRIPS, PDDL</li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={3} className="grid grid-cols-2 gap-4 mt-auto">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">Strength</div>
          <p className="text-base">Optimal or near-optimal decisions</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">Weakness</div>
          <p className="text-base">Explodes combinatorially without heuristics</p>
        </div>
      </Reveal>

      <Reveal step={4}>
        <a
          href="https://lcamtuf.coredump.cx/afl/"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-baseline gap-3 rounded-md border border-border bg-card p-3 hover:border-accent-red transition-colors"
        >
          <span className="text-xs font-bold uppercase tracking-wide text-accent-red shrink-0">
            Security example
          </span>
          <span className="text-sm leading-snug">
            <strong>Coverage-guided fuzzing</strong> &mdash; heuristic search over inputs, with branch coverage as the heuristic{" "}
            <span className="text-muted-foreground font-mono text-xs">(AFL, Zalewski) &rarr;</span>
          </span>
        </a>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Fuzzing is search. AFL&rsquo;s coverage-guided mutation is heuristic search over inputs
        with coverage as the heuristic. PDDL-style planning is resurfacing in LLM agent
        frameworks: the model proposes actions, the planner checks feasibility.
      </p>
    </div>
  ),
};
