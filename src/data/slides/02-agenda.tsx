import { Bar, BarChart, Cell, Pie, PieChart } from "recharts"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import type { Slide } from "@/types/slides"

const pieConfig1: ChartConfig = {
  filled: { color: "var(--color-accent-blue)" },
  empty: { color: "var(--muted-foreground)" },
}

const pieConfig2: ChartConfig = {
  filled: { color: "var(--color-accent-red)" },
  empty: { color: "var(--muted-foreground)" },
}

const barConfig: ChartConfig = {
  score: { label: "SWE-bench" },
}

const barData = [
  { year: "2024", score: 4 },
  { year: "2026", score: 93.9 },
]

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

      {/* Statistics grid — chart on top, number, then text */}
      <div className="grid grid-cols-3 gap-4">
        {/* 88% adoption */}
        <div className="rounded-md border border-border bg-card p-5 flex flex-col items-center text-center">
          <ChartContainer config={pieConfig1} className="h-[120px] w-[120px]">
            <PieChart>
              <Pie
                data={[{ value: 88 }, { value: 12 }]}
                dataKey="value"
                innerRadius={36}
                outerRadius={50}
                startAngle={90}
                endAngle={-270}
                strokeWidth={0}
                isAnimationActive
                animationBegin={0}
                animationDuration={1200}
              >
                <Cell fill="var(--color-filled)" />
                <Cell fill="var(--color-empty)" />
              </Pie>
            </PieChart>
          </ChartContainer>
          <span className="text-4xl font-bold mt-2">88%</span>
          <p className="mt-2 text-base leading-relaxed">
            of organizations used AI in 2025
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            <a
              href="https://hai.stanford.edu/ai-index/2026-ai-index-report"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-foreground"
            >
              Stanford HAI, 2026
            </a>
          </p>
        </div>

        {/* 82% hackers */}
        <div className="rounded-md border border-border bg-card p-5 flex flex-col items-center text-center">
          <ChartContainer config={pieConfig2} className="h-[120px] w-[120px]">
            <PieChart>
              <Pie
                data={[{ value: 82 }, { value: 18 }]}
                dataKey="value"
                innerRadius={36}
                outerRadius={50}
                startAngle={90}
                endAngle={-270}
                strokeWidth={0}
                isAnimationActive
                animationBegin={0}
                animationDuration={1200}
              >
                <Cell fill="var(--color-filled)" />
                <Cell fill="var(--color-empty)" />
              </Pie>
            </PieChart>
          </ChartContainer>
          <span className="text-4xl font-bold mt-2">82%</span>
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
              Bugcrowd, 2026
            </a>
          </p>
        </div>

        {/* 4% → 93.9% velocity */}
        <div className="rounded-md border border-border bg-card p-5 flex flex-col items-center text-center">
          <ChartContainer config={barConfig} className="h-[120px] w-[140px]">
            <BarChart data={barData} barGap={8}>
              <Bar
                dataKey="score"
                radius={[4, 4, 0, 0]}
                isAnimationActive
                animationBegin={0}
                animationDuration={1200}
              >
                {barData.map((entry, index) => (
                  <Cell
                    key={entry.year}
                    fill={
                      index === 0
                        ? "var(--muted-foreground)"
                        : "var(--color-accent-yellow)"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
          <span className="text-4xl font-bold mt-2">4% &rarr; 93.9%</span>
          <p className="mt-2 text-base leading-relaxed">
            SWE-bench Verified in just 2 years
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
