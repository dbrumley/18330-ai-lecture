import { ProbabilisticIcon } from "@/components/mechanism-icons";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 9,
  title: "Probabilistic AI",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <div className="flex items-center gap-4">
        <ProbabilisticIcon className="h-12 w-16 text-accent-blue shrink-0" />
        <h2 className="text-5xl font-bold tracking-tight">
          Probabilistic Graphical Models
        </h2>
      </div>

      <div className="rounded-md border border-border bg-card p-5 space-y-3">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          declare the structure of the joint distribution &mdash; which variables depend
          on which &mdash; instead of fitting an arbitrary function.
        </p>
        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="rounded-sm border border-border/60 bg-background/40 p-3">
            <div className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
              Machine learning
            </div>
            <p className="text-sm leading-snug">
              Learn an arbitrary function from data. Dependencies between features are{" "}
              <strong>implicit</strong> in the trained weights.
            </p>
          </div>
          <div className="rounded-sm border border-accent-blue/40 bg-background/40 p-3">
            <div className="text-[11px] font-bold uppercase tracking-widest text-accent-blue mb-1">
              Graphical models
            </div>
            <p className="text-sm leading-snug">
              Modeler <strong>declares the dependency graph up front</strong>; learning fills
              in the parameters of a structure you already chose.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Models <span className="text-sm font-normal text-muted-foreground">&mdash; how dependencies are encoded</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Bayesian networks</strong> &mdash; directed (causal-style)</li>
            <li><strong>Markov random fields</strong> &mdash; undirected dependencies</li>
            <li><strong>Hidden Markov Models</strong> &mdash; temporal latent state</li>
            <li><strong>Kalman filters</strong> &mdash; temporal, continuous</li>
          </ul>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Inference <span className="text-sm font-normal text-muted-foreground">&mdash; how posteriors are computed</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Exact</strong> &mdash; variable elimination, belief propagation</li>
            <li><strong>MCMC</strong> &mdash; Gibbs, Metropolis&ndash;Hastings</li>
            <li><strong>Variational</strong> &mdash; approximate via optimization</li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={3} className="grid grid-cols-2 gap-4 mt-auto">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">Strength</div>
          <p className="text-base">Interpretable structure: read off which variables influence which</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">Weakness</div>
          <p className="text-base">Scaling and modeling complexity</p>
        </div>
      </Reveal>

      <Reveal step={4}>
        <a
          href="https://www.paulgraham.com/spam.html"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-baseline gap-3 rounded-md border border-border bg-card p-3 hover:border-accent-red transition-colors"
        >
          <span className="text-xs font-bold uppercase tracking-wide text-accent-red shrink-0">
            Security example
          </span>
          <span className="text-sm leading-snug">
            <strong>Na&iuml;ve Bayes for spam filtering</strong> &mdash; the original production probabilistic classifier in security{" "}
            <span className="text-muted-foreground font-mono text-xs">(Graham, &ldquo;A Plan for Spam,&rdquo; 2002) &rarr;</span>
          </span>
        </a>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Most ML is probabilistic in some sense: classifiers output probabilities, training is
        MLE or MAP. What&rsquo;s different here is that the modeler declares the dependency
        structure up front &mdash; which variables condition on which, what&rsquo;s independent
        of what. Bayes nets give you a directed graph (often read causally); MRFs give you
        undirected dependencies; HMMs and Kalman filters add temporal structure. Na&iuml;ve
        Bayes is the degenerate case: assume every feature is independent given the class.
      </p>
      <p>
        Inference is the bottleneck. Variational methods made Bayesian neural nets practical.
        HMMs ran speech recognition until deep learning replaced them. Bayes nets still
        underpin some intrusion-detection systems.
      </p>
    </div>
  ),
};
