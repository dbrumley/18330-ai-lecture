import { Layers, Network, Shield, Crosshair } from "lucide-react";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 38,
  title: "Thank You",
  content: (
    <div className="flex h-full flex-col justify-center items-center gap-14 text-center relative overflow-hidden">
      {/* Subtle background ring of section icons */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative h-[28rem] w-[28rem] opacity-[0.08]">
          <Layers className="absolute top-0 left-1/2 -translate-x-1/2 h-24 w-24 text-accent-blue" />
          <Network className="absolute top-1/2 right-0 -translate-y-1/2 h-24 w-24 text-accent-teal" />
          <Shield className="absolute bottom-0 left-1/2 -translate-x-1/2 h-24 w-24 text-accent-red" />
          <Crosshair className="absolute top-1/2 left-0 -translate-y-1/2 h-24 w-24 text-accent-yellow" />
        </div>
      </div>

      <div className="relative space-y-4">
        <h2 className="text-9xl font-bold tracking-tight bg-gradient-to-br from-accent-blue via-accent-teal to-accent-yellow bg-clip-text text-transparent leading-none">
          Thank you.
        </h2>
        <p className="text-3xl text-muted-foreground">
          Questions?
        </p>
      </div>

      <div className="relative flex items-center gap-6 text-sm text-muted-foreground font-mono">
        <span>18-330 &middot; AI in Security</span>
        <span className="text-border">&middot;</span>
        <span>David Brumley</span>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Hold here for questions. If none, prompt with one of: which slide felt most surprising;
        where they think the next incident is most likely to come from; who&rsquo;s using AI for
        security work already in their internships.
      </p>
    </div>
  ),
};
