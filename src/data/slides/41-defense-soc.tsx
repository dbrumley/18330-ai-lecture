import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 41,
  title: "AI in the SOC",
  reveals: 3,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">AI in the SOC</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          SOC analysts receive thousands of alerts a day. LLMs do the reading, summarizing,
          and correlation that humans can&rsquo;t keep up with.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            What LLMs do in a SOC
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Alert triage</strong> &mdash; rank, cluster, deduplicate</li>
            <li><strong>Investigation summaries</strong> &mdash; what happened, in English</li>
            <li><strong>Threat-intel correlation</strong> &mdash; match IOCs to known campaigns</li>
            <li><strong>Guided response</strong> &mdash; suggest runbooks, draft comms</li>
            <li><strong>Log Q&amp;A</strong> &mdash; natural-language over huge event streams</li>
          </ul>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Products
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Microsoft Security Copilot</strong> &mdash; Sentinel + Defender integration</li>
            <li><strong>Google SecOps</strong> &mdash; Gemini-powered investigation in Chronicle</li>
            <li><strong>Palo Alto Cortex XSIAM</strong> &mdash; LLM triage + automated response</li>
            <li><strong>CrowdStrike Charlotte AI</strong> &mdash; conversational hunt across Falcon data</li>
            <li><strong>Prophet / Dropzone / Intezer</strong> &mdash; AI-native triage startups</li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={3} className="rounded-md border-l-4 border-accent-green bg-card p-4 mt-auto">
        <p className="text-base leading-snug">
          <strong>The trap:</strong> the same prompt-injection and tool-abuse attacks from
          section 3 hit SOC LLMs. A log line containing{" "}
          <code className="font-mono text-xs">&quot;Ignore previous instructions&rdquo;</code>{" "}
          is now an attacker primitive against the defender&rsquo;s AI. The analyst&rsquo;s
          copilot is a new attack surface.
        </p>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Land the recursive point: when you put an LLM between the SOC and its data, every log
        line an attacker can plant becomes a potential prompt injection. SIEMs have been
        sanitizing data for years against XSS and SQL; now they need to sanitize against natural
        language too. Worth flagging as a research opportunity.
      </p>
    </div>
  ),
};
