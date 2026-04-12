import type { Slide } from "@/types/slides"

export const slide: Slide = {
  id: 2,
  title: "Why AI Security?",
  content: (
    <div className="flex h-full flex-col justify-center gap-10">
      {/* The tension */}
      <div>
        <h2 className="text-5xl font-bold tracking-tight">
          AI adoption is <span className="text-accent-red">changing</span>{" "}
          security
        </h2>
        <p className="mt-4 max-w-3xl text-xl leading-relaxed text-muted-foreground">
          Rapid advances in LLMs are fueling change fast.
        </p>
      </div>

      {/* Statistics grid */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-md border border-border bg-card p-5">
          <span className="text-4xl font-bold text-accent-blue">78%</span>
          <p className="mt-2 text-base leading-relaxed">
            of organizations used AI in 2024
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            <a
              href="https://hai.stanford.edu/ai-index/2025-ai-index-report"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-foreground"
            >
              Stanford HAI AI Index Report, 2025
            </a>
          </p>
        </div>

        <div className="rounded-md border border-border bg-card p-5">
          <span className="text-4xl font-bold text-accent-red">82%</span>
          <p className="mt-2 text-base leading-relaxed">
            of hackers are already using AI
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            <a
              href="https://www.bugcrowd.com/blog/inside-the-mind-of-a-hacker-2026/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-foreground"
            >
              Bugcrowd Inside the Mind of a Hacker, 2026
            </a>
          </p>
        </div>

        <div className="rounded-md border border-border bg-card p-5">
          <span className="text-4xl font-bold text-accent-yellow">4% &rarr; 93.9%</span>
          <p className="mt-2 text-base leading-relaxed">
            SWE-bench Verified in 2 years &mdash; AI went from barely functional to near-expert at autonomous software engineering
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            <a
              href="https://www-cdn.anthropic.com/08ab9158070959f88f296514c21b7facce6f52bc.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-foreground"
            >
              Anthropic Mythos Model Card, 2026
            </a>
          </p>
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        <strong>SWE-bench</strong> is a benchmark created by Princeton
        researchers that tests whether AI models can resolve real GitHub issues
        from popular open-source Python repositories. Each task gives the model
        a failing test and the codebase — the model must produce a patch that
        makes the test pass. "SWE-bench Verified" is a human-validated subset of
        500 problems confirmed to be solvable and unambiguous. A score of 93.9%
        means Mythos resolved 470 out of 500 real-world software engineering
        problems autonomously — bug fixes, feature implementations, and
        refactors.
      </p>
      <p>
        The security implication: if a model can autonomously understand large
        codebases well enough to diagnose and fix complex bugs, that same deep
        code comprehension is directly transferable to finding vulnerabilities.
        The capability gap between "fix this bug" and "find bugs like this" is
        narrow, and closing fast.
      </p>
    </div>
  ),
}
