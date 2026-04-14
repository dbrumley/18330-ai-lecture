import { Layers, Shield, Crosshair } from "lucide-react";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 3,
  title: "Today's Agenda",
  content: (
    <div className="flex h-full flex-col justify-center gap-8">
      <h2 className="text-5xl font-bold tracking-tight">Today's Agenda</h2>

      <div className="grid grid-cols-3 gap-5">
        {/* Section 1: The Landscape */}
        <div className="rounded-md border border-border bg-card p-6 flex flex-col gap-4">
          <Layers className="h-7 w-7 text-accent-blue mb-1" />
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-accent-blue">01</span>
            <h3 className="text-xl font-semibold">The AI Landscape</h3>
          </div>
          <p className="text-base text-muted-foreground">
            Understanding the systems we need to secure
          </p>
          <ul className="text-base space-y-2 ml-1">
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Classic ML &amp; deep learning
            </li>
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Generative AI &amp; LLMs
            </li>
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Agents &amp; tool use
            </li>
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Full systems &amp; pipelines
            </li>
          </ul>
        </div>

        {/* Section 2: AI for Security */}
        <div className="rounded-md border border-border bg-card p-6 flex flex-col gap-4">
          <Shield className="h-7 w-7 text-accent-teal mb-1" />
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-accent-teal">02</span>
            <h3 className="text-xl font-semibold">AI for Security</h3>
          </div>
          <p className="text-base text-muted-foreground">
            The attack surface of AI-powered systems
          </p>
          <ul className="text-base space-y-2 ml-1">
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Training &amp; data pipelines
            </li>
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Prompt &amp; input handling
            </li>
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Tool &amp; function calling
            </li>
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              System integration &amp; deployment
            </li>
          </ul>
        </div>

        {/* Section 3: Deep Dives */}
        <div className="rounded-md border border-border bg-card p-6 flex flex-col gap-4">
          <Crosshair className="h-7 w-7 text-accent-red mb-1" />
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-accent-red">03</span>
            <h3 className="text-xl font-semibold">Deep Dives</h3>
          </div>
          <p className="text-base text-muted-foreground">
            Hands-on with real attack and defense scenarios
          </p>
          <ul className="text-base space-y-2 ml-1">
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Attacks on training
            </li>
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Agentic vulnerability discovery
            </li>
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Agentic exploitation
            </li>
            <li className="flex items-start gap-2">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Agentic pentesting
            </li>
          </ul>
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The three sections build on each other: first we understand what AI systems look like today
        (the landscape), then we map out where security matters across those systems (AI for security),
        and finally we go deep on the most impactful and rapidly evolving areas (deep dives).
      </p>
      <p>
        The deep dives are where students will get hands-on. Agentic vulnerability discovery and
        exploitation are emerging areas where AI models like Mythos are already finding real zero-days —
        this is the frontier of AI security and where the field is moving fastest.
      </p>
    </div>
  ),
};
