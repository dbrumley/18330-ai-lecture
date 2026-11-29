import { KeyInsight } from "@/components/key-insight";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 13,
  title: "Tokens & the Cost of Context",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-4">
      <h2 className="text-5xl font-bold tracking-tight">
        Tokens &amp; the Cost of Context
      </h2>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          everything in the window is tokens. Tokens bound you, cost you,
          and dilute the model&rsquo;s attention.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Reveal step={1} className="rounded-md border border-border bg-card p-4 space-y-2">
          <h3 className="text-lg font-semibold">What&rsquo;s a token</h3>
          <p className="text-base leading-snug">
            A subword unit from the model&rsquo;s vocabulary: roughly{" "}
            <strong>~4 characters of English</strong>, but variable. The
            tokenizer is fixed at training time.
          </p>
          <div className="rounded-sm bg-background/60 border border-border p-2 font-mono text-sm">
            <span className="text-accent-teal">&quot;Hello, world!&quot;</span>{" "}
            &rarr; <span className="text-accent-yellow">[Hello]</span>
            <span className="text-accent-yellow">[,]</span>
            <span className="text-accent-yellow">[ world]</span>
            <span className="text-accent-yellow">[!]</span>{" "}
            <span className="text-muted-foreground">= 4 tokens</span>
          </div>
        </Reveal>

        <Reveal step={2} className="rounded-md border border-border bg-card p-4 space-y-2">
          <h3 className="text-lg font-semibold">Window sizes have exploded</h3>
          <ul className="text-base space-y-1 list-disc list-outside pl-5 marker:text-accent-blue">
            <li><strong>GPT-3.5 (2022):</strong> 4K tokens</li>
            <li><strong>GPT-4 (2023):</strong> 8K&ndash;32K</li>
            <li><strong>Claude Sonnet 4.6:</strong> 200K</li>
            <li><strong>Claude Opus 4.7, Gemini 2.5:</strong> 1M</li>
          </ul>
          <p className="text-sm text-muted-foreground leading-snug">
            Ceiling on system + history + retrieved docs + tool outputs + reply.
          </p>
        </Reveal>

        <Reveal step={3} className="rounded-md border border-border bg-card p-4 space-y-2 col-span-2">
          <h3 className="text-lg font-semibold">What it costs you</h3>
          <p className="text-base leading-snug">
            Every token is billed, adds latency, and competes for attention. Long contexts get{" "}
            <strong>&ldquo;lost in the middle&rdquo;</strong>: the model attends less to any one
            passage.
          </p>
        </Reveal>
      </div>

      <Reveal step={4} className="mt-auto">
      <KeyInsight>
        Every token in the window is input the model acts on. Bigger windows mean more room
        for attacker text. Many-shot jailbreaking (section 3) gets stronger every time windows
        grow.
      </KeyInsight>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Tokens are the unit. The model never sees characters or JSON; it sees token IDs from a
        fixed vocabulary, which is why &ldquo;Hello, world!&rdquo; is 4 tokens, not 13.
      </p>
      <p>
        If asked about cost: input and output are billed separately, and prompt caching reuses an
        encoded prefix at roughly 90% off. Shared caches across tenants are a timing side channel,
        since hits return measurably faster than misses.
      </p>
    </div>
  ),
};
