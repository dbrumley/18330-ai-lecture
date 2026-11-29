import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type Chip = { role: string; color: string; isNew?: boolean };

const sys: Chip = { role: "system", color: "border-accent-blue text-accent-blue" };
const user: Chip = { role: "user", color: "border-accent-teal text-accent-teal" };
const call: Chip = { role: "tool_call", color: "border-accent-yellow text-accent-yellow" };
const result: Chip = { role: "tool_result", color: "border-accent-yellow text-accent-yellow" };
const asst: Chip = { role: "assistant", color: "border-accent-purple text-accent-purple" };

// Each request re-sends the whole transcript. The ringed chip in each row is
// what was appended since the previous request. Rows are grouped by turn.
const requests: { turn?: string; label: string; chips: Chip[]; reply: React.ReactNode }[] = [
  {
    turn: "Turn 1",
    label: "Request 1",
    chips: [sys, { ...user, isNew: true }],
    reply: <>tool call: get_weather(&hellip;)</>,
  },
  {
    label: "Request 2",
    chips: [sys, user, call, { ...result, isNew: true }],
    reply: <>answer: &ldquo;62&deg;F and rainy&rdquo;</>,
  },
  {
    turn: "Turn 2",
    label: "Request 3",
    chips: [sys, user, call, result, asst, { ...user, isNew: true }],
    reply: <>answer: &ldquo;Tomorrow: sunny&rdquo;</>,
  },
];

function ChipView({ role, color, isNew }: Chip) {
  return (
    <span
      className={`rounded-sm border px-2 py-1 font-mono text-sm ${color} ${
        isNew ? "bg-card ring-2 ring-offset-1 ring-offset-background ring-current" : "bg-background/60"
      }`}
    >
      {role}
    </span>
  );
}

export const slide: Slide = {
  id: 15,
  title: "The Transcript",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">The Transcript</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          the model remembers nothing between requests. The app keeps the transcript and
          re-sends all of it every time. Tool calls are just more lines appended to it.
        </p>
      </div>

      {/* Growing transcript: one row per request to the model, grouped by turn */}
      <div className="rounded-md border border-border bg-card p-5 space-y-3">
        <div className="grid grid-cols-[5.5rem_7rem_1fr_17rem] gap-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
          <div />
          <div />
          <div>What the app sends (the whole transcript, every time)</div>
          <div>Model replies with</div>
        </div>
        {requests.map((r, i) => (
          <Reveal key={r.label} step={i + 1}>
            <div
              className={`grid grid-cols-[5.5rem_7rem_1fr_17rem] items-center gap-4 ${
                r.turn && i > 0 ? "border-t border-border pt-3" : ""
              }`}
            >
              <div className="text-base font-bold text-accent-blue">{r.turn ?? ""}</div>
              <div className="text-sm font-semibold text-muted-foreground">{r.label}</div>
              <div className="flex flex-wrap gap-2">
                {r.chips.map((ch, j) => (
                  <ChipView key={j} {...ch} />
                ))}
              </div>
              <div className="font-mono text-sm">{r.reply}</div>
            </div>
          </Reveal>
        ))}
        <Reveal step={3}>
          <p className="text-base pt-2 border-t border-border">
            <strong className="text-accent-blue">Turn</strong> = one user message plus everything
            it takes to answer it. Turn 1 took two requests because of the tool call. Turn 2
            starts when the user asks &ldquo;And tomorrow?&rdquo;
          </p>
        </Reveal>
      </div>

      <Reveal step={4} className="flex flex-col gap-4 flex-1">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-md border border-border bg-card p-5 space-y-2">
            <h3 className="text-lg font-semibold">A tool call crosses the trust boundary twice</h3>
            <ul className="text-base space-y-1.5 list-disc list-outside pl-5 marker:text-accent-blue">
              <li><strong>Out:</strong> model-written arguments hit a real system (SQL, shell, paths)</li>
              <li><strong>In:</strong> the result re-enters the transcript as untrusted text</li>
            </ul>
          </div>
          <div className="rounded-md border border-border bg-card p-5 space-y-2">
            <h3 className="text-lg font-semibold">Whoever writes to the transcript steers the model</h3>
            <p className="text-base leading-snug">
              The user, a fetched web page, a tool&rsquo;s output, or a saved memory. They all
              land in the same stream.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-auto">
          <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
            <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">What it enables</div>
            <p className="text-base">Multi-turn chat, real-world actions, retrieval</p>
          </div>
          <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
            <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">What it exposes</div>
            <p className="text-base">Indirect injection via tool results, unsafe arguments, confused deputy</p>
          </div>
        </div>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        There is no memory inside the model between requests. &ldquo;Conversation&rdquo; is the app
        re-sending a growing transcript, which is also why cost grows every turn. A tool call is
        the model writing a structured line; the host executes it and appends the result. OpenAI
        function calling, Anthropic tool use, and MCP are all this same loop.
      </p>
      <p>
        The security consequence: anything that can append to the transcript is an input channel
        to the model. That includes tool results the user never sees. Agents are this loop run
        many times, plus long-term memory that gets pasted back in.
      </p>
    </div>
  ),
};
