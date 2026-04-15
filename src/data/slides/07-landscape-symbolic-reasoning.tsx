import { ReasoningIcon } from "@/components/mechanism-icons";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 7,
  title: "Symbolic Reasoning",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <div className="flex items-center gap-4">
        <ReasoningIcon className="h-12 w-16 text-accent-blue shrink-0" />
        <h2 className="text-5xl font-bold tracking-tight">Symbolic Reasoning</h2>
      </div>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          explicitly represent knowledge and rules.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Representation <span className="text-sm font-normal text-muted-foreground">&mdash; how knowledge is encoded</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Ontologies</strong> &mdash; concepts and relations</li>
            <li><strong>Knowledge graphs</strong> &mdash; entities linked by typed edges</li>
            <li><strong>Description logics</strong> &mdash; formal class hierarchies</li>
          </ul>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Inference <span className="text-sm font-normal text-muted-foreground">&mdash; how conclusions are derived</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Forward / backward chaining</strong> &mdash; rule engines (if X then Y)</li>
            <li><strong>Resolution</strong> &mdash; Prolog-style logic programming</li>
            <li><strong>SAT / SMT solvers</strong> &mdash; constraint satisfaction</li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={3} className="grid grid-cols-2 gap-4 mt-auto">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">Strength</div>
          <p className="text-base">Interpretability, guarantees</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">Weakness</div>
          <p className="text-base">Hard to scale, brittle knowledge engineering</p>
        </div>
      </Reveal>

      <Reveal step={4}>
        <a
          href="https://users.ece.cmu.edu/~aavgerin/papers/mayhem-oakland-12.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-baseline gap-3 rounded-md border border-border bg-card p-3 hover:border-accent-red transition-colors"
        >
          <span className="text-xs font-bold uppercase tracking-wide text-accent-red shrink-0">
            Security example
          </span>
          <span className="text-sm leading-snug">
            <strong>Symbolic execution for binary exploitation</strong> &mdash; reason about every path a program could take{" "}
            <span className="text-muted-foreground font-mono text-xs">(CMU Mayhem, IEEE S&amp;P&thinsp;&rsquo;12) &rarr;</span>
          </span>
        </a>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Symbolic AI isn&rsquo;t historical. It&rsquo;s still how formal verification, theorem
        provers, and SAT/SMT solvers work. SMT comes back in section 2 for constraint-based
        exploit generation and symbolic execution. Neuro-symbolic systems (LLMs calling solvers
        as tools) return on the Hybrid slide.
      </p>
    </div>
  ),
};
