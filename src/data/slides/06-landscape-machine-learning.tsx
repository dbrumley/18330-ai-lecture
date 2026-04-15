import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 6,
  title: "Machine Learning",
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Machine Learning</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          learn patterns from data.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            Paradigms <span className="text-sm font-normal text-muted-foreground">&mdash; how the learning signal is structured</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Supervised</strong> &mdash; labeled data, e.g. classifiers / separators</li>
            <li><strong>Unsupervised</strong> &mdash; no labels, e.g. clustering</li>
            <li><strong>Reinforcement</strong> &mdash; reward signal, e.g. policies</li>
            <li><strong>Self-supervised</strong> &mdash; labels from structure, e.g. foundation models</li>
          </ul>
        </div>

        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            Methods <span className="text-sm font-normal text-muted-foreground">&mdash; model families</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Classical ML</strong> &mdash; linear models, trees, SVMs</li>
            <li><strong>Deep learning</strong> &mdash; neural nets: LLMs, vision, speech</li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-auto">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">Strength</div>
          <p className="text-base">Pattern recognition at scale</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">Weakness</div>
          <p className="text-base">Brittle reasoning, hallucinations, lack of guarantees</p>
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Paradigm and method are orthogonal. Deep learning can be supervised (ImageNet),
        reinforcement (AlphaGo), or self-supervised (GPT pretraining). Most attacks we&rsquo;ll
        study target supervised classifiers. LLM-specific attacks target the self-supervised
        pretrain plus RLHF stack.
      </p>
    </div>
  ),
};
