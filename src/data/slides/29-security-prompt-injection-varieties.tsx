import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 29,
  title: "Prompt Injection: Direct vs Indirect",
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">
        Prompt Injection: Direct vs Indirect
      </h2>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-lg leading-snug">
          <span className="font-semibold text-accent-blue">Two flavors,</span>{" "}
          distinguished by <em>who</em> writes the injected instructions and <em>how</em> they
          reach the model.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            Direct <span className="text-sm font-normal text-muted-foreground">&mdash; the attacker is the user</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Jailbreaks</strong> &mdash; get the model to violate its policies</li>
            <li><strong>Instruction override</strong> &mdash; &ldquo;ignore prior instructions&rdquo;</li>
            <li><strong>System-prompt leaking</strong> &mdash; extract developer prompt</li>
            <li><strong>Context stuffing</strong> &mdash; fill context with fake turns</li>
          </ul>
        </div>

        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            Indirect <span className="text-sm font-normal text-muted-foreground">&mdash; attacker plants text in retrieved content</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li>Malicious instructions hidden in web pages, PDFs, emails, image metadata</li>
            <li>Retrieved by a RAG system, read by a browsing agent, or surfaced as context</li>
            <li>Executed as if they were the user&rsquo;s request</li>
            <li>Often zero-click &mdash; no interaction from the actual user</li>
          </ul>
        </div>
      </div>

      <div className="rounded-md border-l-4 border-accent-blue bg-card p-4 mt-auto">
        <p className="text-base leading-snug">
          <strong>Defenses differ.</strong> Direct injection can be mitigated in part by trained
          refusals. Indirect cannot &mdash; the model has no way to tell developer instructions
          from instructions hiding in a retrieved document. Next slide: two current cases in the
          wild.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The direct/indirect split is the axis students should internalize. Direct attacks live in
        the user turn&mdash;policy training can push back. Indirect attacks arrive through tool
        results or retrieved content, and the model cannot distinguish them from legitimate
        context. That asymmetry drives every LLM-era defense discussion.
      </p>
    </div>
  ),
};
