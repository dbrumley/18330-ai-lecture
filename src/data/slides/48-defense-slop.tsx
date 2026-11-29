import { KeyInsight } from "@/components/key-insight";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 48,
  title: "AI Slop: Cheap to Write, Expensive to Check",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">
        AI Slop: Cheap to Write, Expensive to Check
      </h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          AI makes it cheap to write security reports that look real but are wrong. Checking
          each one still takes an expert&rsquo;s time.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal step={1} className="rounded-md border border-border bg-card p-5 space-y-2">
          <h3 className="text-lg font-semibold">What it looks like</h3>
          <ul className="text-lg space-y-2 list-disc list-outside pl-6 marker:text-accent-blue">
            <li>Bugs that don&rsquo;t exist in the code</li>
            <li>Made-up CVE numbers and exploit code</li>
            <li>Confident write-ups nobody can reproduce</li>
          </ul>
        </Reveal>

        <Reveal step={2} className="rounded-md border border-border bg-card p-5 space-y-2">
          <h3 className="text-lg font-semibold">Why it hurts defenders</h3>
          <ul className="text-lg space-y-2 list-disc list-outside pl-6 marker:text-accent-blue">
            <li>Experts spend hours disproving fake bugs</li>
            <li>Real bugs get lost in the noise</li>
            <li>Small open-source teams burn out</li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={3}>
        <a
          href="https://daniel.haxx.se/blog/2024/01/02/the-i-in-llm-stands-for-intelligence/"
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-md border-l-4 border-accent-red bg-card p-4 hover:border-l-8 transition-all"
        >
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">
            Example &middot; curl &middot; 2024 &rarr;
          </div>
          <p className="text-lg leading-snug">
            curl runs on billions of devices. Its maintainers received an AI-written report of a
            memory bug. It took three code reviews to confirm the bug did not exist.
          </p>
        </a>
      </Reveal>

      <Reveal step={4} className="mt-auto">
        <KeyInsight>
          Writing a convincing report used to take real effort, so most reports were worth
          reading. Now the effort falls on the reader.
        </KeyInsight>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        This audience may not know bug bounty: companies pay outside researchers for each valid
        bug they report, and platforms such as HackerOne and Bugcrowd run those programs. Paying
        per report rewards volume, which is why slop shows up there first. The same problem hits
        open-source maintainers and internal security teams.
      </p>
      <p>
        Background. Daniel Stenberg (curl, Jan 2024) also received a Bard-written report claiming
        CVE-2023-38545. Seth Larson (Python Software Foundation, Dec 2024): slop causes
        &ldquo;confusion, stress, frustration, and&hellip; isolation due to the secretive nature
        of security reports.&rdquo; Bugcrowd (Mar 2026) saw a 334% queue spike in three weeks and
        responded with bans for report farming, suspensions after ten invalid reports, and ID
        verification.
      </p>
    </div>
  ),
};
