import {
  LearningIcon,
  ProbabilisticIcon,
  ReasoningIcon,
  SearchIcon,
} from "@/components/mechanism-icons";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type Family = {
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  name: string;
  question: string;
  technique: string;
  security: string;
};

// Four core families, following Russell & Norvig's top-level parts. Each row
// is "the question this family answers," which is what separates them.
// Optimization is deliberately not a row: it is the engine under all four.
const families: Family[] = [
  {
    Icon: ReasoningIcon,
    name: "Logic",
    question: "What follows from what I know?",
    technique: "Rule engines, SAT / SMT solvers",
    security: "Symbolic execution (Mayhem)",
  },
  {
    Icon: SearchIcon,
    name: "Search",
    question: "What sequence of actions reaches the goal?",
    technique: "A*, minimax, MCTS, planners",
    security: "Coverage-guided fuzzing (AFL)",
  },
  {
    Icon: ProbabilisticIcon,
    name: "Probability",
    question: "Given the evidence, what should I believe?",
    technique: "Bayes nets, HMMs, Kalman filters",
    security: "Spam filters, alert correlation",
  },
  {
    Icon: LearningIcon,
    name: "Learning",
    question: "What function fits this data?",
    technique: "Classifiers, deep nets, LLMs",
    security: "Malware classifiers",
  },
];

const cell = "py-3 px-4 flex items-center";

export const slide: Slide = {
  id: 5,
  title: "What is AI?",
  reveals: 5,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">What is AI?</h2>

      {/* Definition + standard reference side-by-side */}
      <div className="grid grid-cols-[2fr_1fr] gap-4">
        <div className="rounded-md border border-border bg-card p-5 flex items-center">
          <p className="text-2xl leading-snug">
            <span className="font-bold text-accent-blue">AI</span> = systems that{" "}
            <strong>perceive</strong>, <strong>reason</strong>, <strong>decide</strong>, or{" "}
            <strong>act</strong> intelligently under uncertainty. A goal, not a technique.
          </p>
        </div>

        <a
          href="https://aima.cs.berkeley.edu/"
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-md border border-border bg-card p-3 flex items-center gap-3 hover:border-accent-blue transition-colors"
        >
          <img
            src="/landscape/russell-norvig.jpg"
            alt="Russell &amp; Norvig, Artificial Intelligence: A Modern Approach"
            className="h-20 w-auto rounded-sm shadow-sm shrink-0"
          />
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-widest text-accent-blue">
              Standard reference
            </div>
            <div className="text-sm font-semibold leading-tight mt-0.5 group-hover:text-accent-blue transition-colors">
              Russell &amp; Norvig
            </div>
            <div className="text-xs text-muted-foreground mt-0.5 leading-snug">
              AI: A Modern Approach &middot; 4th ed.
            </div>
          </div>
        </a>
      </div>

      {/* Four families, distinguished by the question each answers */}
      <div className="rounded-md border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-[1.1fr_2fr_1.6fr_1.6fr] text-xs font-bold uppercase tracking-widest text-muted-foreground">
          <div className="py-2 px-4">Family</div>
          <div className="py-2 px-4">Question it answers</div>
          <div className="py-2 px-4">Classic techniques</div>
          <div className="py-2 px-4">Security example</div>
        </div>
        {families.map((f, i) => (
          <Reveal key={f.name} step={i + 1}>
            <div className="grid grid-cols-[1.1fr_2fr_1.6fr_1.6fr] border-t border-border text-lg">
              <div className={`${cell} gap-3 font-semibold`}>
                <f.Icon className="h-8 w-8 shrink-0 text-accent-blue" />
                {f.name}
              </div>
              <div className={`${cell} italic`}>&ldquo;{f.question}&rdquo;</div>
              <div className={`${cell} text-base text-muted-foreground`}>{f.technique}</div>
              <div className={`${cell} text-base text-muted-foreground`}>{f.security}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal step={5}>
        <div className="rounded-md border-l-4 border-accent-blue bg-card p-4">
          <p className="text-lg">
            <strong>Where does ChatGPT fit?</strong> It&rsquo;s a system, not one family. The model
            is Learning: it predicts the next token. Tool calls connect it to the rest: web
            search, code, and solvers.
          </p>
        </div>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The families differ by the question they answer, not by whether they use probabilities.
        A classifier outputs p(y | x), but only for the one question it was trained on, with all
        inputs present. A Bayes net models the joint distribution, so you can ask any query in any
        direction and marginalize out what you didn&rsquo;t observe. Optimization returns a single
        best point and needs no probabilities at all.
      </p>
      <p>
        They compose. AlphaGo is MCTS (search) guided by learned value and policy nets, trained by
        gradient descent (optimization). Physical AI and hybrid systems are combinations, not new
        families. CGC was won with logic and search; AIxCC added learning. That arc comes back in
        section 4.
      </p>
      <p>
        ChatGPT is the model plus a system around it. Next-token prediction alone gives a document
        completer; post-training (slide 10) makes it follow instructions, and tool calls reach the
        other families. Optimization is the engine under all four: training minimizes a loss,
        search minimizes a cost.
      </p>
    </div>
  ),
};
