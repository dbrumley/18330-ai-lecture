import { LearningIcon } from "@/components/mechanism-icons";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

// Illustrative next-token distribution. Numbers are made up for teaching.
const nextTokens = [
  { token: "Paris", p: 0.92 },
  { token: "a", p: 0.03 },
  { token: "the", p: 0.02 },
  { token: "located", p: 0.01 },
];

export const slide: Slide = {
  id: 8,
  title: "Large Language Models",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center gap-4">
        <LearningIcon className="h-14 w-14 text-accent-blue" />
        <h2 className="text-5xl font-bold tracking-tight">Large Language Models</h2>
      </div>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          an LLM is a learned function that predicts the next token. Chat, code, and agents are
          that function called in a loop.
        </p>
      </div>

      {/* Next-token prediction */}
      <Reveal step={1}>
        <div className="rounded-md border border-border bg-card px-5 py-4 grid grid-cols-[1fr_1.4fr] gap-6 items-center">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Input</div>
            <div className="font-mono text-2xl">
              The capital of France is<span className="text-accent-blue animate-pulse">&#9646;</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Pick a token, append it, call again. That&rsquo;s generation.
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Output: p(next token | everything before it)
            </div>
            {nextTokens.map((t) => (
              <div key={t.token} className="grid grid-cols-[6rem_1fr_3.5rem] items-center gap-3">
                <span className="font-mono text-lg">{t.token}</span>
                <div className="h-4 rounded-sm bg-background/60">
                  <div className="h-4 rounded-sm bg-accent-blue" style={{ width: `${t.p * 100}%` }} />
                </div>
                <span className="font-mono text-sm tabular-nums text-muted-foreground">{t.p.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal step={2}>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-md border border-border bg-card p-4 space-y-1">
            <h3 className="text-lg font-semibold">How it&rsquo;s built</h3>
            <p className="text-base leading-snug">
              <strong>Pretrain</strong> on trillions of tokens of web text.{" "}
              <strong>Post-train</strong> on human feedback to follow instructions.
            </p>
          </div>
          <div className="rounded-md border border-border bg-card p-4 space-y-1">
            <h3 className="text-lg font-semibold">Where it fits</h3>
            <p className="text-base leading-snug">
              <strong>Learning</strong>: a function fit to data. Add tools and a loop and you
              get a <strong>hybrid</strong>.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal step={3} className="mt-auto">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
            <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">Strength</div>
            <p className="text-base">One model handles almost any text task</p>
          </div>
          <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
            <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">Weakness</div>
            <p className="text-base">Optimized for plausible, not true. Follows instructions from whoever wrote the text.</p>
          </div>
        </div>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        This is what most students mean by &ldquo;AI.&rdquo; Place it on the map: an LLM is a deep
        net trained self-supervised on text, so it sits in the Learning row. It outputs
        probabilities, but that is not Bayesian reasoning: it never represents what it
        doesn&rsquo;t know. The probabilities on the slide are illustrative.
      </p>
      <p>
        Both weaknesses set up section 3. &ldquo;Plausible, not true&rdquo; is hallucination.
        &ldquo;Follows instructions from whoever wrote the text&rdquo; is prompt injection.
      </p>
    </div>
  ),
};
