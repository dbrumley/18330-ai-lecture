import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 26,
  title: "Adversarial Examples",
  reveals: 3,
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
        <Reveal step={1} className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">The phenomenon</h3>
          {/* Goodfellow et al., ICLR 2015, Figure 1 (images extracted from the paper). */}
          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 text-center">
            <figure className="space-y-1">
              <img src="/adversarial/panda.png" alt="Original panda image" className="w-full rounded-sm" />
              <figcaption className="text-sm">
                &ldquo;panda&rdquo; <span className="text-muted-foreground">57.7%</span>
              </figcaption>
            </figure>
            <div className="text-2xl text-muted-foreground">+</div>
            <figure className="space-y-1">
              <img src="/adversarial/noise.png" alt="Adversarial noise pattern" className="w-full rounded-sm" />
              <figcaption className="text-sm text-muted-foreground">0.007 &times; noise</figcaption>
            </figure>
            <div className="text-2xl text-muted-foreground">=</div>
            <figure className="space-y-1">
              <img
                src="/adversarial/panda-adversarial.png"
                alt="Perturbed panda image that looks identical to the original"
                className="w-full rounded-sm ring-2 ring-accent-red"
              />
              <figcaption className="text-sm text-accent-red font-semibold">
                &ldquo;gibbon&rdquo; 99.3%
              </figcaption>
            </figure>
          </div>
          <div className="flex items-center gap-4">
            <p className="flex-1 text-base italic text-muted-foreground">
              Still a panda to any human. The classifier is certain it&rsquo;s a gibbon.
            </p>
            <figure className="shrink-0 text-center">
              <img src="/adversarial/gibbon.jpg" alt="A real white-handed gibbon" className="h-20 rounded-sm" />
              <figcaption className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                An actual gibbon
                <br />
                Photo: JJ Harrison, CC BY 3.0
              </figcaption>
            </figure>
          </div>
        </Reveal>

        {/* The math */}
        <Reveal step={2} className="rounded-md border border-border bg-card p-5 space-y-3">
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
        </Reveal>
      </div>

      <Reveal step={3} className="rounded-md border-l-4 border-accent-red bg-card p-4 mt-auto">
        <p className="text-base leading-snug">
          Models are optimized to fit the training distribution, not to be robust to small
          perturbations. It is a property of the optimization, not a bug in one model.
        </p>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The panda-to-gibbon figure is Goodfellow, Shlens, Szegedy (ICLR 2015). Point out that
        &ldquo;imperceptible&rdquo; is defined by the L-norm the attacker chose; under
        a different metric the same perturbation may be very visible. L-infinity is the most
        common choice for adversarial images because it bounds per-pixel change.
      </p>
    </div>
  ),
};
