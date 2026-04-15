import { OptimizationIcon } from "@/components/mechanism-icons";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 10,
  title: "Optimization",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <div className="flex items-center gap-4">
        <OptimizationIcon className="h-12 w-16 text-accent-blue shrink-0" />
        <h2 className="text-5xl font-bold tracking-tight">Optimization</h2>
      </div>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          find the best solution under constraints.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Techniques <span className="text-sm font-normal text-muted-foreground">&mdash; how we search for the optimum</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Linear / integer programming</strong> &mdash; LP, ILP</li>
            <li><strong>Convex optimization</strong> &mdash; gradient methods, duality</li>
            <li><strong>Metaheuristics</strong> &mdash; simulated annealing, genetic algorithms</li>
          </ul>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Applications <span className="text-sm font-normal text-muted-foreground">&mdash; where it shows up</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Scheduling</strong> &mdash; crew, production, classrooms</li>
            <li><strong>Routing</strong> &mdash; vehicles, networks, supply chain</li>
            <li><strong>Resource allocation</strong> &mdash; budgets, compute, staff</li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={3} className="grid grid-cols-2 gap-4 mt-auto">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">Strength</div>
          <p className="text-base">Exact, high-value decisions</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">Weakness</div>
          <p className="text-base">Requires well-defined objectives</p>
        </div>
      </Reveal>

      <Reveal step={4}>
        <a
          href="https://arxiv.org/abs/1706.06083"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-baseline gap-3 rounded-md border border-border bg-card p-3 hover:border-accent-red transition-colors"
        >
          <span className="text-xs font-bold uppercase tracking-wide text-accent-red shrink-0">
            Security example
          </span>
          <span className="text-sm leading-snug">
            <strong>Adversarial training (PGD)</strong> &mdash; attack and defense as min-max optimization over the loss{" "}
            <span className="text-muted-foreground font-mono text-xs">(Madry et&nbsp;al., ICLR&thinsp;&rsquo;18) &rarr;</span>
          </span>
        </a>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Training ML is optimization. SGD is gradient descent on a loss. Adversarial examples are
        optimization too: maximize loss subject to a perturbation bound. Convex methods have
        formal guarantees; metaheuristics don&rsquo;t.
      </p>
    </div>
  ),
};
