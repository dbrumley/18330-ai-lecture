import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 24,
  title: "Case Study: Binary Diversification",
  content: (
    <div className="flex h-full flex-col gap-4">
      <div>
        <h2 className="text-5xl font-bold tracking-tight">
          Case Study: Binary Diversification
        </h2>
        <a
          href="https://arxiv.org/abs/1912.09064"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm font-mono text-accent-blue mt-2 underline decoration-accent-blue/40 underline-offset-4 hover:decoration-accent-blue transition-colors"
        >
          Lucas, Sharif, Bauer, Reiter, Shintre &middot; CMU &middot; arXiv&thinsp;&rsquo;19, AsiaCCS&thinsp;&rsquo;21 &rarr;
        </a>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-lg leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          rewrite a malware binary to evade ML-based detectors while keeping its functionality
          intact.
        </p>
      </div>

      <div className="grid grid-cols-[1fr_1fr] gap-4">
        <div className="rounded-md border border-border bg-card p-4 space-y-2">
          <div className="text-xs uppercase tracking-wide font-bold text-accent-red">
            Method <span className="text-muted-foreground font-normal normal-case tracking-normal">&mdash; functionality-preserving rewrites</span>
          </div>
          <ul className="text-sm space-y-1 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>Instruction substitution{" "}
              <span className="text-muted-foreground">(e.g., <code className="font-mono text-xs">xor eax,eax</code> &equiv; <code className="font-mono text-xs">mov eax,0</code>)</span>
            </li>
            <li>Instruction reordering</li>
            <li>Register reassignment</li>
            <li>Semantic no-ops</li>
            <li>Code displacement to a new section (<strong>Disp</strong>)</li>
            <li>In-place randomization (<strong>IPR</strong>)</li>
          </ul>
          <p className="text-xs text-muted-foreground pt-1 border-t border-border">
            Random combinations don&rsquo;t work. The attack <em>searches</em> for sequences that
            flip the detector&rsquo;s score.
          </p>
        </div>

        <figure className="rounded-md border border-border bg-card p-4 space-y-2">
          <div className="text-xs uppercase tracking-wide font-bold text-accent-red">
            Results <span className="text-muted-foreground font-normal normal-case tracking-normal">&mdash; misclassification rate on 3 malware detectors</span>
          </div>
          <img
            src="/binary/misclass-results.png"
            alt="Bar chart: Random baseline ~0% misclassification; IPR+Disp-5 and Kreuk-5 both ~100% across Avast, Endgame, and MalConv."
            className="block w-full rounded-sm bg-white p-2"
            loading="lazy"
          />
          <figcaption className="text-xs text-muted-foreground leading-snug">
            Strongest variant hits <strong className="text-accent-red">~100%</strong> evasion on
            all three DNN detectors. Against 68 commercial AVs (black-box):{" "}
            <strong className="text-accent-red">up to ~50%</strong> bypassed.
          </figcaption>
        </figure>
      </div>

      <div className="rounded-md border-l-4 border-accent-blue bg-card p-3 mt-auto">
        <p className="text-sm leading-snug">
          Why it still matters: adversarial ML in the software-security domain, with a realistic
          attacker constraint (preserve functionality). Real commercial AVs get bypassed at scale.
          The attack shape to expect against ML-based detection in production.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Binary diversification techniques themselves are old&mdash;they predate ML and were
        originally defensive (anti-ROP). The contribution here is the search: not any
        semantics-preserving rewrite works, but a targeted sequence of them does, and the search
        is guided by the detector&rsquo;s gradients or scores.
      </p>
    </div>
  ),
};
