import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 10,
  title: "Key Takeaways",
  content: (
    <div className="flex flex-col gap-8">
      <h2 className="text-5xl font-bold tracking-tight">Key Takeaways</h2>
      <ul className="text-xl space-y-5">
        <li className="flex items-start gap-3">
          <span className="text-accent-teal mt-0.5">&#10003;</span>
          ML systems face unique security challenges beyond traditional software
        </li>
        <li className="flex items-start gap-3">
          <span className="text-accent-teal mt-0.5">&#10003;</span>
          Attacks span training time (poisoning) and inference time (adversarial)
        </li>
        <li className="flex items-start gap-3">
          <span className="text-accent-teal mt-0.5">&#10003;</span>
          No single defense works for all threat models
        </li>
        <li className="flex items-start gap-3">
          <span className="text-accent-teal mt-0.5">&#10003;</span>
          Security-accuracy tradeoffs are fundamental
        </li>
        <li className="flex items-start gap-3">
          <span className="text-accent-teal mt-0.5">&#10003;</span>
          Real-world deployment requires defense-in-depth
        </li>
      </ul>
    </div>
  ),
};
