import { Layers, Network, Shield, Crosshair } from "lucide-react";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 3,
  title: "Today's Agenda",
  content: (
    <div className="flex h-full flex-col justify-center gap-8">
      <h2 className="text-5xl font-bold tracking-tight">Today's Agenda</h2>

      <div className="grid grid-cols-4 gap-4">
        {/* Section 1: The Landscape */}
        <div className="rounded-md border border-border bg-card p-5 flex flex-col gap-3">
          <Layers className="h-6 w-6 text-accent-blue" />
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-accent-blue">01</span>
            <h3 className="text-lg font-semibold">The AI Landscape</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            What AI actually is
          </p>
          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>Mechanisms: ML, symbolic, probabilistic</li>
            <li>Search &amp; optimization</li>
            <li>Hybrid systems</li>
            <li>How we got here</li>
          </ul>
        </div>

        {/* Section 2: Anatomy */}
        <div className="rounded-md border border-border bg-card p-5 flex flex-col gap-3">
          <Network className="h-6 w-6 text-accent-teal" />
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-accent-teal">02</span>
            <h3 className="text-lg font-semibold">Anatomy of Modern AI</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            The concrete moving parts
          </p>
          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>Training stack</li>
            <li>Context window</li>
            <li>Tools &amp; function calling</li>
            <li>Agents</li>
          </ul>
        </div>

        {/* Section 3: AI Security */}
        <div className="rounded-md border border-border bg-card p-5 flex flex-col gap-3">
          <Shield className="h-6 w-6 text-accent-red" />
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-accent-red">03</span>
            <h3 className="text-lg font-semibold">AI for Security</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            The attack surface
          </p>
          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>Threat models</li>
            <li>Attacks on training &amp; data</li>
            <li>Attacks on context, tools, agents</li>
            <li>Defenses</li>
          </ul>
        </div>

        {/* Section 4: Offense Using AI */}
        <div className="rounded-md border border-border bg-card p-5 flex flex-col gap-3">
          <Crosshair className="h-6 w-6 text-accent-yellow" />
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-accent-yellow">04</span>
            <h3 className="text-lg font-semibold">Offense Using AI</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            AI wielded <em>for</em> security, not just attacked
          </p>
          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>DARPA Cyber Grand Challenge (CGC)</li>
            <li>DARPA AI Cyber Challenge (AIxCC)</li>
            <li>A new market emerging</li>
          </ul>
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Section 1 is taxonomic context. Section 2 drops down to the concrete anatomy of LLM
        systems so the security discussion has something to attach to. Section 3 uses that
        anatomy to walk the attack surface. Section 4 is where students get hands-on with
        agentic attack and defense.
      </p>
    </div>
  ),
};
