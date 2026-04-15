import { Network, Play } from "lucide-react";
import type { Slide } from "@/types/slides";

const VIDEO_ID = "KJtZARuO3JY";
const VIDEO_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;
const THUMB_URL = `https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`;

export const slide: Slide = {
  id: 14,
  title: "Anatomy of a Modern AI System",
  content: (
    <div className="grid h-full grid-cols-[3fr_2fr] items-center gap-12">
      {/* Left: section divider */}
      <div className="flex flex-col justify-center gap-8">
        <div className="flex items-center gap-5">
          <Network className="h-16 w-16 text-accent-teal" />
          <span className="text-7xl font-bold text-accent-teal tabular-nums">02</span>
        </div>

        <div className="space-y-3">
          <h2 className="text-6xl font-bold tracking-tight leading-tight">
            Anatomy of a Modern AI System
          </h2>
          <p className="text-xl text-muted-foreground">
            The concrete moving parts behind LLM-powered applications
          </p>
        </div>

        <ul className="text-lg space-y-1.5 list-disc list-outside pl-7 marker:text-accent-blue text-muted-foreground max-w-xl">
          <li>Training stack</li>
          <li>Context window</li>
          <li>Tools &amp; function calling</li>
          <li>Agents</li>
        </ul>
      </div>

      {/* Right: recommended video */}
      <div className="flex flex-col gap-3">
        <div className="text-xs font-bold uppercase tracking-widest text-accent-teal">
          Recommended primer
        </div>

        <a
          href={VIDEO_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open recommended video on YouTube"
          className="group relative block overflow-hidden rounded-md border border-border ring-1 ring-border hover:ring-accent-teal hover:border-accent-teal transition-colors shadow-lg"
        >
          <img
            src={THUMB_URL}
            alt="Video thumbnail"
            className="block w-full h-auto"
            loading="lazy"
          />

          {/* dark gradient for contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />

          {/* play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-accent-red shadow-2xl transition-transform group-hover:scale-110">
              <Play className="h-7 w-7 text-white fill-white ml-1" />
            </div>
          </div>
        </a>

        <p className="text-sm text-muted-foreground italic leading-snug">
          The best intro to how LLMs actually work.
        </p>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Point students at the Karpathy talk before the next class if they want a deeper walkthrough
        of pretraining, fine-tuning, and the inference loop. Worth watching once even for people
        who have used these systems for years.
      </p>
    </div>
  ),
};
