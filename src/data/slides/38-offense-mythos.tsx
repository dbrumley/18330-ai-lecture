import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 38,
  title: "Mythos — the capability frontier",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-4">
      <div>
        <h2 className="text-5xl font-bold tracking-tight">
          Mythos &mdash; the capability frontier
        </h2>
        <div className="mt-2 flex items-baseline gap-3 text-sm font-mono text-accent-blue">
          <a
            href="https://www-cdn.anthropic.com/08ab9158070959f88f296514c21b7facce6f52bc.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-accent-blue/40 underline-offset-4 hover:decoration-accent-blue transition-colors"
          >
            Model Card &rarr;
          </a>
          <span className="text-border">&middot;</span>
          <a
            href="https://www-cdn.anthropic.com/3edfc1a7f947aa81841cf88305cb513f184c36ae.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-accent-blue/40 underline-offset-4 hover:decoration-accent-blue transition-colors"
          >
            Alignment Risk Update, Apr 2026 &rarr;
          </a>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-lg leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          when an LLM agent can autonomously diagnose and patch real GitHub bugs at near-human
          rate, it can autonomously find and exploit vulnerabilities at the same rate. Same
          capability, different direction.
        </p>
      </div>

      <div className="grid grid-cols-[1fr_1.2fr] gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-4 flex flex-col items-center justify-center text-center gap-3"
        >
          <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            SWE-bench Verified
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-muted-foreground/70 line-through tabular-nums">
              4%
            </span>
            <span className="text-2xl text-muted-foreground">&rarr;</span>
            <span className="text-5xl font-bold text-accent-yellow tabular-nums">
              93.9%
            </span>
          </div>
          <p className="text-xs text-muted-foreground leading-snug max-w-xs">
            Real GitHub issues from open-source Python repos. Two years to go from nearly zero
            to nearly ceiling.
          </p>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-4 space-y-2"
        >
          <h3 className="text-base font-semibold">Why it matters for security</h3>
          <ul className="text-sm space-y-1 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>
              <strong>Capability transfer.</strong> Understanding a codebase well enough to patch
              a bug is understanding it well enough to find exploitable ones.
            </li>
            <li>
              <strong>Scale.</strong> A senior researcher&rsquo;s month is now an agent&rsquo;s
              afternoon &mdash; in parallel across every dependency.
            </li>
            <li>
              <strong>Symmetric deployment.</strong> Attacker or defender &mdash; whoever runs
              the agent first wins that repo.
            </li>
            <li>
              <strong>4 &rarr; 93.9% in two years.</strong> The curve hasn&rsquo;t flattened.
            </li>
          </ul>
        </Reveal>
      </div>

      {/* Anthropic's own evidence of novel-vuln discovery */}
      <Reveal
        step={3}
        className="rounded-md border-l-4 border-accent-red bg-card p-4 mt-auto"
      >
        <div className="text-xs font-bold uppercase tracking-wide text-accent-red mb-1">
          From Anthropic&rsquo;s own risk report
        </div>
        <p className="text-sm leading-snug">
          A METR staff member red-teamed Mythos Preview against Anthropic&rsquo;s internal
          monitoring pipeline over three weeks. The exercise <strong>discovered several
          specific novel vulnerabilities</strong>, some since patched. Anthropic also flags
          Mythos as{" "}
          <em>&ldquo;very capable at software engineering and cybersecurity tasks&rdquo;</em>{" "}
          and lists <strong>autonomous exploitation of cybersecurity vulnerabilities</strong>{" "}
          as a concrete risk pathway they are preparing for.
        </p>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        SWE-bench Verified is 500 human-curated real GitHub issues. ~94% means 470 resolved
        autonomously. The headline is the benchmark; the real story is that &ldquo;fix this
        bug in real code you&rsquo;ve never seen&rdquo; is now reliable &mdash; and that same
        capability maps onto vuln discovery. Anthropic&rsquo;s own risk report is the
        cleanest evidence: their own internal red-team, using Mythos, found novel
        vulnerabilities in Anthropic&rsquo;s monitoring infra. Nation-state-grade zero-day
        chains are explicitly out of scope for current ASL-3 safeguards &mdash; that&rsquo;s
        the capability horizon they&rsquo;re watching.
      </p>
    </div>
  ),
};
