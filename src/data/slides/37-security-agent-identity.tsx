import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 37,
  title: "Agent Identity & Delegated Authority",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-4">
      <h2 className="text-5xl font-bold tracking-tight">
        Agent Identity &amp; Delegated Authority
      </h2>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-lg leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          an agent is a new kind of security principal. Whose identity it carries, yours or its
          own, determines the blast radius of any compromise.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Personal agent */}
        <Reveal step={1} className="rounded-md border border-border bg-card p-4 space-y-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-accent-red">
              Personal agent &mdash; extends the user
            </div>
            <h3 className="text-xl font-semibold mt-0.5">Acts as <em>you</em></h3>
          </div>

          <ul className="text-base space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li><strong>Examples:</strong> Claude Code, ChatGPT Operator, email assistants</li>
            <li><strong>Credentials:</strong> your OAuth tokens, cookies, SSO session</li>
            <li><strong>Blast radius:</strong> everything you can touch; a confused deputy</li>
            <li><strong>Audit:</strong> logged as you, hard to tell apart</li>
          </ul>
        </Reveal>

        {/* Commodity agent */}
        <Reveal step={2} className="rounded-md border border-border bg-card p-4 space-y-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-accent-teal">
              Commodity agent &mdash; its own principal
            </div>
            <h3 className="text-xl font-semibold mt-0.5">Acts as <em>itself</em></h3>
          </div>

          <ul className="text-base space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li><strong>Examples:</strong> SOC triage bots, CI code-review agents, scanners</li>
            <li><strong>Credentials:</strong> service account, API key, workload identity</li>
            <li><strong>Blast radius:</strong> the IAM scope you grant; revocable on its own</li>
            <li><strong>Audit:</strong> its own identity in logs, a &ldquo;non-human identity&rdquo;</li>
          </ul>
        </Reveal>
      </div>

      {/* Questions security teams will start asking */}
      <Reveal step={3} className="rounded-md border-l-4 border-accent-blue bg-card p-4">
        <div className="text-sm font-bold uppercase tracking-wide text-accent-blue mb-1">
          Questions security teams will start asking
        </div>
        <div className="grid grid-cols-3 gap-x-6 gap-y-1 text-base leading-snug">
          <div><strong>Scope:</strong> what can this agent reach?</div>
          <div><strong>Oversight:</strong> which actions need a human?</div>
          <div><strong>Revocation:</strong> can we kill it in one click?</div>
        </div>
      </Reveal>

      <Reveal step={4}>
      <div className="rounded-md border-l-4 border-accent-yellow bg-card p-4 space-y-2">
        <div className="text-sm font-bold uppercase tracking-wide text-accent-yellow">
          The decision: control vs. cost
        </div>
        <div className="grid grid-cols-2 gap-6 text-base leading-snug">
          <p>
            <strong>Give each agent its own identity.</strong> Scoped, auditable, revocable. But
            in per-seat SaaS, every agent can be a new license, which can double the seat count.
          </p>
          <p>
            <strong>Let agents borrow the user&rsquo;s identity.</strong> No new seats. But the
            agent gets <em>ambient authority</em> over everything the user can touch.
          </p>
        </div>
      </div>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Personal agents will hit enterprise security first. The agent carries your SSO
        session, so every tool call is indistinguishable from yours in the audit log.
        "Non-human identity" (NHI) is already the industry term. Astrix, Oasis, and others
        sell governance tooling for it.
      </p>
      <p>
        Commodity agents are the easier case: a service account plus standard IAM practice.
        The hard part is scoping authority tight enough to constrain a compromised model.
        Per-call capabilities beat long-lived API keys; this is the capability theory from the
        confused-deputy slide.
      </p>
      <p>
        Present the ending as a decision, not a rule. Security wants agents as
        first-class principals; finance sees a seat count that doubles. If an agent has your
        creds, the only real control is approval gates on its actions. If it has its own, you
        also get IAM, at the price of a license and an account to manage. Most organizations
        will run both. The security work is deciding which agents get their own identity. Licensing for agents is still changing; check current vendor terms before
        quoting prices.
      </p>
    </div>
  ),
};
