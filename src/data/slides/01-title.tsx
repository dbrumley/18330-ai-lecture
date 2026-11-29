import type { Slide } from "@/types/slides"

export const slide: Slide = {
  id: 1,
  title: "AI Cyber-security",
  content: (
    <div className="flex h-full items-center justify-center gap-16">
      {/* Left — text */}
      <div className="flex flex-1 flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="h-px max-w-16 flex-1 bg-accent-blue" />
          <span className="text-base font-medium tracking-widest text-accent-blue uppercase">
            Prof. David Brumley
          </span>
        </div>

        <div>
          <h1 className="text-7xl leading-none font-bold tracking-tight">
            <span className="text-accent-blue">AI</span> Cybersecurity
          </h1>
          <div className="mt-4 h-1 w-24 rounded-full bg-accent-blue" />
        </div>

        <p className="max-w-sm text-xl leading-relaxed text-muted-foreground">
          Understanding AI in a security context.
        </p>

        <div className="mt-2 flex items-center gap-3">
          <span className="inline-flex items-center rounded-full border border-accent-blue/30 bg-accent-blue/10 px-3 py-1 text-sm font-medium text-accent-blue">
            Adversarial ML
          </span>
          <span className="inline-flex items-center rounded-full border border-accent-teal/30 bg-accent-teal/10 px-3 py-1 text-sm font-medium text-accent-teal">
            Privacy
          </span>
          <span className="inline-flex items-center rounded-full border border-accent-red/30 bg-accent-red/10 px-3 py-1 text-sm font-medium text-accent-red">
            Robustness
          </span>
        </div>
      </div>

      {/* Right — XKCD 1838 */}
      <div className="flex flex-shrink-0 flex-col items-center gap-3">
        <div className="rounded-lg border border-border bg-card p-4 shadow-lg shadow-black/20">
          <img
            src="https://imgs.xkcd.com/comics/machine_learning.png"
            alt="XKCD 1838: Machine Learning — 'The pile gets soaked with data and starts to get mushy over time, so it's technically recurrent.'"
            className="max-h-[380px] w-auto"
          />
        </div>
        <a
          href="https://xkcd.com/1838/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          xkcd.com/1838
        </a>
      </div>
    </div>
  ),
}
