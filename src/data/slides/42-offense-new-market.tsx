import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type Link = { label: string; url: string };

type Company = {
  // When `links` is present, render the names as separate inline links and
  // do not wrap the whole card in an anchor. Otherwise the whole card links
  // to `url`.
  tag: string;
  origin?: string;
} & ({ name: string; url: string; links?: undefined } | { name?: undefined; links: Link[] });

const companies: Company[] = [
  {
    name: "ForAllSecure",
    tag: "Autonomous fuzzing + exploit generation (Mayhem)",
    url: "https://forallsecure.com/",
    origin: "Spun from CGC-winning CMU research",
  },
  {
    name: "Theori",
    tag: "Offensive research + AIxCC CRS; now commercializing",
    url: "https://theori.io/",
    origin: "CMU alumni; AIxCC #3",
  },
  {
    name: "XBOW",
    tag: "Autonomous pentesting; top of HackerOne leaderboard",
    url: "https://xbow.com/",
  },
  {
    name: "RunSybil",
    tag: "Agentic vulnerability discovery",
    url: "https://runsybil.com/",
  },
  {
    name: "Dreadnode",
    tag: "Red-team automation with LLM agents",
    url: "https://dreadnode.io/",
  },
  {
    links: [
      { label: "Bugcrowd", url: "https://www.bugcrowd.com/" },
      { label: "HackerOne", url: "https://www.hackerone.com/" },
    ],
    tag: "Incumbent platforms now surfacing AI-found reports",
  },
];

export const slide: Slide = {
  id: 42,
  title: "Rise of a New Market",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Rise of a New Market</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          CGC proved autonomous cyber works. AIxCC proved LLMs make it practical at scale. A
          commercial market is now forming around AI-driven offensive security.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 flex-1">
        {companies.map((c, i) => {
          const content = (
            <>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">
                  {c.links ? (
                    c.links.map((l, j) => (
                      <span key={l.label}>
                        <a
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-accent-yellow transition-colors underline decoration-transparent hover:decoration-accent-yellow underline-offset-4"
                        >
                          {l.label}
                        </a>
                        {j < c.links!.length - 1 && (
                          <span className="text-muted-foreground"> / </span>
                        )}
                      </span>
                    ))
                  ) : (
                    <span className="group-hover:text-accent-yellow transition-colors">
                      {c.name}
                    </span>
                  )}
                </h3>
                {!c.links && <span className="text-xs text-muted-foreground">&rarr;</span>}
              </div>
              <p className="text-sm leading-snug">{c.tag}</p>
              {c.origin && (
                <p className="text-xs text-muted-foreground italic mt-auto pt-2 border-t border-border">
                  {c.origin}
                </p>
              )}
            </>
          );

          const cardClass =
            "group flex-1 rounded-md border border-border bg-card p-4 flex flex-col gap-2 hover:border-accent-yellow transition-colors";

          // Reveal one grid row (3 cards) per step, top to bottom.
          const step = Math.floor(i / 3) + 1;

          return c.links ? (
            <Reveal key={`combined-${i}`} step={step} className="flex">
              <div className={cardClass}>{content}</div>
            </Reveal>
          ) : (
            <Reveal key={c.name} step={step} className="flex">
              <a href={c.url} target="_blank" rel="noopener noreferrer" className={cardClass}>
                {content}
              </a>
            </Reveal>
          );
        })}
      </div>

      <Reveal step={4} className="rounded-md border-l-4 border-accent-yellow bg-card p-4">
        <p className="text-base leading-snug">
          <strong>Research &rarr; product:</strong> ForAllSecure came out of CGC, Theori out of
          AIxCC. <strong>HackerOne leaderboards:</strong> AI-driven teams are now at the top,
          finding valid CVEs faster than any individual researcher.
        </p>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        DARPA funded the research, the research produced winning systems, the systems became
        companies, and the companies now sell to enterprises. The robotics challenges produced
        iRobot the same way, and the self-driving challenges produced Waymo-era stacks. For
        students thinking about grad school or a startup, this field is open.
      </p>
      <p>
        Verify company names and positioning before presenting. The space moves quickly, and
        XBOW / RunSybil / Dreadnode branding can shift. Check the XBOW HackerOne leaderboard
        claim against current rankings.
      </p>
    </div>
  ),
};
