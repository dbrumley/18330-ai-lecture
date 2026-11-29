import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type Bug = {
  name: string;
  href: string;
  target: string;
  date: string;
  what: string;
  reach: string;
};

// Three AI-assisted finds in core internet software, Oct–Nov 2026.
const bugs: Bug[] = [
  {
    name: "PHP2Shell",
    href: "https://sansec.io/research/php2shell",
    target: "PHP",
    date: "Oct 21",
    what: "Remote code execution in the PHP interpreter, no login needed",
    reach: "Code from 2012. Exploited in the wild within a day.",
  },
  {
    name: "Java4Shell",
    href: "https://calif.io/java4shell",
    target: "Java",
    date: "Nov 17",
    what: "Memory overflow in the JVM's Base64 decoder, leading to remote code execution",
    reach: "Java 17–27 on recent Intel and AMD CPUs. Jenkins and Keycloak demoed. CISA alert.",
  },
  {
    name: "NGINX2Root",
    href: "https://xint.io/blog/nginx2root-disclosure",
    target: "nginx",
    date: "Nov 18",
    what: "HTTP/2 bug gives remote code execution, chained to root",
    reach: "In nginx since 2015. Any server with HTTP/2 enabled.",
  },
];

export const slide: Slide = {
  id: 44,
  title: "Not Just Mythos",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Not Just Mythos: Fall 2026</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          in two months, AI helped find critical bugs in three pieces of software that run much
          of the internet.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {bugs.map((b, i) => (
          <Reveal key={b.name} step={i + 1} className="h-full">
            <div className="h-full rounded-md border border-border border-t-4 border-t-accent-yellow bg-card p-5 space-y-3">
              <div>
                <div className="text-sm font-bold uppercase tracking-wide text-accent-yellow">
                  {b.target} &middot; {b.date}
                </div>
                <a
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl font-semibold underline decoration-accent-yellow/40 underline-offset-4 hover:decoration-accent-yellow"
                >
                  {b.name} &rarr;
                </a>
              </div>
              <div className="space-y-2 text-base leading-snug">
                <p>{b.what}</p>
                <p className="text-muted-foreground">{b.reach}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal step={4} className="mt-auto">
        <div className="rounded-md border-l-4 border-accent-yellow bg-card p-4">
          <p className="text-lg leading-snug">
            If defenders can find these bugs with AI, so can attackers. The time from bug to
            exploit is shrinking, so patch fast.
          </p>
        </div>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Point: critical bugs in core internet software are now being found with AI, month after
        month. NGINX2Root was found by Theori.
      </p>
      <p>
        CVEs: PHP2Shell CVE-2026-109618/109619 (fixed in PHP 8.2.35, 8.3.36, 8.4.27, 8.5.12).
        Java4Shell CVE-2026-114938 (Oracle/OpenJDK patches Nov 17). NGINX2Root CVE-2026-123007
        plus four related CVEs (fixed in nginx 1.30.7 and 1.31.9). A follow-on PHP bug,
        phpAfterShell (CVE-2026-126714, Nov 19), bypassed the October fix.
      </p>
    </div>
  ),
};
