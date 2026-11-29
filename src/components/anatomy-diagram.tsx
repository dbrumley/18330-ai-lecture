import { useContext } from "react";
import { RevealContext } from "@/components/reveal";

// The system map used twice: once in section 2 ("how the pieces fit") and
// once in section 3 with attack entry points overlaid. Drawn in a 1500x620
// viewBox that scales with the slide canvas. Coordinates are hand-placed.

type Mode = "map" | "attacks";

// <g> that fades in at a reveal step (Reveal renders a <div>, which can't live
// inside SVG). Step 0 means always visible.
function Step({ at, children }: { at: number; children: React.ReactNode }) {
  const { current } = useContext(RevealContext);
  const visible = at === 0 || current >= at;
  return (
    <g
      className="transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden={!visible}
    >
      {children}
    </g>
  );
}

function Box({
  x,
  y,
  w,
  h,
  title,
  lines = [],
  accent = "stroke-border",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines?: string[];
  accent?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} className={`fill-card ${accent}`} strokeWidth={2} />
      <text x={x + w / 2} y={y + 36} textAnchor="middle" className="fill-foreground" fontSize={24} fontWeight={600}>
        {title}
      </text>
      {lines.map((l, i) => (
        <text
          key={l}
          x={x + w / 2}
          y={y + 66 + i * 26}
          textAnchor="middle"
          className="fill-muted-foreground"
          fontSize={19}
        >
          {l}
        </text>
      ))}
    </g>
  );
}

function Label({ x, y, text, anchor = "middle" }: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className="fill-accent-blue" fontSize={18} fontStyle="italic">
      {text}
    </text>
  );
}

// Red numbered marker plus a label placed at (tx, ty). Labels can wrap to
// two lines. The background-colored stroke keeps text readable over lines.
function Attack({
  n,
  cx,
  cy,
  lines,
  tx,
  ty,
  anchor = "start",
}: {
  n: number;
  cx: number;
  cy: number;
  lines: string[];
  tx: number;
  ty: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={18} className="fill-accent-red" />
      <text x={cx} y={cy + 7} textAnchor="middle" className="fill-background" fontSize={20} fontWeight={700}>
        {n}
      </text>
      {lines.map((l, i) => (
        <text
          key={l}
          x={tx}
          y={ty + i * 24}
          textAnchor={anchor}
          className="fill-accent-red stroke-background"
          strokeWidth={6}
          paintOrder="stroke"
          fontSize={20}
          fontWeight={700}
        >
          {l}
        </text>
      ))}
    </g>
  );
}

const line = "stroke-accent-blue";

export function AnatomyDiagram({ mode }: { mode: Mode }) {
  // In "map" mode the diagram builds up step by step; in "attacks" mode the
  // whole map is shown at once and the attack markers reveal instead.
  const s = (n: number) => (mode === "map" ? n : 0);
  const a = (n: number) => (mode === "attacks" ? n : 99);

  return (
    <svg viewBox="0 0 1500 620" className="w-full h-auto" role="img" aria-label="Diagram of a modern AI system: a model built from data at build time, then run by an app in a loop with the user and tools.">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="fill-accent-blue" />
        </marker>
      </defs>

      {/* Section labels and divider */}
      <text x={190} y={28} textAnchor="middle" className="fill-muted-foreground" fontSize={18} fontWeight={700} letterSpacing={3}>
        BUILD TIME (ONCE)
      </text>
      <text x={950} y={28} textAnchor="middle" className="fill-muted-foreground" fontSize={18} fontWeight={700} letterSpacing={3}>
        RUN TIME (EVERY REQUEST)
      </text>
      <line x1={400} y1={10} x2={400} y2={610} className="stroke-border" strokeWidth={2} strokeDasharray="8 8" />

      {/* Build time: data -> pretrain -> post-train */}
      <Step at={s(1)}>
        <Box x={40} y={50} w={300} h={90} title="Web-scale data" lines={["text, code, books"]} />
        <Box x={40} y={210} w={300} h={90} title="Pretrain" lines={["learn to predict text"]} />
        <Box x={40} y={370} w={300} h={110} title="Post-train" lines={["SFT, RLHF:", "follow instructions"]} />
        <line x1={190} y1={140} x2={190} y2={206} className={line} strokeWidth={3} markerEnd="url(#arrow)" />
        <line x1={190} y1={300} x2={190} y2={366} className={line} strokeWidth={3} markerEnd="url(#arrow)" />
      </Step>

      {/* The model, fed by weights */}
      <Step at={s(2)}>
        <line x1={340} y1={425} x2={476} y2={425} className={line} strokeWidth={3} markerEnd="url(#arrow)" />
        <Label x={410} y={412} text="weights" />
        <Box x={480} y={360} w={300} h={130} title="Model (LLM)" lines={["predicts the next token", "remembers nothing"]} accent="stroke-accent-blue" />
      </Step>

      {/* User and app */}
      <Step at={s(3)}>
        <Box x={480} y={60} w={220} h={100} title="User" lines={["asks a question"]} accent="stroke-accent-teal" />
        <Box x={920} y={40} w={540} h={170} title="App / agent loop" lines={["system prompt", "transcript (the memory)", "decides when to stop"]} />
        <line x1={700} y1={95} x2={916} y2={95} className={line} strokeWidth={3} markerEnd="url(#arrow)" />
        <Label x={808} y={84} text="question" />
        <line x1={920} y1={130} x2={704} y2={130} className={line} strokeWidth={3} markerEnd="url(#arrow)" />
        <Label x={808} y={154} text="answer" />
      </Step>

      {/* The loop between app and model */}
      <Step at={s(4)}>
        <path d="M 1000 210 V 400 H 784" fill="none" className={line} strokeWidth={3} markerEnd="url(#arrow)" />
        <Label x={990} y={300} text="sends the whole transcript" anchor="end" />
        <path d="M 780 460 H 1080 V 214" fill="none" className={line} strokeWidth={3} markerEnd="url(#arrow)" />
        <Label x={930} y={485} text="reply or tool call" />
      </Step>

      {/* Tools */}
      <Step at={s(5)}>
        <Box x={1110} y={460} w={300} h={130} title="Tools" lines={["web, code, files,", "email, databases"]} accent="stroke-accent-yellow" />
        <line x1={1200} y1={210} x2={1200} y2={456} className={line} strokeWidth={3} markerEnd="url(#arrow)" />
        <Label x={1190} y={430} text="runs tool" anchor="end" />
        <line x1={1320} y1={460} x2={1320} y2={214} className={line} strokeWidth={3} markerEnd="url(#arrow)" />
        <Label x={1330} y={430} text="result appended" anchor="start" />
      </Step>

      {/* Attack entry points (section 3 only) */}
      {mode === "attacks" && (
        <>
          <Step at={a(1)}>
            <Attack n={1} cx={225} cy={173} lines={["Data poisoning"]} tx={250} ty={180} />
          </Step>
          <Step at={a(2)}>
            <Attack n={2} cx={410} cy={465} lines={["Backdoored", "weights"]} tx={410} ty={510} anchor="middle" />
          </Step>
          <Step at={a(3)}>
            <Attack n={3} cx={590} cy={190} lines={["Direct injection"]} tx={616} ty={197} />
          </Step>
          <Step at={a(4)}>
            <Attack n={4} cx={1320} cy={280} lines={["Indirect", "injection"]} tx={1346} ty={276} />
          </Step>
          <Step at={a(5)}>
            <Attack n={5} cx={1200} cy={280} lines={["Confused", "deputy"]} tx={1174} ty={276} anchor="end" />
          </Step>
          <Step at={a(6)}>
            <Attack n={6} cx={1435} cy={190} lines={["Memory poisoning"]} tx={1410} ty={197} anchor="end" />
          </Step>
        </>
      )}
    </svg>
  );
}
