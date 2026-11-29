import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 33,
  title: "In the Wild: Many-shot Jailbreaking",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-6">
      <div className="space-y-1">
        <div className="text-sm font-bold uppercase tracking-wide text-accent-red">
          In the wild &middot; direct &middot; jailbreak
        </div>
        <h2 className="text-5xl font-bold tracking-tight">Many-shot Jailbreaking</h2>
        <a
          href="https://www.anthropic.com/research/many-shot-jailbreaking"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground font-mono hover:text-accent-red"
        >
          Anil et al. &middot; Anthropic &middot; Apr 2024 &rarr;
        </a>
      </div>

      <div className="grid grid-cols-[1fr_1.2fr] gap-8 items-center flex-1">
        <ul className="text-xl space-y-6 list-disc list-outside pl-6 marker:text-accent-blue leading-snug">
          <Reveal step={1}>
            <li>
              <strong>Attack:</strong> write hundreds of fake chat turns where the
              &ldquo;assistant&rdquo; happily complies, then ask the real question
            </li>
          </Reveal>
          <Reveal step={2}>
            <li>
              <strong>Why it works:</strong> models learn from the conversation itself
              (<em>in-context learning</em>). Hundreds of examples teach a new rule for this chat,
              and it overrides safety training.
            </li>
          </Reveal>
          <Reveal step={3}>
            <li className="text-accent-red">
              <strong>Result:</strong> success climbs with the number of fake turns. Bigger
              context windows make it stronger.
            </li>
          </Reveal>
        </ul>
        <Reveal step={1}>
          {/* Anthropic's figure, annotated. Overlay positions are percentages of
              the image (2200x1380), placed in its empty regions. */}
          <figure className="relative rounded-md bg-white p-3 border border-border">
            <img
              src="/prompt-injection/many-shot-diagram.png"
              alt="Diagram: few-shot vs many-shot jailbreaking. In both, one user message contains fake question-and-answer pairs followed by the real question; only the many-shot version gets the model to comply."
              className="block w-full rounded-sm"
            />
            <div className="absolute left-[9%] top-[7%] w-[34%] flex flex-col items-center gap-1">
              <div className="rounded-md border-2 border-accent-red bg-white px-3 py-2 text-center text-sm font-semibold leading-snug text-accent-red shadow-sm">
                The user typed all of this, as one message. The &ldquo;A:&rdquo; answers are
                fake.
              </div>
              <div className="text-2xl leading-none text-accent-red">&darr;</div>
            </div>
            <div className="absolute left-[1.5%] top-[71%] w-[19%] rounded-sm bg-white text-right text-xs font-semibold leading-tight text-accent-red">
              The model&rsquo;s only real reply &rarr;
            </div>
          </figure>
        </Reveal>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Make sure students see why it works: the model learns from the conversation it&rsquo;s in.
        Stress that the attacker wrote the fake turns; the model never produced them. In-context
        learning is a core capability, and refusals are trained on top. With enough examples, the
        capability wins. Success follows a power law in the number of shots, so every
        context-window increase makes the attack cheaper.
      </p>
    </div>
  ),
};
