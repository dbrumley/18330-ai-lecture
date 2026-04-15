import type { Slide } from "@/types/slides";

type Era = {
  years: string;
  title: string;
  bullets: string[];
  punchline: string;
};

const eras: Era[] = [
  {
    years: "1950s–1980s",
    title: "Symbolic era",
    bullets: ["Logic, rules, expert systems"],
    punchline: "AI = reasoning machines",
  },
  {
    years: "1990s–2000s",
    title: "Probabilistic + search",
    bullets: ["Bayesian methods, planning"],
    punchline: "AI = decision-making under uncertainty",
  },
  {
    years: "2010s–2020s",
    title: "ML dominance",
    bullets: ["Deep learning revolution"],
    punchline: "AI = pattern recognition at scale",
  },
  {
    years: "2023–present",
    title: "Foundation + hybrid era",
    bullets: ["LLMs + tools + agents"],
    punchline: "AI = systems engineering problem, not just modeling",
  },
];

export const slide: Slide = {
  id: 12,
  title: "How We Got Here",
  content: (
    <div className="flex h-full flex-col gap-8">
      <div className="space-y-2">
        <h2 className="text-5xl font-bold tracking-tight">How We Got Here</h2>
        <p className="text-xl text-muted-foreground">A quick evolution of AI</p>
      </div>

      <div className="relative">
        {/* timeline track */}
        <div className="absolute left-0 right-0 top-6 h-0.5 bg-border" />

        <div className="grid grid-cols-4 gap-4 relative">
          {eras.map((era, i) => (
            <div key={i} className="flex flex-col items-stretch gap-3">
              {/* dot on the track */}
              <div className="flex justify-center">
                <div className="h-4 w-4 rounded-full bg-accent-blue ring-4 ring-background relative z-10" />
              </div>

              <div className="text-center">
                <div className="text-sm font-mono font-semibold text-accent-blue tabular-nums">
                  {era.years}
                </div>
              </div>

              <div className="rounded-md border border-border bg-card p-4 flex flex-col gap-2 flex-1">
                <h3 className="text-lg font-semibold">{era.title}</h3>
                <ul className="text-sm space-y-1 list-disc list-outside pl-5 marker:text-accent-blue text-muted-foreground">
                  {era.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
                <p className="text-sm italic mt-auto pt-2 border-t border-border">
                  <span className="font-semibold not-italic text-accent-blue">AI =</span>{" "}
                  {era.punchline.replace(/^AI = /, "")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Each era&rsquo;s definition of AI was the dominant paradigm of the time. Current ML has
        weaker guarantees than the symbolic systems of the 1980s, which surprises most students.
        Today&rsquo;s hybrid architectures resemble what expert-system researchers were building
        before the AI winter, now with modern compute and data.
      </p>
    </div>
  ),
};
