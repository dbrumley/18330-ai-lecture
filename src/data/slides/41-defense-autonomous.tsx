import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 41,
  title: "Autonomous Defenders",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Autonomous Defenders</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          the same AI that finds and exploits vulnerabilities can find and{" "}
          <em>fix</em> them. AIxCC proved it; the commercial market is now catching up.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Capabilities <span className="text-sm font-normal text-muted-foreground">&mdash; what an AI defender does</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Find</strong> &mdash; SAST, DAST, fuzzing with LLM-guided seeds</li>
            <li><strong>Explain</strong> &mdash; natural-language vulnerability reports</li>
            <li><strong>Patch</strong> &mdash; generate, validate, and open PRs</li>
            <li><strong>Prioritize</strong> &mdash; exploitability assessment, blast radius</li>
          </ul>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Tools &amp; vendors
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>GitHub Copilot Autofix</strong> &mdash; CodeQL alerts with AI-generated fixes</li>
            <li><strong>Semgrep AI</strong> &mdash; rule writing, triage, patch suggestions</li>
            <li><strong>Snyk DeepCode</strong> &mdash; LLM-augmented SAST</li>
            <li><strong>AIxCC CRSes</strong> &mdash; Trail of Bits, Theori, Team Atlanta all open-sourced</li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={3} className="rounded-md border-l-4 border-accent-green bg-card p-4 mt-auto">
        <div className="text-xs font-bold uppercase tracking-wide text-accent-green mb-1">
          Worth knowing
        </div>
        <p className="text-base leading-snug">
          The DARPA AIxCC winners were <em>required</em> to open-source their cyber reasoning
          systems. Every major component&mdash;triage, patch generation, harness synthesis&mdash;
          is now public. The moat for defensive AI is shrinking fast.
        </p>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The open-sourcing requirement is under-appreciated. Anyone can now stand up a CRS
        modeled on Trail of Bits&rsquo; Buttercup or Theori&rsquo;s system and run it against
        their own codebase. Expect to see this capability baked into CI within a year.
      </p>
    </div>
  ),
};
