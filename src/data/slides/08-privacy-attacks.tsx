import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 8,
  title: "Privacy Attacks",
  content: (
    <div className="flex flex-col gap-8">
      <h2 className="text-5xl font-bold tracking-tight">Privacy Attacks</h2>
      <div className="text-xl space-y-6">
        <div>
          <h3 className="text-2xl font-semibold">Membership Inference</h3>
          <p className="text-muted-foreground mt-1">Determine if a sample was in the training data</p>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Model Inversion</h3>
          <p className="text-muted-foreground mt-1">Reconstruct training data from model predictions</p>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Attribute Inference</h3>
          <p className="text-muted-foreground mt-1">Infer sensitive attributes about training samples</p>
        </div>
        <div className="border-t border-border pt-6 mt-2">
          <p className="text-lg">
            <span className="text-accent-teal font-medium">Defense:</span>{" "}
            <span className="text-muted-foreground">Differential Privacy, Output Perturbation</span>
          </p>
        </div>
      </div>
    </div>
  ),
};
