import { Layers } from "lucide-react";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 4,
  title: "The AI Landscape",
  content: (
    <div className="flex h-full flex-col justify-center gap-10">
      <div className="flex items-center gap-6">
        <Layers className="h-20 w-20 text-accent-blue" />
        <span className="text-8xl font-bold text-accent-blue tabular-nums">01</span>
      </div>

      <div className="space-y-4">
        <h2 className="text-7xl font-bold tracking-tight">The AI Landscape</h2>
        <p className="text-2xl text-muted-foreground">
          Understanding the systems we need to secure
        </p>
      </div>

      <ul className="text-xl space-y-2 list-disc list-outside pl-7 marker:text-accent-blue text-muted-foreground max-w-3xl">
        <li>What AI actually is &mdash; and how it&rsquo;s built</li>
        <li>Seven mechanisms: ML, symbolic, search, probabilistic, optimization, physical, hybrid</li>
        <li>A brief history of the field</li>
      </ul>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Section opener for part 1. Goal: ground students in the breadth of what we mean by &quot;AI
        systems&quot; today before we start asking what it takes to secure them. The four bullets
        preview the slides that follow in this section.
      </p>
    </div>
  ),
};
