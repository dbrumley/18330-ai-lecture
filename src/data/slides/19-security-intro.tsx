import { Shield } from "lucide-react";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 19,
  title: "Securing AI",
  content: (
    <div className="flex h-full flex-col justify-center gap-10">
      <div className="flex items-center gap-6">
        <Shield className="h-20 w-20 text-accent-red" />
        <span className="text-8xl font-bold text-accent-red tabular-nums">03</span>
      </div>

      <div className="space-y-4">
        <h2 className="text-7xl font-bold tracking-tight">Securing AI</h2>
        <p className="text-2xl text-muted-foreground">
          The attack surface of AI-powered systems, and how to defend it
        </p>
      </div>

      <ul className="text-xl space-y-2 list-disc list-outside pl-7 marker:text-accent-blue text-muted-foreground max-w-3xl">
        <li>Threat models &amp; attacker goals</li>
        <li>Attacks on training &amp; data</li>
        <li>Attacks on context, tools, and agents</li>
        <li>Defenses &amp; mitigations</li>
      </ul>
    </div>
  ),
};
