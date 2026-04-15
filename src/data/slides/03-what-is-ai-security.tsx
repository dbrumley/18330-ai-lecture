import { Crosshair, Layers, Network, Shield, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Slide } from "@/types/slides";

type AgendaCard = {
  Icon: LucideIcon;
  number: string;
  title: string;
  subtitle: string;
  bullets: string[];
  color: string;
};

const foundations: AgendaCard[] = [
  {
    Icon: Layers,
    number: "01",
    title: "The AI Landscape",
    subtitle: "What AI actually is",
    bullets: [
      "Mechanisms: ML, symbolic, probabilistic",
      "Search, optimization, physical",
      "Hybrid systems, history",
    ],
    color: "text-accent-blue",
  },
  {
    Icon: Network,
    number: "02",
    title: "AI Anatomy",
    subtitle: "The concrete moving parts",
    bullets: [
      "Training stack",
      "Context window",
      "Tools & function calling",
      "Agents",
    ],
    color: "text-accent-teal",
  },
  {
    Icon: Shield,
    number: "03",
    title: "Securing AI",
    subtitle: "Attack surface, and how to defend it",
    bullets: [
      "Threat models",
      "Attacks on training, prompts, tools, agents",
      "Defenses",
    ],
    color: "text-accent-red",
  },
];

const applications: AgendaCard[] = [
  {
    Icon: Crosshair,
    number: "04",
    title: "Offense Using AI",
    subtitle: "AI wielded by attackers",
    bullets: ["DARPA CGC & AIxCC", "A new market emerging"],
    color: "text-accent-yellow",
  },
  {
    Icon: ShieldCheck,
    number: "05",
    title: "Defense Using AI",
    subtitle: "AI wielded by defenders",
    bullets: [
      "Autonomous defenders",
      "AI in the SOC",
      "Compliance & governance",
    ],
    color: "text-accent-green",
  },
];

function AgendaTile({ card }: { card: AgendaCard }) {
  const Icon = card.Icon;
  return (
    <div className="flex h-full flex-col gap-3 rounded-md border border-border bg-card p-5">
      <Icon className={`h-6 w-6 ${card.color}`} />
      <div className="flex items-center gap-2">
        <span className={`text-lg font-bold ${card.color}`}>{card.number}</span>
        <h3 className="text-lg font-semibold leading-tight">{card.title}</h3>
      </div>
      <p className="text-sm text-muted-foreground">{card.subtitle}</p>
      <ul className="list-outside list-disc space-y-1.5 pl-5 text-sm marker:text-accent-blue">
        {card.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

export const slide: Slide = {
  id: 3,
  title: "Today's Agenda",
  content: (
    <div className="flex h-full flex-col justify-center gap-6">
      <h2 className="text-5xl font-bold tracking-tight">Today's Agenda</h2>

      {/* Row 1: foundations (3 cards) */}
      <div className="grid grid-cols-3 gap-4">
        {foundations.map((c) => (
          <AgendaTile key={c.number} card={c} />
        ))}
      </div>

      {/* Row 2: applications (2 cards, centered via grid-cols-6 trick) */}
      <div className="grid grid-cols-6 gap-4">
        <div className="col-span-2 col-start-2">
          <AgendaTile card={applications[0]} />
        </div>
        <div className="col-span-2">
          <AgendaTile card={applications[1]} />
        </div>
      </div>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        Sections 01&ndash;03 are foundations: what AI is, what its concrete parts are, and how
        those parts get attacked and defended. Sections 04&ndash;05 are the applied flip: using
        AI offensively and defensively in security work. The last two sections are where the
        commercial market is moving fastest.
      </p>
    </div>
  ),
};
