import { RoleLine } from "@/components/role-line";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 16,
  title: "Context Window: What the Model Actually Sees",
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="pr-40 text-5xl font-bold tracking-tight">
        Context Window: What the Model <em>Actually</em> Sees
      </h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          it&rsquo;s one string. Role markers are text, not enforcement. The model gets all of
          it, concatenated, in order.
        </p>
      </div>

      {/* Serialized context example */}
      <div className="rounded-md border border-border bg-background/50 p-5 font-mono text-foreground space-y-4 flex-1 overflow-hidden">
        <RoleLine role="system" colorClass="text-accent-blue">
          You are a helpful assistant. Use tools when needed. Cite sources.
        </RoleLine>

        <RoleLine role="user" colorClass="text-accent-teal">
          What&rsquo;s the weather in Pittsburgh today?
        </RoleLine>

        <RoleLine role="tool_call" colorClass="text-accent-yellow">
          get_weather(&#123;&quot;city&quot;: &quot;Pittsburgh&quot;&#125;)
        </RoleLine>

        <RoleLine role="tool_result" colorClass="text-accent-yellow">
          &#123;&quot;temp_f&quot;: 62, &quot;conditions&quot;: &quot;rain&quot;&#125;
        </RoleLine>

        <RoleLine role="assistant" colorClass="text-accent-purple">
          It&rsquo;s 62&deg;F and rainy in Pittsburgh today.
        </RoleLine>
      </div>

      {/* Define "turn" here so later slides can use it without re-explaining. */}
      <div className="text-xs text-muted-foreground text-center leading-relaxed px-2">
        <span className="font-semibold text-accent-blue">Turn</span> &mdash; one round of{" "}
        <code className="font-mono">user</code> &rarr;{" "}
        <span className="italic">(optional</span>{" "}
        <code className="font-mono">tool_call</code> &rarr;{" "}
        <code className="font-mono">tool_result</code>
        <span className="italic">)</span> &rarr;{" "}
        <code className="font-mono">assistant</code>. The example above is a single turn.
      </div>

      <div className="rounded-md border-l-4 border-accent-red bg-card p-4 mt-auto">
        <p className="text-base leading-snug">
          Nothing in this format tells the model that <code className="font-mono text-accent-teal">&lt;|user|&gt;</code>{" "}
          is more trustworthy than <code className="font-mono text-accent-yellow">&lt;|tool_result|&gt;</code>,
          or that retrieved content came from the internet. The model learned compliance by
          training, not by structural enforcement.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Show this before discussing the properties on the next slide. The realization most
        developers have when they first implement an LLM app: every &ldquo;turn&rdquo; in the
        chat UI is just a delimiter in a string. There is no out-of-band channel, no type system,
        no capability token. The whole security model of the next slide follows from this.
      </p>
    </div>
  ),
};
