import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 9,
  title: "Case Study: Autonomous Vehicles",
  content: (
    <div className="flex flex-col gap-8">
      <h2 className="text-5xl font-bold tracking-tight">
        Case Study: Autonomous Vehicles
      </h2>
      <div className="text-xl space-y-6">
        <div className="bg-accent-red/10 border border-accent-red/30 p-6 rounded-md">
          <h3 className="text-xl font-semibold mb-2 text-accent-red">Attack Scenario</h3>
          <p>
            Adversarial stickers on stop signs cause misclassification as
            speed limit signs
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-3">Impact</h3>
          <ul className="space-y-2 ml-2">
            <li className="flex items-start gap-3">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Safety-critical system failure
            </li>
            <li className="flex items-start gap-3">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Physical world consequences
            </li>
            <li className="flex items-start gap-3">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              Difficult to detect in real-time
            </li>
          </ul>
        </div>
        <p className="text-base text-muted-foreground">
          Eykholt et al. &ldquo;Robust Physical-World Attacks on Deep
          Learning Visual Classification&rdquo; (CVPR 2018)
        </p>
      </div>
    </div>
  ),
};
