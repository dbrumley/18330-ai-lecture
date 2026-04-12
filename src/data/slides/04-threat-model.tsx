import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 4,
  title: "Threat Model",
  content: (
    <div className="flex flex-col gap-8">
      <h2 className="text-5xl font-bold tracking-tight">Threat Model</h2>
      <div className="text-xl space-y-8">
        <div>
          <h3 className="text-2xl font-semibold mb-4">Attacker's Knowledge</h3>
          <ul className="space-y-2 ml-2">
            <li className="flex items-start gap-3">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              <span><strong className="text-accent-blue">White-box</strong> &mdash; Full access to model architecture and weights</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              <span><strong className="text-accent-blue">Black-box</strong> &mdash; Query access only</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              <span><strong className="text-accent-blue">Gray-box</strong> &mdash; Partial knowledge</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-4">Attack Goals</h3>
          <ul className="space-y-2 ml-2">
            <li className="flex items-start gap-3">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              <span><strong className="text-accent-red">Targeted</strong> &mdash; Specific misclassification</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              <span><strong className="text-accent-red">Untargeted</strong> &mdash; Any misclassification</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-muted-foreground mt-1.5">&#8226;</span>
              <span><strong className="text-accent-red">Availability</strong> &mdash; Denial of service</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  ),
};
