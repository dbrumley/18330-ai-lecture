import { PhysicalIcon } from "@/components/mechanism-icons";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 11,
  title: "Physical AI",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <div className="flex items-center gap-4">
        <PhysicalIcon className="h-12 w-16 text-accent-blue shrink-0" />
        <h2 className="text-5xl font-bold tracking-tight">
          Physical AI <span className="text-muted-foreground font-normal">/ Robotics</span>
        </h2>
      </div>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          AI that perceives and acts in the physical world. Closes the perception &rarr; decision
          &rarr; action loop against real sensors and real hardware.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Pieces <span className="text-sm font-normal text-muted-foreground">&mdash; the loop</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Perception</strong> &mdash; cameras, lidar, IMU, SLAM</li>
            <li><strong>State estimation</strong> &mdash; Kalman / particle filters</li>
            <li><strong>Planning</strong> &mdash; motion planning, task planning</li>
            <li><strong>Control</strong> &mdash; PID, MPC, learned policies</li>
          </ul>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Where it shows up <span className="text-sm font-normal text-muted-foreground">&mdash; 2026</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Autonomous vehicles</strong> &mdash; Waymo, Tesla FSD</li>
            <li><strong>Humanoid robots</strong> &mdash; Figure, Tesla Optimus, 1X</li>
            <li><strong>Industrial + warehouse</strong> &mdash; Boston Dynamics, Amazon</li>
            <li><strong>LLM-piloted robots</strong> &mdash; foundation models as policies</li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={3} className="grid grid-cols-2 gap-4 mt-auto">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">Strength</div>
          <p className="text-base">Closes the loop with the physical world</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">Weakness</div>
          <p className="text-base">Sensor noise, safety, long tail of real-world edge cases</p>
        </div>
      </Reveal>

      <Reveal step={4}>
        <div className="rounded-md border border-border bg-card p-3 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wide text-accent-red">
            Security examples
          </div>
          <a
            href="https://arxiv.org/abs/1707.08945"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm leading-snug hover:text-accent-red transition-colors"
          >
            <strong>Adversarial stop signs</strong> &mdash; printed stickers
            cause autonomous-vehicle classifiers to misread road signs{" "}
            <span className="text-muted-foreground font-mono text-xs">
              (Eykholt et&nbsp;al., CVPR&thinsp;&rsquo;18) &rarr;
            </span>
          </a>
          <a
            href="https://en.wikipedia.org/wiki/Waymo#Traffic_cone_protest"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm leading-snug hover:text-accent-red transition-colors"
          >
            <strong>&ldquo;Coning&rdquo;</strong> &mdash; a traffic cone on
            the hood reliably stops Waymo and Cruise robotaxis. Ordinary
            objects out of training distribution, not crafted perturbations{" "}
            <span className="text-muted-foreground font-mono text-xs">
              (Safe Street Rebel, SF 2023) &rarr;
            </span>
          </a>
        </div>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Physical AI reuses every other mechanism on this slide &mdash; probabilistic state
        estimation, search/planning for motion, optimization for control, learned policies for
        perception. What makes it its own category is the <em>closed loop with physical
        reality</em>. The adversarial-eyeglasses case study later in the deck is physical AI
        under attack.
      </p>
    </div>
  ),
};
