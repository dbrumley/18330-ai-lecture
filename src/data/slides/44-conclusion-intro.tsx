import type { Slide } from "@/types/slides"

export const slide: Slide = {
  id: 44,
  title: "In Closing",
  content: (
    <div className="flex h-full flex-col items-center justify-center gap-10 text-center">
      {/* A row of the five section accent colors — visual cue that all sections are now behind us */}
      <div className="flex items-center gap-3">
        <span className="h-1 w-20 rounded-full bg-accent-blue" />
        <span className="h-1 w-20 rounded-full bg-accent-teal" />
        <span className="h-1 w-20 rounded-full bg-accent-red" />
        <span className="h-1 w-20 rounded-full bg-accent-yellow" />
        <span className="h-1 w-20 rounded-full bg-accent-green" />
      </div>

      <div className="space-y-3">
        <div className="font-mono text-sm tracking-widest text-muted-foreground uppercase">
          All five sections complete
        </div>
        <h2 className="text-7xl font-bold tracking-tight">In Closing</h2>
        <p className="max-w-2xl text-xl text-muted-foreground">
          The one thing to take away if nothing else.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="h-1 w-20 rounded-full bg-accent-blue" />
        <span className="h-1 w-20 rounded-full bg-accent-teal" />
        <span className="h-1 w-20 rounded-full bg-accent-red" />
        <span className="h-1 w-20 rounded-full bg-accent-yellow" />
        <span className="h-1 w-20 rounded-full bg-accent-green" />
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Transition beat before the TL;DR. Take a breath, let the topical content
        settle, signal to the room that we&rsquo;re wrapping up.
      </p>
    </div>
  ),
}
