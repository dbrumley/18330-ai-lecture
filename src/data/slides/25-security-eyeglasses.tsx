import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 25,
  title: "Case Study: Adversarial Eyeglasses",
  content: (
    <div className="flex h-full flex-col gap-4">
      <div>
        <h2 className="text-5xl font-bold tracking-tight">
          Case Study: Adversarial Eyeglasses
        </h2>
        <a
          href="https://dl.acm.org/doi/10.1145/2976749.2978392"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm font-mono text-accent-blue mt-2 underline decoration-accent-blue/40 underline-offset-4 hover:decoration-accent-blue transition-colors"
        >
          Sharif, Bhagavatula, Bauer, Reiter &middot; CMU &middot; CCS&thinsp;&rsquo;16, TOPS&thinsp;&rsquo;19 &rarr;
        </a>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-lg leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          adversarial ML works in the physical world. Printed eyeglass frames fool a face
          recognizer into identifying the wearer as someone else.
        </p>
      </div>

      {/* Hero: before / after */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <figure className="rounded-md border border-border bg-card p-3">
          <img
            src="/eyeglass/mahmood-correct.png"
            alt="Mahmood correctly classified by the face recognizer"
            className="block w-full rounded-sm"
            loading="lazy"
          />
          <figcaption className="text-center text-sm mt-2">
            <span className="text-muted-foreground">Classifier says:</span>{" "}
            <span className="font-mono font-semibold text-accent-teal">mahmood (1.00)</span>
          </figcaption>
        </figure>

        <div className="text-center px-2">
          <div className="text-accent-red text-4xl leading-none">&rarr;</div>
          <div className="text-xs text-muted-foreground mt-1 leading-tight max-w-[8rem]">
            Put on printed adversarial frames
          </div>
        </div>

        <figure className="rounded-md border-2 border-accent-red bg-card p-3">
          <img
            src="/eyeglass/mahmood-adversarial.png"
            alt="Mahmood misclassified as ariel after wearing adversarial eyeglass frames"
            className="block w-full rounded-sm"
            loading="lazy"
          />
          <figcaption className="text-center text-sm mt-2">
            <span className="text-muted-foreground">Classifier says:</span>{" "}
            <span className="font-mono font-semibold text-accent-red">ariel (0.96)</span>
          </figcaption>
        </figure>
      </div>

      {/* Method / Results */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border bg-card p-4 space-y-2">
          <div className="text-xs uppercase tracking-wide font-bold text-accent-red">Method</div>
          <ol className="text-sm space-y-1 list-decimal list-outside pl-5 marker:text-accent-blue">
            <li>Train a <strong>GAN generator</strong> on real eyeglasses (inconspicuousness)</li>
            <li>Add an <strong>adversarial objective</strong>: frames that also make the recognizer output target <em>T</em></li>
            <li>Print the frames; wear them; capture and classify</li>
          </ol>
        </div>

        <div className="rounded-md border border-border bg-card p-4 space-y-2">
          <div className="text-xs uppercase tracking-wide font-bold text-accent-red">Results</div>
          <ul className="text-sm space-y-1 list-disc list-outside pl-5 marker:text-accent-blue">
            <li><strong className="text-accent-red">100%</strong> misclassification as target <em>T</em></li>
            <li>Top 10% of adversarial frames judged <strong>more realistic</strong> than average real frames (user study)</li>
            <li>Robust across camera position and lighting</li>
          </ul>
        </div>
      </div>

      <div className="rounded-md border-l-4 border-accent-blue bg-card p-3 mt-auto">
        <p className="text-sm leading-snug">
          Why it still matters: the inconspicuousness constraint is formalized by a neural
          network, the attack is physically realizable, and the evaluation includes a user study.
          The template for rigorous adversarial-ML demonstrations.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Two pedagogical moves worth highlighting. First, the inconspicuousness constraint
        (&ldquo;the glasses should not look weird&rdquo;) is hard to write as a loss function, so
        they use a GAN discriminator as the loss. Second, the threat model makes the attack harder
        than digital perturbations: the attacker cannot set pixels. The fact that 100% still works
        is what makes this paper important.
      </p>
    </div>
  ),
};
