import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 39,
  title: "Mythos — the capability frontier",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-4">
      <div>
        <h2 className="text-5xl font-bold tracking-tight">
          Mythos &mdash; the capability frontier
        </h2>
        <div className="mt-2 flex items-baseline gap-3 text-sm font-mono text-accent-blue">
          <a
            href="https://www-cdn.anthropic.com/08ab9158070959f88f296514c21b7facce6f52bc.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-accent-blue/40 underline-offset-4 hover:decoration-accent-blue transition-colors"
          >
            Model Card &rarr;
          </a>
          <span className="text-border">&middot;</span>
          <a
            href="https://red.anthropic.com/2026/mythos-preview/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-accent-blue/40 underline-offset-4 hover:decoration-accent-blue transition-colors"
          >
            Frontier Red Team report &rarr;
          </a>
          <span className="text-border">&middot;</span>
          <a
            href="https://www-cdn.anthropic.com/3edfc1a7f947aa81841cf88305cb513f184c36ae.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-accent-blue/40 underline-offset-4 hover:decoration-accent-blue transition-colors"
          >
            Alignment Risk Update &rarr;
          </a>
        </div>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-lg leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          finding real bugs in real code, and writing working exploits for them, is no longer
          theoretical. One model generation moved this from &ldquo;rare lucky hit&rdquo; to the
          default outcome.
        </p>
      </div>

      <div className="grid grid-cols-[1.1fr_1fr] gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-3 flex flex-col gap-2"
        >
          <img
            src="/offense/mythos-firefox.png"
            alt="Chart: Firefox 147 JS shell exploitation success by model. Sonnet 4.6: 4.4%. Opus 4.6: 14.4%. Mythos Preview: 72.4% successful exploit plus 11.6% register control."
            className="block w-full rounded-sm bg-white"
            loading="lazy"
          />
          <figcaption className="text-xs text-muted-foreground leading-snug">
            Mythos Preview wrote working Firefox JS shell exploits in{" "}
            <strong className="text-foreground">72.4%</strong> of trials, vs{" "}
            <strong className="text-foreground">4.4%</strong> for Sonnet 4.6 &mdash; nearly 100&times;
            the success rate, one generation apart.
          </figcaption>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-4 space-y-2"
        >
          <h3 className="text-base font-semibold">Why it matters for security</h3>
          <ul className="text-sm space-y-1 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>
              <strong>Not theoretical.</strong> Direct exploitation of a real, shipped browser
              engine &mdash; not a benchmark.
            </li>
            <li>
              <strong>Expert-weeks in hours.</strong> Anthropic: <em>&ldquo;write exploits in
              hours that expert pentesters said would have taken weeks.&rdquo;</em>
            </li>
            <li>
              <strong>Deep, dormant bugs.</strong> A 27-year-old TCP SACK bug in OpenBSD
              surfaced for under $50 per discovery. A 16-year-old H.264 FFmpeg bug found after
              years of fuzzing and expert review.
            </li>
            <li>
              <strong>Symmetric deployment.</strong> Attacker or defender &mdash; whoever runs
              the agent first wins that repo.
            </li>
          </ul>
        </Reveal>
      </div>

      {/* Anthropic's own risk report as corroboration */}
      <Reveal
        step={3}
        className="rounded-md border-l-4 border-accent-red bg-card p-4 mt-auto"
      >
        <div className="text-xs font-bold uppercase tracking-wide text-accent-red mb-1">
          From Anthropic&rsquo;s own risk report
        </div>
        <p className="text-sm leading-snug">
          METR red-teamed Mythos Preview against Anthropic&rsquo;s internal monitoring
          pipeline and <strong>discovered several specific novel vulnerabilities</strong>,
          some since patched. Anthropic lists{" "}
          <strong>autonomous exploitation of cybersecurity vulnerabilities</strong> as a
          concrete risk pathway, and flags Mythos as{" "}
          <em>&ldquo;very capable at software engineering and cybersecurity tasks.&rdquo;</em>
        </p>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The Firefox chart is the thing to land. Sonnet 4.6 wrote a working JS shell exploit
        2 times out of several hundred attempts (~1%). Mythos Preview did it 181 times. Same
        benchmark, one model generation apart, ~100&times; the success rate. That is the
        shape of the capability curve right now.
      </p>
      <p>
        The OSS-Fuzz tier-5 crashes (full control-flow hijack), the 27-year-old OpenBSD TCP
        SACK bug, and the FFmpeg H.264 finding are in the same Frontier Red Team report if
        you want more examples.
      </p>
    </div>
  ),
};
