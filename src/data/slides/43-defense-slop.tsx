import { KeyInsight } from "@/components/key-insight";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 43,
  title: "AI Slop in Bug Bounty",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-4">
      <h2 className="text-5xl font-bold tracking-tight">
        AI Slop &amp; Responsible Disclosure
      </h2>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-lg leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          LLMs make it cheap to write <em>convincing-but-wrong</em> vulnerability reports.
          Open-source maintainers and triage teams are drowning in hallucinated findings.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-4 space-y-2"
        >
          <h3 className="text-base font-semibold">What the slop looks like</h3>
          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>Fabricated CVE numbers paired with real-looking PoC text</li>
            <li>Hallucinated buffer overflows that don&rsquo;t exist in the code</li>
            <li>Templated writeups, &ldquo;thin evidence,&rdquo; missing repro steps</li>
            <li>Speculative impact statements with no validation</li>
            <li>Sock-puppet accounts farming Bugcrowd triage as AI training data</li>
          </ul>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-4 space-y-2"
        >
          <h3 className="text-base font-semibold">Why it hurts defenders</h3>
          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>Maintainer time diverted from real bugs to careful-but-futile code review</li>
            <li>Confidentiality norms mean maintainers review alone, in silence</li>
            <li>Triage queues balloon; signal-to-noise on real findings collapses</li>
            <li>Reviewer burnout on already under-funded open-source projects</li>
            <li>New attack surface: the triage team&rsquo;s own AI assistant</li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={3} className="grid grid-cols-3 gap-3 mt-auto">
        <a
          href="https://daniel.haxx.se/blog/2024/01/02/the-i-in-llm-stands-for-intelligence/"
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-md border-l-4 border-accent-red bg-card p-3 hover:border-l-8 transition-all"
        >
          <div className="text-xs font-bold uppercase tracking-wide text-accent-red mb-1">
            curl &middot; Jan 2024 &rarr;
          </div>
          <p className="text-sm leading-snug">
            <strong>Daniel Stenberg</strong> documents AI-generated reports clogging curl&rsquo;s
            inbox. Specific cases: a Bard-authored CVE-2023-38545 fabrication, and a phantom
            WebSocket buffer overflow confirmed absent after three code reviews.
          </p>
        </a>

        <a
          href="https://sethmlarson.dev/slop-security-reports"
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-md border-l-4 border-accent-red bg-card p-3 hover:border-l-8 transition-all"
        >
          <div className="text-xs font-bold uppercase tracking-wide text-accent-red mb-1">
            PSF &middot; Dec 2024 &rarr;
          </div>
          <p className="text-sm leading-snug">
            <strong>Seth Larson</strong> (Python Software Foundation): slop reports cause
            &ldquo;confusion, stress, frustration, and&hellip; isolation due to the secretive
            nature of security reports.&rdquo; Maintainer burnout is the real cost.
          </p>
        </a>

        <a
          href="https://www.bugcrowd.com/blog/bugcrowd-policy-changes-to-address-ai-slop-submissions/"
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-md border-l-4 border-accent-green bg-card p-3 hover:border-l-8 transition-all"
        >
          <div className="text-xs font-bold uppercase tracking-wide text-accent-green mb-1">
            Bugcrowd &middot; Mar 2026 &rarr;
          </div>
          <p className="text-sm leading-snug">
            <strong>&ldquo;Sloptimism&rdquo; policy.</strong> 334% queue spike in 3 weeks. New
            enforcement: perma-bans for farming, 30-day suspensions at ten invalid reports,
            ID verification, anti-&ldquo;squatting&rdquo; rules.
          </p>
        </a>
      </Reveal>

      <Reveal step={4}>
        <KeyInsight>
          Disclosure was designed around scarcity &mdash; writing a convincing
          vuln report was hard, so most reports were worth reading. LLMs
          collapsed that cost asymmetry. The ecosystem is learning to price
          scarcity back in: identity, reputation, rate limits, and pre-submission
          validation.
        </KeyInsight>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The core issue: disclosure was designed around scarcity &mdash; writing a convincing
        vuln report was hard, so most reports were worth reading. LLMs collapsed that
        economics. Platforms and projects are now reinventing the filter: identity, rate
        limits, reputation, and explicit bans on automated submission. The ecosystem is
        learning to price scarcity back in.
      </p>
    </div>
  ),
};
