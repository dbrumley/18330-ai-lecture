import type { Slide } from "@/types/slides"

const cardClass =
  "rounded-md border border-border bg-card p-4 flex flex-col items-center gap-3 text-center"
const svgClass = "h-20 w-full text-accent-blue"

export const slide: Slide = {
  id: 5,
  title: "What is AI?",
  content: (
    <div className="flex h-full flex-col justify-center gap-10">
      <h2 className="text-5xl font-bold tracking-tight">What is AI?</h2>

      <div className="rounded-md border border-border bg-card p-6">
        <p className="text-2xl leading-snug">
          <span className="font-bold text-accent-blue">AI</span> = systems that{" "}
          <strong>perceive</strong>, <strong>reason</strong>,{" "}
          <strong>decide</strong>, or <strong>act</strong> intelligently under
          uncertainty.
        </p>
      </div>

      <div className="space-y-5">
        <p className="text-xl text-muted-foreground">
          That can be implemented via:
        </p>

        <div className="grid grid-cols-6 gap-3">
          {/* Learning (ML) — neural net */}
          <div className={cardClass}>
            <svg
              viewBox="0 0 100 80"
              className={svgClass}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              {/* connections */}
              <g opacity="0.45">
                {[20, 40, 60].flatMap((y1) =>
                  [15, 35, 55, 75].map((y2) => (
                    <line
                      key={`${y1}-${y2}-a`}
                      x1="18"
                      y1={y1}
                      x2="50"
                      y2={y2}
                    />
                  ))
                )}
                {[15, 35, 55, 75].flatMap((y1) =>
                  [30, 50].map((y2) => (
                    <line
                      key={`${y1}-${y2}-b`}
                      x1="50"
                      y1={y1}
                      x2="82"
                      y2={y2}
                    />
                  ))
                )}
              </g>
              {/* nodes */}
              {[20, 40, 60].map((cy) => (
                <circle
                  key={`in-${cy}`}
                  cx="18"
                  cy={cy}
                  r="4"
                  fill="currentColor"
                />
              ))}
              {[15, 35, 55, 75].map((cy) => (
                <circle
                  key={`hid-${cy}`}
                  cx="50"
                  cy={cy}
                  r="4"
                  fill="currentColor"
                />
              ))}
              {[30, 50].map((cy) => (
                <circle
                  key={`out-${cy}`}
                  cx="82"
                  cy={cy}
                  r="4"
                  fill="currentColor"
                />
              ))}
            </svg>
            <div className="text-base font-semibold">Learning</div>
            <div className="-mt-1 text-xs text-muted-foreground">ML</div>
          </div>

          {/* Reasoning (symbolic) — P → Q */}
          <div className={cardClass}>
            <svg viewBox="0 0 100 80" className={svgClass} fill="currentColor">
              <text
                x="14"
                y="50"
                fontSize="32"
                fontFamily="Georgia, serif"
                fontStyle="italic"
              >
                P
              </text>
              <line
                x1="38"
                y1="42"
                x2="62"
                y2="42"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              <polygon points="62,37 72,42 62,47" />
              <text
                x="76"
                y="50"
                fontSize="32"
                fontFamily="Georgia, serif"
                fontStyle="italic"
              >
                Q
              </text>
              <text x="44" y="30" fontSize="14" fontFamily="Georgia, serif">
                →
              </text>
            </svg>
            <div className="text-base font-semibold">Reasoning</div>
            <div className="-mt-1 text-xs text-muted-foreground">symbolic</div>
          </div>

          {/* Search / planning — minimax tree */}
          <div className={cardClass}>
            <svg
              viewBox="0 0 100 80"
              className={svgClass}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {/* edges */}
              <line x1="50" y1="18" x2="25" y2="40" />
              <line x1="50" y1="18" x2="75" y2="40" />
              <line x1="25" y1="40" x2="12" y2="65" />
              <line x1="25" y1="40" x2="35" y2="65" />
              <line x1="75" y1="40" x2="65" y2="65" />
              <line x1="75" y1="40" x2="88" y2="65" />
              {/* root: max (triangle up) */}
              <polygon points="50,8 42,22 58,22" fill="currentColor" />
              {/* mid: min (triangle down) */}
              <polygon points="25,32 17,46 33,46" fill="none" />
              <polygon points="75,32 67,46 83,46" fill="none" />
              {/* leaves */}
              <circle cx="12" cy="68" r="3.5" fill="currentColor" />
              <circle cx="35" cy="68" r="3.5" fill="currentColor" />
              <circle cx="65" cy="68" r="3.5" fill="currentColor" />
              <circle cx="88" cy="68" r="3.5" fill="currentColor" />
            </svg>
            <div className="text-base font-semibold">Search</div>
            <div className="-mt-1 text-xs text-muted-foreground">planning</div>
          </div>

          {/* Optimization — gradient descent on parabola */}
          <div className={cardClass}>
            <svg
              viewBox="0 0 100 80"
              className={svgClass}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M 8 10 Q 50 110 92 10" />
              {/* descent ticks along curve */}
              <circle cx="22" cy="32" r="2.5" fill="currentColor" />
              <circle cx="34" cy="50" r="2.5" fill="currentColor" />
              <circle cx="44" cy="62" r="2.5" fill="currentColor" />
              {/* minimum */}
              <circle cx="50" cy="68" r="4.5" fill="currentColor" />
              {/* arrow showing direction */}
              <path d="M 22 32 L 48 66" strokeWidth="1" strokeDasharray="3 3" />
            </svg>
            <div className="text-base font-semibold">Optimization</div>
            <div className="-mt-1 text-xs text-muted-foreground">
              efficiency
            </div>
          </div>

          {/* Probabilistic — bell curve */}
          <div className={cardClass}>
            <svg
              viewBox="0 0 100 80"
              className={svgClass}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {/* axis */}
              <line
                x1="8"
                y1="65"
                x2="92"
                y2="65"
                strokeWidth="1"
                opacity="0.5"
              />
              {/* bell curve */}
              <path d="M 10 65 C 30 65, 35 15, 50 15 C 65 15, 70 65, 90 65" />
              {/* mean tick */}
              <line x1="50" y1="62" x2="50" y2="70" strokeWidth="1" />
            </svg>
            <div className="text-base font-semibold">Probabilistic</div>
            <div className="-mt-1 text-xs text-muted-foreground">Bayesian</div>
          </div>

          {/* Hybrid — three overlapping circles */}
          <div className={cardClass}>
            <svg
              viewBox="0 0 100 80"
              className={svgClass}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="38" cy="34" r="22" />
              <circle cx="62" cy="34" r="22" />
              <circle cx="50" cy="55" r="22" />
            </svg>
            <div className="text-base font-semibold">Hybrid</div>
            <div className="-mt-1 text-xs text-muted-foreground">
              approaches
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Anchor the section by widening students' frame: AI is a goal
        (intelligent behavior under uncertainty), not a technique. ML dominates
        the conversation today, but symbolic reasoning, classical
        search/planning, and optimization are all still AI &mdash; and most
        production systems are hybrids.
      </p>
      <p>
        Why this matters for the security course: the attack surface differs by
        mechanism. Adversarial examples target learned models; prompt injection
        targets LLM reasoning; planner manipulation targets search-based agents.
        Knowing the mechanism tells you where to look.
      </p>
    </div>
  ),
}
