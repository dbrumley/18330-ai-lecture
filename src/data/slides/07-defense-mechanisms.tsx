import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 7,
  title: "Defense Mechanisms",
  content: (
    <div className="flex flex-col gap-8">
      <h2 className="text-5xl font-bold tracking-tight">Defense Strategies</h2>
      <div className="grid grid-cols-2 gap-4 text-lg">
        <div className="bg-card border border-border p-6 rounded-md">
          <h3 className="text-xl font-semibold mb-2 text-accent-teal">Adversarial Training</h3>
          <p className="text-muted-foreground">Train on adversarial examples to build robustness</p>
        </div>
        <div className="bg-card border border-border p-6 rounded-md">
          <h3 className="text-xl font-semibold mb-2 text-accent-teal">Input Validation</h3>
          <p className="text-muted-foreground">Detect and reject anomalous inputs</p>
        </div>
        <div className="bg-card border border-border p-6 rounded-md">
          <h3 className="text-xl font-semibold mb-2 text-accent-teal">Certified Defenses</h3>
          <p className="text-muted-foreground">Provable guarantees within epsilon-ball</p>
        </div>
        <div className="bg-card border border-border p-6 rounded-md">
          <h3 className="text-xl font-semibold mb-2 text-accent-teal">Model Ensembles</h3>
          <p className="text-muted-foreground">Diverse models reduce attack success</p>
        </div>
      </div>
    </div>
  ),
};
