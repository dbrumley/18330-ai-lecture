import { Layers, Network, Shield, Crosshair } from "lucide-react";
import type { Slide } from "@/types/slides";

const sections = [
  { icon: Layers, color: "text-accent-blue", label: "Landscape" },
  { icon: Network, color: "text-accent-teal", label: "Anatomy" },
  { icon: Shield, color: "text-accent-red", label: "AI Security" },
  { icon: Crosshair, color: "text-accent-yellow", label: "Offense Using AI" },
];

export const slide: Slide = {
  id: 38,
  title: "Thank You",
  content: (
    <div className="flex h-full flex-col justify-center items-center text-center gap-12">
      <div className="space-y-4">
        <h2 className="text-9xl font-bold tracking-tight leading-none">Thank you.</h2>
        <p className="text-3xl text-muted-foreground">Questions?</p>
      </div>

      {/* Section recap — full-color icon row that mirrors the agenda card */}
      <div className="grid grid-cols-4 gap-6">
        {sections.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="flex flex-col items-center gap-2 rounded-md border border-border bg-card px-4 py-3 min-w-[9rem]"
            >
              <Icon className={`h-8 w-8 ${s.color}`} />
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-3 text-sm text-muted-foreground font-mono">
        <span>18-330</span>
        <span className="text-border">&middot;</span>
        <span>AI in Security</span>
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
