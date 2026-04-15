import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 44,
  title: "Compliance & Governance",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Compliance &amp; Governance</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          AI creates new compliance obligations <em>and</em> gives us new tools to meet them.
          Policy-as-code, now for models.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Frameworks &amp; regulation
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>NIST AI RMF</strong> (2023) &mdash; US voluntary risk-management framework</li>
            <li><strong>EU AI Act</strong> (2024&ndash;2027) &mdash; risk-tiered obligations, phased enforcement</li>
            <li><strong>ISO/IEC 42001</strong> (2023) &mdash; certifiable AI management systems</li>
            <li><strong>SOC 2 / ISO 27001</strong> &mdash; still baseline for AI vendors</li>
            <li><strong>State laws</strong> &mdash; Colorado AI Act, NY LL 144, CA SB 53</li>
          </ul>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Tools that turn rules into artifacts
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Vanta / Drata / Secureframe</strong> &mdash; automated audit evidence</li>
            <li><strong>Credo AI, Fairly AI, Holistic AI</strong> &mdash; AI-specific governance</li>
            <li><strong>Model cards &amp; eval cards</strong> &mdash; standardized artifacts per model</li>
            <li><strong>Evals as policy</strong> &mdash; safety benchmarks gating deployment</li>
            <li><strong>Model SBOMs</strong> &mdash; trace data, weights, adapters to source</li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={3} className="rounded-md border-l-4 border-accent-green bg-card p-4 mt-auto">
        <p className="text-base leading-snug">
          What you should walk away knowing: if you build or deploy AI in production, you
          are on the hook for documented risk assessment, evaluations, and incident reporting.
          The era of &ldquo;move fast and ship a model&rdquo; is ending, and the tooling to do
          governance at software speed is the emerging market.
        </p>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Flag the state-law patchwork. Colorado AI Act takes effect in 2026; NY City Local Law
        144 already applies to hiring tools; CA SB 53 covers frontier developer transparency.
        A US company shipping AI in 2026 faces federal guidance, EU obligations if they have
        any EU users, and state-by-state patchwork at home. The compliance-tool market is
        tracking this growth directly.
      </p>
    </div>
  ),
};
