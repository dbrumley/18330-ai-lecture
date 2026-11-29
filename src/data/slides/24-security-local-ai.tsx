import { KeyInsight } from "@/components/key-insight";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

type Layer = {
  name: string;
  controls: string;
  example: React.ReactNode;
  fix: string;
};

// Five layers of a local-model setup, each with its own threat. Every example
// is sourced in the notes.
const layers: Layer[] = [
  {
    name: "Model repo",
    controls: "The README and loader around the weights",
    example: (
      <>
        Fake &ldquo;OpenAI Privacy Filter&rdquo; repo hit #1 trending on Hugging Face; its
        loader installed an infostealer
      </>
    ),
    fix: "Official publishers only",
  },
  {
    name: "Prompt formatter",
    controls: "Code inside the model file that assembles every prompt",
    example: (
      <>
        Formatter backdoors in 18 models: accuracy 90% &rarr; 15% on the trigger. Passed every
        Hugging Face scan
      </>
    ),
    fix: "Pin known-good files",
  },
  {
    name: "Runner",
    controls: "A malformed model file that exploits bugs in Ollama or LM Studio",
    example: <>Bleeding Llama: a crafted GGUF makes Ollama leak its memory, API keys included</>,
    fix: "Update the runner",
  },
  {
    name: "Network port",
    controls: "Who can talk to the model",
    example: <>175,108 Ollama servers open to the internet; 48% offer tool calling</>,
    fix: "Bind to localhost",
  },
  {
    name: "Weights + tools",
    controls: "What the model tells your agent to do",
    example: <>A trigger phrase makes the agent run an attacker&rsquo;s script. Next slide.</>,
    fix: "No secrets in reach",
  },
];

const cols = "grid grid-cols-[1.1fr_1.6fr_2.8fr_1.3fr]";
const cell = "py-2.5 px-4 flex items-center";

export const slide: Slide = {
  id: 24,
  title: "Running Locally ≠ Safe",
  reveals: 5,
  content: (
    <div className="flex h-full flex-col gap-5">
      <h2 className="text-5xl font-bold tracking-tight">Running Locally &ne; Safe</h2>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-xl leading-snug">
          <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
          running a model locally keeps your prompts private. But you&rsquo;re still running
          files and software written by strangers, and each layer below can be attacked.
        </p>
      </div>

      <div className="rounded-md border border-border bg-card overflow-hidden">
        <div className={`${cols} text-xs font-bold uppercase tracking-widest text-muted-foreground`}>
          <div className="py-2 px-4">Layer</div>
          <div className="py-2 px-4">Attacker controls</div>
          <div className="py-2 px-4">Real example (2026)</div>
          <div className="py-2 px-4">Fix</div>
        </div>
        {layers.map((l, i) => (
          <Reveal key={l.name} step={i + 1}>
            <div className={`${cols} border-t border-border`}>
              <div className={`${cell} text-lg font-semibold`}>
                <span className="mr-2 font-mono text-sm text-accent-red">{i + 1}</span>
                {l.name}
              </div>
              <div className={`${cell} text-base text-muted-foreground`}>{l.controls}</div>
              <div className={`${cell} text-base`}>
                <div>{l.example}</div>
              </div>
              <div className={`${cell} text-base text-accent-teal`}>{l.fix}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal step={5} className="mt-auto">
        <KeyInsight>
          OSS models are more than just model weights, and include additional instructions and
          files. Attackers can poison those.
        </KeyInsight>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The privacy argument for local models is right: prompts never leave the machine. The
        mistake is treating &ldquo;local&rdquo; as &ldquo;safe.&rdquo; Most tooling only checks
        layer 1 for pickle-style code execution, and the newer attacks live in layers 2 to 5.
        A SHA-256 hash proves you got the uploader&rsquo;s file, not that the uploader is honest.
      </p>
      <p>
        The &ldquo;prompt formatter&rdquo; is what Ollama and Hugging Face call the chat template: Jinja code in the GGUF file. Sources. Repo: HiddenLayer on Open-OSS/privacy-filter, May 2026; about 244K downloads in
        under 18 hours, most likely bot-inflated. Template: Pillar Security, Feb 2026, across
        llama.cpp, Ollama, vLLM, and SGLang; the Hugging Face page shows only the first
        file&rsquo;s template, so a poisoned one can hide in another quantization. Unsandboxed
        template rendering has also been plain RCE: Llama Drama (CVE-2024-34359) and SGLang
        (CVE-2026-5760). Runner: Cyera, CVE-2026-7482, fixed in Ollama 0.17.1. Port:
        SentinelLABS with Censys, Jan 2026, 293 days of scanning. Docker&rsquo;s published ports
        bypass ufw, which is how many of these end up exposed.
      </p>
      <p>
        Calibrate: almost all published template and weight backdoors are research proofs of
        concept. If you only chat, with official weights, a current runner, and the port on
        localhost, the risk is low. Tools are what change that.
      </p>
    </div>
  ),
};
