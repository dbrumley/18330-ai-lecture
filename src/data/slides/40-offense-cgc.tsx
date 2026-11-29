import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

export const slide: Slide = {
  id: 40,
  title: "Cyber Grand Challenge (CGC)",
  reveals: 2,
  content: (
    <div className="flex h-full flex-col gap-4">
      <div>
        <h2 className="text-5xl font-bold tracking-tight">Cyber Grand Challenge (CGC)</h2>
        <a
          href="https://en.wikipedia.org/wiki/2016_Cyber_Grand_Challenge"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm font-mono text-accent-blue mt-2 underline decoration-accent-blue/40 underline-offset-4 hover:decoration-accent-blue transition-colors"
        >
          DARPA &middot; DEF CON 24 &middot; Las Vegas, Aug 4 2016 &rarr;
        </a>
      </div>

      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-lg leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          the first fully autonomous cyber competition. Seven Cyber Reasoning Systems (CRSes)
          played capture-the-flag against each other with no human in the loop, finding
          vulnerabilities, writing exploits, and patching their own services in real time.
        </p>
      </div>

      <div className="grid grid-cols-[1.1fr_1fr] gap-4 flex-1">
        {/* Text side */}
        <Reveal step={1} className="rounded-md border border-border bg-card p-5 space-y-3">
          <h3 className="text-base font-semibold">
            What made it new
          </h3>
          <ul className="text-sm space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
            <li>No humans at the keyboard during the match</li>
            <li>Systems ran classical program analysis: symbolic execution, fuzzing, binary rewriting</li>
            <li>CRSes had to <strong>attack</strong> opponents and <strong>defend</strong> themselves simultaneously</li>
            <li>Scored on correctness, availability, and security; all three had to hold</li>
          </ul>

          <div className="pt-3 border-t border-border">
            <div className="text-xs font-bold uppercase tracking-wide text-accent-yellow mb-1">
              Winner
            </div>
            <p className="text-sm leading-snug">
              <strong>Mayhem</strong> (ForAllSecure, spun out of CMU) won first place and the
              $2M prize. It then played human teams at DEF CON 24, finished last, and still
              scored points against them.
            </p>
          </div>

          <p className="text-sm leading-snug text-muted-foreground italic pt-1">
            <strong className="text-foreground not-italic">No LLMs.</strong> CGC was won
            by program analysis and search. That&rsquo;s the baseline the next slide builds on.
          </p>
        </Reveal>

        {/* Image side */}
        <Reveal step={2} className="flex flex-col">
        <figure className="rounded-md border border-border bg-card p-3 flex flex-col flex-1">
          <img
            src="/offense/mayhem.jpg"
            alt="Mayhem, the Cyber Reasoning System that won CGC 2016 (illustration: Sean McCabe, IEEE Spectrum)"
            className="block w-full rounded-sm object-cover flex-1"

          />
          <figcaption className="text-xs text-muted-foreground text-center mt-2">
            Mayhem &middot; ForAllSecure &middot;{" "}
            <a
              href="https://spectrum.ieee.org/mayhem-the-machine-that-finds-software-vulnerabilities-then-patches-them"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-muted-foreground/40 underline-offset-2 hover:decoration-muted-foreground"
            >
              IEEE Spectrum
            </a>{" "}
            (illustration: Sean McCabe)
          </figcaption>
        </figure>
        </Reveal>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        CGC was the first DARPA Grand Challenge in ten years, after the self-driving challenges.
        Mayhem was CMU program-analysis research, commercialized. Everything that won CGC was
        classical, with no learned models. AIxCC asks what changes when you add them.
      </p>
    </div>
  ),
};
