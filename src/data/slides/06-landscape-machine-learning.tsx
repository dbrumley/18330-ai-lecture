import { Play } from "lucide-react";
import { LearningIcon } from "@/components/mechanism-icons";
import { Reveal } from "@/components/reveal";
import type { Slide } from "@/types/slides";

const VIDEO_ID = "aircAruvnKk";
const SERIES_URL = "https://www.3blue1brown.com/lessons/neural-networks";
const THUMB_URL = `https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`;

export const slide: Slide = {
  id: 6,
  title: "Machine Learning",
  reveals: 4,
  content: (
    <div className="flex h-full flex-col gap-5">
      <div className="flex items-center gap-4">
        <LearningIcon className="h-12 w-16 text-accent-blue shrink-0" />
        <h2 className="text-5xl font-bold tracking-tight">Machine Learning</h2>
      </div>

      {/* Core idea + recommended video */}
      <div className="grid grid-cols-[3fr_2fr] gap-4">
        <div className="rounded-md border border-border bg-card p-5 flex items-center">
          <p className="text-xl leading-snug">
            <span className="font-semibold text-accent-blue">Core idea:</span>{" "}
            we are fitting a function in high-dimensional space.
          </p>
        </div>

        <a
          href={SERIES_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open 3Blue1Brown neural networks series"
          className="group relative flex items-center gap-3 rounded-md border border-border bg-card p-3 hover:border-accent-teal transition-colors"
        >
          <div className="relative overflow-hidden rounded-sm shrink-0 w-24 aspect-video border border-border">
            <img src={THUMB_URL} alt="3Blue1Brown thumbnail" className="block w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex items-center justify-center h-7 w-7 rounded-full bg-accent-red shadow-md transition-transform group-hover:scale-110">
                <Play className="h-3 w-3 text-white fill-white ml-0.5" />
              </div>
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-widest text-accent-teal">
              Recommended primer
            </div>
            <div className="text-sm font-semibold leading-tight mt-0.5">
              3Blue1Brown &mdash; Neural Networks
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              Best intuition for nets, gradient descent, backprop.
            </div>
          </div>
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Reveal
          step={1}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Paradigms <span className="text-sm font-normal text-muted-foreground">&mdash; how the learning signal is structured</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Supervised</strong> &mdash; labeled data, e.g. classifiers / separators</li>
            <li><strong>Unsupervised</strong> &mdash; no labels, e.g. clustering</li>
            <li><strong>Reinforcement</strong> &mdash; reward signal, e.g. policies</li>
            <li><strong>Self-supervised</strong> &mdash; labels from structure, e.g. foundation models</li>
          </ul>
        </Reveal>

        <Reveal
          step={2}
          className="rounded-md border border-border bg-card p-5 space-y-3"
        >
          <h3 className="text-lg font-semibold">
            Methods <span className="text-sm font-normal text-muted-foreground">&mdash; model families</span>
          </h3>
          <ul className="text-base space-y-1.5 list-disc list-outside pl-6 marker:text-accent-blue">
            <li><strong>Classical ML</strong> &mdash; linear models, trees, SVMs</li>
            <li><strong>Deep learning</strong> &mdash; neural nets: LLMs, vision, speech</li>
          </ul>
        </Reveal>
      </div>

      <Reveal step={3} className="grid grid-cols-2 gap-4 mt-auto">
        <div className="rounded-md border-l-4 border-accent-teal bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-teal mb-1">Strength</div>
          <p className="text-base">Pattern recognition at scale</p>
        </div>
        <div className="rounded-md border-l-4 border-accent-red bg-card p-4">
          <div className="text-sm font-bold uppercase tracking-wide text-accent-red mb-1">Weakness</div>
          <p className="text-base">Brittle reasoning, hallucinations, lack of guarantees</p>
        </div>
      </Reveal>

      <Reveal step={4}>
        <a
          href="https://arxiv.org/abs/1412.6572"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-baseline gap-3 rounded-md border border-border bg-card p-3 hover:border-accent-red transition-colors"
        >
          <span className="text-xs font-bold uppercase tracking-wide text-accent-red shrink-0">
            Security example
          </span>
          <span className="text-sm leading-snug">
            <strong>Adversarial examples</strong> &mdash; imperceptible perturbations that flip classifier outputs{" "}
            <span className="text-muted-foreground font-mono text-xs">(Goodfellow et&nbsp;al., FGSM, ICLR&thinsp;&rsquo;15) &rarr;</span>
          </span>
        </a>
      </Reveal>
    </div>
  ),
  notes: (
    <div className="space-y-3">
      <p>
        The &ldquo;fitting a function&rdquo; framing is the honest one: every ML method is some
        parametric or non-parametric function approximator, optimized against a loss. Paradigm and
        method are orthogonal &mdash; deep learning can be supervised (ImageNet), reinforcement
        (AlphaGo), or self-supervised (GPT pretraining). Most attacks we&rsquo;ll study target
        supervised classifiers; LLM-specific attacks target the self-supervised pretrain plus RLHF
        stack.
      </p>
    </div>
  ),
};
