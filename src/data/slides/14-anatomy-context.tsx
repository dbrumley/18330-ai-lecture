import { RoleLine } from "@/components/role-line";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type Property = { name: string; body: React.ReactNode };

// Two properties that every prompt-injection slide later points back to.
const properties: Property[] = [
  {
    name: "Roles are priors, not boundaries",
    body: (
      <>
        Role markers are real special tokens and the model learned to weight them. It can still
        be talked out of it.
      </>
    ),
  },
  {
    name: "No provenance inside a role",
    body: (
      <>
        Nothing in a <code className="font-mono text-accent-yellow">tool_result</code> says
        &ldquo;this came from the open web.&rdquo;
      </>
    ),
  },
];

export const slide: Slide = {
  id: 14,
  title: "The Context Window",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">The Context Window</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          what the model <em>actually</em> sees is one token stream. Trusted instructions and untrusted content sit side by side, and the
          model has no hard boundary between them.
        </p>
      </div>

      <div className="grid grid-cols-[3fr_2fr] gap-4 flex-1 min-h-0">
        {/* Serialized context example */}
        <Reveal step={1} className="rounded-md border border-border bg-background/50 p-5 font-mono text-foreground space-y-3 overflow-hidden">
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
        </Reveal>

        <div className="flex flex-col gap-3">
          {properties.map((p, i) => (
            <Reveal key={p.name} step={i + 2} className="rounded-md border border-border bg-card p-4 flex-1">
              <h3 className="text-lg font-semibold text-accent-teal">{p.name}</h3>
              <p className="text-base leading-snug mt-1">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal step={4} className="grid grid-cols-2 gap-4">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">What it enables</div>
          <p className="text-base">Steerability, few-shot prompting, RAG grounding</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">What it exposes</div>
          <p className="text-base">Prompt injection, both direct and indirect</p>
        </div>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Every chat &ldquo;turn&rdquo; in the UI is a delimiter in one string. No out-of-band
        channel, no type system, no capability token. A system prompt and an attacker-controlled
        web page end up in the same sequence, and the model decides how much to trust each from
        learned priors alone.
      </p>
      <p>
        Attackers can&rsquo;t usually emit the real role tokens (tokenizers strip them from user
        text), but they can write text inside a role that imitates one. That&rsquo;s the opening
        for Greshake et al.&rsquo;s indirect prompt injection.
      </p>
    </div>
  ),
};
