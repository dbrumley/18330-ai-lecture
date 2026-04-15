import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 20,
  title: "AGI — what the labs actually mean",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">
        AGI &mdash; what the labs actually mean
      </h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          &ldquo;AGI&rdquo; sounds like &ldquo;human-level AI.&rdquo; The
          institutions racing toward it use narrower, often non-human
          definitions. When someone says AGI, ask <em>whose threshold</em>.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <div className="text-xs font-bold uppercase tracking-wide text-accent-blue">
            OpenAI
          </div>
          <p className="text-sm leading-snug">
            <strong>Charter (2018):</strong>{" "}
            <em>&ldquo;Highly autonomous systems that outperform humans at
            most economically valuable work.&rdquo;</em>
          </p>
          <p className="text-sm leading-snug">
            <strong>The Microsoft contract</strong> reportedly adds a
            financial floor:
            AGI is reached when OpenAI&rsquo;s systems can generate{" "}
            <strong>$100B in profit</strong>
            &nbsp;(per <em>The Information</em>, Dec 2024). A profit
            threshold, not a capability one.
          </p>
          <p className="text-sm leading-snug">
            <strong>Sam Altman</strong> has framed AGI informally as
            systems able to perform <em>&ldquo;any cognitive task a human
            can do.&rdquo;</em>
          </p>
          <p className="text-xs text-muted-foreground italic pt-1 border-t border-border">
            The public definition is economic; the practical definition is
            contractual.
          </p>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <div className="text-xs font-bold uppercase tracking-wide text-accent-teal">
            Anthropic (Dario Amodei)
          </div>
          <p className="text-sm leading-snug">
            Prefers <strong>&ldquo;powerful AI&rdquo;</strong> over AGI,
            which he calls <em>&ldquo;an imprecise term that has gathered a
            lot of sci-fi baggage and hype.&rdquo;</em>
          </p>
          <p className="text-sm leading-snug">
            <strong>Definition</strong> (<em>Machines of Loving Grace</em>,
            Oct 2024):
          </p>
          <ul className="text-sm space-y-1 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>Smarter than a Nobel laureate across biology, programming, math, engineering, writing</li>
            <li>Has every human virtual interface &mdash; text, audio, video, mouse/keyboard, internet</li>
            <li>Completes tasks that take <em>hours, days, or weeks</em> autonomously</li>
            <li>Runs as <strong>millions of copies at 10&ndash;100&times; human speed</strong></li>
          </ul>
          <p className="text-xs text-muted-foreground italic pt-1 border-t border-border">
            Summary: <em>&ldquo;a country of geniuses in a datacenter.&rdquo;</em>
          </p>
        </Reveal>
      </div>

      <Reveal
        step={3}
        className="rounded-md border-l-4 border-accent-red bg-card p-4 mt-auto"
      >
        <p className="text-sm leading-snug">
          The takeaway for security work: the people building these systems
          are not targeting a vague science-fiction goalpost. They are
          targeting <strong>specific economic or capability thresholds</strong>,
          and the security properties of what they ship depend on which
          threshold drove the decision. When a lab announces &ldquo;AGI&rdquo;
          in the next few years, the first question is which definition they
          mean &mdash; not whether it thinks like a human.
        </p>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Land two points. First, neither lab&rsquo;s definition is
        &ldquo;human-like consciousness.&rdquo; OpenAI&rsquo;s is
        task-competence plus an economic floor; Anthropic&rsquo;s is
        scale-plus-speed over expert-level cognition. Second, the Microsoft
        contractual definition is the most revealing: it says loudly that in
        practice, &ldquo;AGI&rdquo; is whatever the legal agreement needs it
        to mean for revenue-sharing to end.
      </p>
      <p>
        Verify the $100B Microsoft figure against the current reporting
        before class &mdash; it&rsquo;s been reported multiple times but the
        exact threshold may shift as the OpenAI / Microsoft relationship
        evolves.
      </p>
    </div>
  ),
};
