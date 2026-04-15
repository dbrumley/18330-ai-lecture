import { HybridIcon } from "@/components/mechanism-icons";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 12,
  title: "Hybrid Approaches",
  content: (
    <div className="flex h-full flex-col gap-6">
      <div className="flex items-center gap-4">
        <HybridIcon className="h-12 w-16 text-accent-blue shrink-0" />
        <h2 className="text-5xl font-bold tracking-tight">Hybrid Approaches</h2>
      </div>

      <div className="rounded-md border border-border bg-card p-5 space-y-3">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span> combine
        </p>
        <ul className="text-lg space-y-1 list-disc list-outside pl-7 marker:text-accent-blue">
          <li><strong>ML</strong> &mdash; pattern recognition</li>
          <li><strong>Tools</strong> &mdash; execution</li>
          <li><strong>Logic / planning</strong> &mdash; structure</li>
        </ul>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-semibold">Examples</h3>
        <ul className="text-lg space-y-1.5 list-disc list-outside pl-7 marker:text-accent-blue">
          <li><strong>LLM + tools</strong> (the &ldquo;Advisor&rdquo; architecture)</li>
          <li><strong>Retrieval-Augmented Generation</strong> (RAG) &mdash; fetch relevant documents, paste them into the prompt</li>
          <li><strong>LLM + symbolic reasoning / constraints</strong></li>
          <li><strong>Agents with planners + memory</strong></li>
        </ul>
      </div>

      <div className="rounded-md border-l-4 border-accent-teal bg-card p-4 mt-auto">
        <p className="text-lg leading-snug">
          This is how we&rsquo;re getting{" "}
          <strong className="text-accent-teal">reliable systems</strong> from{" "}
          <strong>unreliable models</strong>.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Production AI is hybrid. ML contributes ambiguity handling, tools contribute execution,
        logic and planning contribute correctness. RAG and tool-use address hallucination and
        knowledge cutoff, but each one opens new attack surface: retrieval poisoning, tool
        injection, plan hijacking.
      </p>
    </div>
  ),
};
