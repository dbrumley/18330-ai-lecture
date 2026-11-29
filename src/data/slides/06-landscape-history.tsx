import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type Era = {
  years: string;
  title: string;
  question: string;
  landmarks: string;
  punchline: string;
};

// Each era is organized around one of the four questions on the "What is AI?"
// slide. Landmarks are one line each; detail lives in the notes.
const eras: Era[] = [
  {
    years: "1950s–1980s",
    title: "Symbolic era",
    question: "What follows from what I know?",
    landmarks: "Logic Theorist, MYCIN, expert systems",
    punchline: "AI = reasoning machines",
  },
  {
    years: "1990s–2000s",
    title: "Probabilistic + search",
    question: "What should I believe, and what should I do?",
    landmarks: "Deep Blue (1997), HMM speech recognition, Bayes-net diagnosis",
    punchline: "AI = decision-making under uncertainty",
  },
  {
    years: "2012–2021",
    title: "Deep learning",
    question: "What function fits this data?",
    landmarks: "AlexNet (2012), AlphaGo (2016), Transformers (2017)",
    punchline: "AI = pattern recognition at scale",
  },
  {
    years: "2022–present",
    title: "Foundation models + hybrids",
    question: "Can one model do all of it, with tools?",
    landmarks: "ChatGPT (2022), tool use, agents",
    punchline: "AI = a systems engineering problem",
  },
];

export const slide: Slide = {
  id: 6,
  title: "How We Got Here",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-8">
      <div className="space-y-2">
        <h2 className="text-5xl font-bold tracking-tight">How We Got Here</h2>
        <p className="text-xl text-muted-foreground">Each era bet on a different question</p>
      </div>

      <div className="relative">
        {/* timeline track */}
        <div className="absolute left-0 right-0 top-6 h-0.5 bg-border" />

        <div className="grid grid-cols-4 gap-4 relative">
          {eras.map((era, i) => (
            <Reveal key={i} step={i + 1} className="flex flex-col items-stretch gap-3">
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
                <p className="text-base italic text-accent-blue leading-snug">
                  &ldquo;{era.question}&rdquo;
                </p>
                <p className="text-sm text-muted-foreground">{era.landmarks}</p>
                <p className="text-sm italic mt-auto pt-2 border-t border-border">
                  <span className="font-semibold not-italic text-accent-blue">AI =</span>{" "}
                  {era.punchline.replace(/^AI = /, "")}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Each era&rsquo;s definition of AI was whichever family was winning. Today&rsquo;s ML has
        weaker guarantees than 1980s symbolic systems, which surprises most students. The current
        hybrid era looks a lot like what expert-system researchers wanted, with modern compute and
        data: an LLM for fuzzy judgment, tools and solvers for the parts that need to be exact.
      </p>
      <p>
        Security tooling followed the same arc. CGC in 2016 was won with symbolic execution and
        fuzzing; AIxCC in 2025 was won by systems that put LLMs on top of them.
      </p>
    </div>
  ),
};
