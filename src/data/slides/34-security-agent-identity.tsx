import { KeyInsight } from "@/components/key-insight";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 34,
  title: "Agent Identity & Delegated Authority",
  content: (
    <div className="flex h-full flex-col gap-4">
      <h2 className="text-5xl font-bold tracking-tight">
        Agent Identity &amp; Delegated Authority
      </h2>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-lg leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          an agent is a new kind of security principal. Whose identity it carries &mdash;
          yours, or its own &mdash; determines the blast radius of any compromise.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Personal agent */}
        <div className="rounded-md border border-border bg-card p-4 space-y-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-accent-red">
              Personal agent &mdash; extends the user
            </div>
            <h3 className="text-xl font-semibold mt-0.5">Acts as <em>you</em></h3>
          </div>

          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li><strong>Examples:</strong> Claude Code, ChatGPT Operator, personal email/calendar assistants</li>
            <li><strong>Credentials:</strong> your OAuth tokens, browser cookies, SSO session</li>
            <li><strong>Blast radius:</strong> everything you can touch &mdash; no natural ceiling</li>
            <li><strong>Failure mode:</strong> confused deputy (slide 32)</li>
            <li><strong>Audit:</strong> actions logged as the user &mdash; hard to separate agent from human</li>
          </ul>
        </div>

        {/* Commodity agent */}
        <div className="rounded-md border border-border bg-card p-4 space-y-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-accent-teal">
              Commodity agent &mdash; its own principal
            </div>
            <h3 className="text-xl font-semibold mt-0.5">Acts as <em>itself</em></h3>
          </div>

          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li><strong>Examples:</strong> AI SOC triage bot, autonomous scanners, CI code-review agents, Devin-style workers</li>
            <li><strong>Credentials:</strong> service account, API key, workload identity</li>
            <li><strong>Blast radius:</strong> bounded by IAM scope you grant</li>
            <li><strong>Governance:</strong> rate-limit, rotate, revoke independently</li>
            <li><strong>Audit:</strong> distinct identity in logs &mdash; a "non-human identity" (NHI)</li>
          </ul>
        </div>
      </div>

      {/* Questions security teams will start asking */}
      <div className="rounded-md border-l-4 border-accent-blue bg-card p-4">
        <div className="text-sm font-bold uppercase tracking-wide text-accent-blue mb-1">
          Questions security teams will start asking
        </div>
        <div className="grid grid-cols-3 gap-x-6 gap-y-1 text-sm leading-snug">
          <div><strong>Scope:</strong> what API, repo, inbox, table can this agent reach?</div>
          <div><strong>Lifetime:</strong> session-bound token or long-lived key?</div>
          <div><strong>Oversight:</strong> which actions need human approval vs auto-run?</div>
          <div><strong>Audit:</strong> can we distinguish agent from user in the log?</div>
          <div><strong>Revocation:</strong> one-click kill if the model is compromised?</div>
          <div><strong>Attribution:</strong> if it acts badly, whose policy violation?</div>
        </div>
      </div>

      <KeyInsight>
        Treat agents as first-class principals. Personal agents quietly promote
        user identity into <em>ambient authority</em> over everything the user can touch &mdash;
        commodity agents force you to write the scope down. The commodity model is the one
        classical IAM can defend.
      </KeyInsight>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Personal agents will hit enterprise security first. The agent carries your SSO
        session, so every tool call is indistinguishable from yours in the audit log.
        "Non-human identity" (NHI) is already the industry term &mdash; Astrix, Oasis, and
        others sell governance tooling for it.
      </p>
      <p>
        Commodity agents are the easier case: a service account plus standard IAM practice.
        The hard part is scoping authority tight enough to constrain a compromised model &mdash;
        per-call capabilities beat long-lived API keys, and that&rsquo;s where capability
        theory from the confused-deputy slide pays off.
      </p>
      <p>
        Practical frame: if an agent has your creds, the only real control is approval gates
        on the actions. If it has its own creds, you can also use IAM. Most organizations will
        end up running both, and the interesting security work is the boundary.
      </p>
    </div>
  ),
};
