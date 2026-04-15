import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 38,
  title: "Mythos — the capability frontier",
  reveals: 2,
  content: (
    <div className="flex h-full flex-col gap-5">
      <div>
        <h2 className="text-5xl font-bold tracking-tight">
          Mythos &mdash; the capability frontier
        </h2>
        <a
          href="https://www-cdn.anthropic.com/08ab9158070959f88f296514c21b7facce6f52bc.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm font-mono text-accent-blue mt-2 underline decoration-accent-blue/40 underline-offset-4 hover:decoration-accent-blue transition-colors"
        >
          Anthropic &middot; Mythos Model Card, 2026 &rarr;
        </a>
      </div>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          when an LLM agent can autonomously diagnose and patch real GitHub bugs at near-human
          rate, it can autonomously find and exploit vulnerabilities at the same rate. Same
          capability, different direction.
        </p>
      </div>

      <div className="grid grid-cols-[1fr_1.2fr] gap-4 flex-1">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-5 flex flex-col items-center justify-center text-center gap-3"
        >
          <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            SWE-bench Verified
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-bold text-muted-foreground/70 line-through tabular-nums">
              4%
            </span>
            <span className="text-3xl text-muted-foreground">&rarr;</span>
            <span className="text-6xl font-bold text-accent-yellow tabular-nums">
              93.9%
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-snug max-w-xs">
            Real GitHub issues from open-source Python repos. The model sees a failing test,
            writes a patch, must make the test pass. Two years to go from nearly zero to
            nearly ceiling.
          </p>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Why it matters for security
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li>
              <strong>Capability transfer.</strong> Understanding a codebase well enough to
              patch a bug is understanding it well enough to find exploitable ones.
            </li>
            <li>
              <strong>Scale.</strong> What was a senior researcher&rsquo;s month is now an
              agent&rsquo;s afternoon, in parallel across every dependency in your tree.
            </li>
            <li>
              <strong>Symmetric deployment.</strong> Whoever runs the agent first &mdash;
              attacker or defender &mdash; wins that repo.
            </li>
            <li>
              <strong>The gap is closing fast.</strong> 4% to 93.9% in two years on this
              benchmark says the curve hasn&rsquo;t flattened yet.
            </li>
          </ul>
        </Reveal>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        SWE-bench Verified is a human-curated subset of 500 real GitHub issues. Hitting ~94%
        means the model resolved 470 of them autonomously. The headline number is the
        benchmark; the real story is that &ldquo;fix this bug in real code you&rsquo;ve never
        seen&rdquo; is now something an LLM can do reliably &mdash; and the same capability
        maps onto vulnerability discovery and exploitation.
      </p>
    </div>
  ),
};
