import { AnatomyDiagram } from "@/components/anatomy-diagram";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 10,
  title: "How the Pieces Fit",
  reveals: 5,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">How the Pieces Fit</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          a model is built once from data. Then an app runs it in a loop with the user and tools.
          The next slides zoom into each box.
        </p>
      </div>

      <div className="rounded-md border border-border bg-background/40 p-4">
        <AnatomyDiagram mode="map" />
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Build it up left to right. Build time happens once, at the lab: data, pretraining,
        post-training, out come the weights. Run time happens on every request: the app holds the
        system prompt and the transcript, sends all of it to the model, and either shows the
        answer or runs a tool and appends the result.
      </p>
      <p>
        Point at the model box: it remembers nothing. All the memory lives in the app. Section 3
        reuses this exact picture to show where each attack enters.
      </p>
    </div>
  ),
};
