import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 17,
  title: "The Context Window",
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">The Context Window</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          at inference time the model sees one concatenated blob with no enforced trust boundary.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            What&rsquo;s in it <span className="text-sm font-normal text-muted-foreground">&mdash; layers of content</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>System prompt</strong> &mdash; app developer&rsquo;s instructions</li>
            <li><strong>User prompt</strong> &mdash; end-user input</li>
            <li><strong>Retrieved content</strong> &mdash; RAG documents, search results</li>
            <li><strong>Tool outputs</strong> &mdash; responses from prior function calls</li>
            <li><strong>Conversation history</strong> &mdash; prior turns</li>
          </ul>
        </div>

        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            Properties <span className="text-sm font-normal text-muted-foreground">&mdash; what the model does and doesn&rsquo;t see</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Single stream</strong> &mdash; all content is in-band text</li>
            <li><strong>No trust tags</strong> &mdash; nothing marks &ldquo;this is user input&rdquo; vs &ldquo;this is a document&rdquo;</li>
            <li><strong>Learned compliance</strong> &mdash; instruction-following is trained, not enforced</li>
            <li><strong>Recency bias</strong> &mdash; later tokens often win over earlier ones</li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-auto">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">What it enables</div>
          <p className="text-base">Steerability, few-shot prompting, RAG grounding</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">What it exposes</div>
          <p className="text-base">Prompt injection, jailbreaks, indirect injection via retrieved content</p>
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The central security insight: there is no sandboxing between trusted instructions and
        untrusted content. A system prompt and an attacker-controlled document sit in the same
        string. Prompt injection (Greshake et al., &ldquo;Indirect Prompt Injection&rdquo;) exploits
        exactly this: malicious instructions inside retrieved content are processed the same as
        developer instructions.
      </p>
    </div>
  ),
};
