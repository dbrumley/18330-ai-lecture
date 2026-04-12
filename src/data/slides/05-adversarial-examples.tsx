import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 5,
  title: "Adversarial Examples",
  content: (
    <div className="flex flex-col gap-8">
      <h2 className="text-5xl font-bold tracking-tight">Adversarial Examples</h2>
      <div className="text-xl space-y-6">
        <p className="text-muted-foreground">
          Small, imperceptible perturbations that cause misclassification
        </p>
        <div className="bg-card border border-border p-6 rounded-md font-mono">
          <code className="text-lg">
            <span className="text-accent-blue">x_adv</span>{" "}
            <span className="text-muted-foreground">=</span>{" "}
            <span className="text-foreground">x</span>{" "}
            <span className="text-muted-foreground">+</span>{" "}
            <span className="text-accent-yellow">&#949;</span>{" "}
            <span className="text-muted-foreground">&#183;</span>{" "}
            <span className="text-accent-teal">sign</span>(
            <span className="text-accent-blue">&#8711;_x</span>{" "}
            J(&#952;, x, y))
          </code>
        </div>
        <p className="text-base text-muted-foreground">
          Fast Gradient Sign Method (FGSM) &mdash; Goodfellow et al., 2014
        </p>
        <ul className="space-y-2 ml-2 text-lg">
          <li className="flex items-start gap-3">
            <span className="text-muted-foreground mt-1.5">&#8226;</span>
            <span><span className="text-accent-yellow">&#949;</span> controls perturbation magnitude</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-muted-foreground mt-1.5">&#8226;</span>
            Gradient direction guides the attack
          </li>
          <li className="flex items-start gap-3">
            <span className="text-muted-foreground mt-1.5">&#8226;</span>
            Often transferable across models
          </li>
        </ul>
      </div>
    </div>
  ),
};
