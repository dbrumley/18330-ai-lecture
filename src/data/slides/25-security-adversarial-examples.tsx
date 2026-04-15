import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 25,
  title: "Adversarial Examples",
  content: (
    <div className="flex h-full flex-col gap-6">
      <h2 className="text-5xl font-bold tracking-tight">Adversarial Examples</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          perturbations imperceptible to a human cause a classifier to fail catastrophically.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Before / after visual */}
        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">The phenomenon</h3>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div className="rounded-md border border-border bg-background p-4 text-center">
              <div className="text-xs uppercase tracking-wide text-muted-foreground">Input</div>
              <div className="text-2xl font-semibold mt-1">Panda</div>
              <div className="text-xs text-muted-foreground mt-1">classifier: 57.7%</div>
            </div>
            <div className="text-center">
              <div className="text-accent-blue text-2xl leading-none">&rarr;</div>
              <div className="text-[10px] text-muted-foreground mt-1 leading-tight">
                +&nbsp;0.007&nbsp;&times;
                <br />
                noise
              </div>
            </div>
            <div className="rounded-md border border-accent-red bg-background p-4 text-center">
              <div className="text-xs uppercase tracking-wide text-muted-foreground">Input</div>
              <div className="text-2xl font-semibold mt-1 text-accent-red">Gibbon</div>
              <div className="text-xs text-muted-foreground mt-1">classifier: 99.3%</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground italic">
            Humans see the same panda. The classifier is certain it is a gibbon.
          </p>
        </div>

        {/* The math */}
        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            Measuring the perturbation <span className="text-sm font-normal text-muted-foreground">&mdash; L-norm distance metrics</span>
          </h3>
          <p className="text-sm text-muted-foreground">
            For input <span className="font-mono text-foreground">x</span> and perturbed{" "}
            <span className="font-mono text-foreground">x&prime;</span>:
          </p>
          <ul className="text-base space-y-2 list-disc list-outside pl-6 marker:text-accent-blue">
            <li>
              <strong className="font-mono text-accent-blue">L<sub>0</sub></strong> &mdash; number
              of coordinates changed
            </li>
            <li>
              <strong className="font-mono text-accent-blue">L<sub>2</sub></strong> &mdash;
              Euclidean distance,{" "}
              <span className="font-mono">&radic;&Sigma;(x<sub>i</sub> &minus; x&prime;<sub>i</sub>)&sup2;</span>
            </li>
            <li>
              <strong className="font-mono text-accent-blue">L<sub>&infin;</sub></strong> &mdash;
              max change on any single coordinate
            </li>
          </ul>
          <p className="text-sm text-muted-foreground italic pt-1">
            Attack papers report the L<sub>p</sub> budget to claim &ldquo;imperceptible.&rdquo;
          </p>
        </div>
      </div>

      <div className="rounded-md border-l-4 border-accent-red bg-card p-4 mt-auto">
        <p className="text-base leading-snug">
          Models are optimized to fit the training distribution, not to be robust to small
          perturbations. This is not a bug in one model&mdash;it is a property of the optimization.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The panda-to-gibbon figure is Goodfellow, Shlens, Szegedy (ICLR 2015). Worth making the
        point that &ldquo;imperceptible&rdquo; is defined by the L-norm the attacker chose; under
        a different metric the same perturbation may be very visible. L-infinity is the most
        common choice for adversarial images because it bounds per-pixel change.
      </p>
    </div>
  ),
};
