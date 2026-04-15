import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 18,
  title: "Tools & Function Calling",
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Tools &amp; Function Calling</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          the model emits structured calls; a host executes them; results round-trip back into
          context.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            The loop <span className="text-sm font-normal text-muted-foreground">&mdash; one tool invocation</span>
          </h3>
          <ol className="text-base space-y-1.5 list-decimal list-outside pl-6 marker:text-accent-blue">
            <li>App declares tool <strong>schemas</strong> (name, args, descriptions)</li>
            <li>Model emits a call: <code className="font-mono text-accent-teal">{"{ name, args }"}</code></li>
            <li>Host <strong>validates and executes</strong> the call</li>
            <li>Result is appended back into the context</li>
            <li>Model continues generation with the new result visible</li>
          </ol>
          <p className="text-xs text-muted-foreground pt-1 border-t border-border">
            Implementations: OpenAI function calling, Anthropic tool use,{" "}
            <strong className="text-foreground">MCP</strong> (Model Context Protocol).
          </p>
        </div>

        <div className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-lg font-semibold">
            What&rsquo;s in play <span className="text-sm font-normal text-muted-foreground">&mdash; each piece is attacker-influenced</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Schemas</strong> &mdash; names and descriptions steer model choice</li>
            <li><strong>Arguments</strong> &mdash; model-generated, can be adversarial</li>
            <li><strong>Side effects</strong> &mdash; real API calls, file I/O, shell</li>
            <li><strong>Responses</strong> &mdash; re-enter context as untrusted content</li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-auto">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">What it enables</div>
          <p className="text-base">Real-world action, retrieval, calculation, agency</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">What it exposes</div>
          <p className="text-base">Tool injection, unsafe arguments, exfiltration, confused deputy</p>
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Tool calls cross the trust boundary twice: outbound (model-generated args hit a real
        system) and inbound (results go back into context, bypassing any user-facing filter).
        The classic confused-deputy pattern: model with broad tool access is told by an injected
        prompt to do something the user never asked for. Unsafe arguments (SQL, shell, paths)
        are the AI-era equivalent of injection bugs.
      </p>
    </div>
  ),
};
