import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type TeamRow = {
  rank: number;
  name: string;
  affiliation: string;
  prize: string;
  highlight?: boolean;
};

// Verify affiliations / prizes against the official DARPA AIxCC results
// before use. #3 Theori confirmed CMU alumni by the instructor.
const teams: TeamRow[] = [
  {
    rank: 1,
    name: "Team Atlanta",
    affiliation: "Georgia Tech, SNU, KAIST, POSTECH, Samsung Research",
    prize: "$4M",
  },
  {
    rank: 2,
    name: "Trail of Bits",
    affiliation: "Trail of Bits (New York)",
    prize: "$3M",
  },
  {
    rank: 3,
    name: "Theori",
    affiliation: "Theori \u2014 founded by CMU alumni",
    prize: "$1.5M",
    highlight: true,
  },
];

export const slide: Slide = {
  id: 41,
  title: "AI Cyber Challenge (AIxCC)",
  reveals: 2,
  content: (
    <div className="flex h-full flex-col gap-4">
      <div>
        <h2 className="text-5xl font-bold tracking-tight">AI Cyber Challenge (AIxCC)</h2>
        <a
          href="https://aicyberchallenge.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm font-mono text-accent-blue mt-2 underline decoration-accent-blue/40 underline-offset-4 hover:decoration-accent-blue transition-colors"
        >
          DARPA &middot; 2023&ndash;2025 &middot; finals at DEF CON 33 &rarr;
        </a>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-lg leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          CGC for the LLM era. Cyber Reasoning Systems that find <em>and</em> patch
          vulnerabilities in real open-source code. This time, LLMs work alongside program
          analysis.
        </p>
      </div>

      <div className="grid grid-cols-[1fr_1.1fr] gap-4 flex-1">
        {/* Scoreboard */}
        <Reveal step={1} className="rounded-md border border-border bg-card p-4 space-y-3">
          <div className="flex items-baseline justify-between">
            <h3 className="text-base font-semibold">Final scoreboard</h3>
            <span className="text-xs text-muted-foreground font-mono">DEF CON 33</span>
          </div>

          <div className="space-y-2">
            {teams.map((t) => (
              <div
                key={t.rank}
                className={`flex items-center gap-3 rounded-sm border p-3 ${
                  t.highlight
                    ? "border-accent-yellow bg-accent-yellow/5"
                    : "border-border bg-background/40"
                }`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full font-bold text-sm ${
                    t.highlight
                      ? "bg-accent-yellow text-black"
                      : "bg-muted text-foreground"
                  }`}
                >
                  #{t.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold leading-tight">{t.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{t.affiliation}</div>
                </div>
                <div className="font-mono text-sm text-muted-foreground">{t.prize}</div>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground italic pt-1">
            Third place <strong className="text-foreground not-italic">Theori</strong> was
            founded by CMU alumni.
          </p>
        </Reveal>

        {/* What changed */}
        <Reveal step={2} className="rounded-md border border-border bg-card p-4 space-y-3">
          <h3 className="text-base font-semibold">What changed from CGC</h3>
          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>
              <strong>Target shifted</strong> from small custom binaries to{" "}
              <em>real open-source codebases</em> (Linux kernel, SQLite, Jenkins, Apache Tika, &hellip;)
            </li>
            <li>
              <strong>LLMs joined the stack</strong> &mdash; CRSes combine symbolic execution and
              fuzzing with LLM-driven triage, patch synthesis, and exploit writing
            </li>
            <li>
              <strong>Patches count as much as exploits</strong> &mdash; systems must produce
              working fixes
            </li>
            <li>
              <strong>Open-sourced afterward</strong> &mdash; DARPA required top CRSes to publish
              their systems
            </li>
          </ul>

          <p className="text-sm leading-snug text-accent-yellow font-semibold pt-1 border-t border-border">
            Finding and fixing real CVEs at scale, autonomously, is no longer theoretical.
          </p>
        </Reveal>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Verify the scoreboard rows against DARPA&rsquo;s official results before presenting.
        The placement shown here has Theori at #3 (instructor-confirmed), and Team
        Atlanta / Trail of Bits at #1 / #2 from best recollection; double-check the prize
        amounts. Point out the CMU connection at #3: every major autonomous-cyber
        competition in the last decade has had a CMU team at the podium.
      </p>
    </div>
  ),
};
