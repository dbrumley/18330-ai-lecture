# Autonomous bug hunters are arriving — here's what the data says

*Draft. Verify the Firefox exploit numbers against the Anthropic Frontier Red
Team writeup, and double-check AIxCC final placements / prize amounts against
the official DARPA source before publishing.*

---

Two numbers from Anthropic's Frontier Red Team report, published in
[April 2026](https://red.anthropic.com/2026/mythos-preview/), are worth
sitting with for a minute.

Opus 4.6 — a frontier-tier model from late 2025 — was asked to find memory
corruption bugs in Firefox 147's JavaScript engine and turn them into working
JS-shell exploits. Given the source code and several hundred attempts, it
produced working exploits **2 times** out of several hundred. Roughly a 1%
success rate. A year later, Mythos Preview on the same task produced
**181 working exploits**. The per-trial success rate went from ~4% to ~72%.

One model generation, ~100x more productive at end-to-end exploit
development.

This post is about what that number means for programs, what it means for
researchers, and what the shape of the commercial market already looks like.

## The pipeline that got us here runs through DARPA

Autonomous cyber isn't new. DARPA's
[Cyber Grand Challenge](https://en.wikipedia.org/wiki/2016_Cyber_Grand_Challenge)
finished at DEF CON 24 in 2016 with seven Cyber Reasoning Systems playing
capture-the-flag against each other, no humans at the keyboard. ForAllSecure's
Mayhem took first place. Everything that won CGC was classical: symbolic
execution, coverage-guided fuzzing, binary rewriting. No learned models.

AIxCC — the AI Cyber Challenge — was the next-generation contest DARPA ran
from 2023 through a DEF CON 33 final in August 2025. The change: teams
combined the classical techniques with LLM-driven triage, patch synthesis,
and exploit authoring, and the target moved from small custom binaries to
*real open-source codebases* (Linux kernel, SQLite, Jenkins, Apache Tika,
others). Top finishers — Team Atlanta, Trail of Bits, Theori — were
required to open-source their cyber reasoning systems. The full CRSes are
on GitHub now.

The competitive pattern of autonomous cyber has been stable for a decade:
DARPA funds frontier research, the winning systems become companies, the
companies sell to enterprise under time pressure. You can watch it running:
ForAllSecure shipped Mayhem. Theori is commercializing its AIxCC work. A
newer cohort (XBOW, RunSybil, Dreadnode) is building directly on what the
open-source CRSes demonstrated was possible.

## The commercial layer is already on the leaderboard

XBOW publicly reported reaching the top of HackerOne's US leaderboard by
volume of valid findings in 2025. Treat the specific ranking as a moving
target — the point isn't which platform or which week, the point is that an
autonomous system is now a peer on the leaderboard of a bug-bounty platform.
This was speculative a year earlier.

For programs, that changes a few things whether you're ready or not:

- **Submission volume looks different.** AI-researcher accounts submit more,
  more quickly, with more consistent writeup quality. The separation between
  "dishonest volume" (covered
  [last post](./01-sloptimism.md)) and "honest but autonomous volume" is a
  real distinction and programs need to handle them differently.
- **The bug distribution looks different.** Autonomous scanners find the
  classes of things gradient-descent-style search is good at: memory safety
  in parsers, injection in unsanitized paths, authentication edges. They're
  less reliable on logic bugs that require business-context reasoning. If
  your program has been coasting on a steady stream of low-mid-severity
  reflected XSS, expect more of that stream to come from agents.
- **Time-to-triage matters more.** When one competent agent can submit
  dozens of valid findings per day, the programs that pay per-valid-finding
  will see payout acceleration; the ones that don't will see researcher
  drift to the programs that do.

## The capability curve is the other story

One hundred-x improvement in a single-generation benchmark is an outlier.
Don't straight-line it forward — that direction is where "AGI next quarter"
predictions live. But also don't round it off. Three separate data points
from Anthropic's Mythos writeup are worth holding onto:

- Mythos found and exploited a **27-year-old TCP SACK bug in OpenBSD** for
  under $50 per discovery in a replicated search.
- Mythos found a **16-year-old H.264 bug in FFmpeg** that had survived years
  of fuzzing and expert review.
- Anthropic quotes its own red team: *"Mythos Preview wrote exploits in hours
  that expert penetration testers said would have taken them weeks to
  develop."*

The OpenBSD and FFmpeg numbers matter because they test something subtle.
Both codebases have been hammered for a long time by expert humans and by
classical tooling. If those teams' remaining bugs were found cheaply by an
LLM agent, it means the agent is covering search space that the classical
tools miss, not just replicating their findings faster.

## What this means for bug bounty, concretely

A handful of observations we're trying to turn into policy and product:

**Programs should publish separate lanes for autonomous and human
submissions.** The work is the same (find a bug, prove it, write it up)
but the submission rate, validator cost, and acceptable-latency profile are
different. Pretending one researcher account and one agent account are the
same customer is the thing that breaks triage.

**Don't dismiss autonomous findings.** The reflex reaction is to treat
agent-submitted reports as suspicious. Reports with working PoCs and
reproducible triggers are findings, regardless of how they were discovered.
The thing to filter is *output without validation*, not *AI-assisted work*.

**Researchers combining traditional skills with an agent have the widest
edge.** The "purely autonomous" path is noisy, and the "purely manual" path
is getting outscaled. The top 2026 submitters we see are running agents in
parallel while doing the logic-bug work by hand.

**The capability curve hasn't flattened, but we don't know where it
flattens.** Plan for a world where agent-submitted reports are 30–50% of
volume by mid-2027, and don't be surprised if it's higher. Build the
enforcement, triage, and payout infrastructure that works at that volume,
not the one that works now.

## For researchers, this is a new job

The best writeup we've seen from an autonomous-assisted researcher in the
last six months came from someone who used an agent to do three things in
parallel (surface crash candidates in a large C++ codebase, propose root
causes, draft reproducers), then did the final validation and writeup
themselves. The submission ratio was roughly 10:1 agent-surfaced candidates
to validated findings. The compounding advantage was the validator's time:
they spent every human hour on the 10% that mattered.

The researchers who will be defining 2026's leaderboards aren't the ones
who wholesale-replaced their workflow with an LLM. They're the ones who
figured out where the agent is reliable, where it isn't, and what to do
with the 10x leverage when it is.

---

*Further reading:*

- Anthropic Frontier Red Team, *[Claude Mythos Preview](https://red.anthropic.com/2026/mythos-preview/)* (Apr 2026)
- *[Mythos Model Card](https://www-cdn.anthropic.com/08ab9158070959f88f296514c21b7facce6f52bc.pdf)* (Anthropic, 2026)
- *[2016 Cyber Grand Challenge](https://en.wikipedia.org/wiki/2016_Cyber_Grand_Challenge)* — the DARPA final that kicked this off
- *[AI Cyber Challenge (AIxCC)](https://aicyberchallenge.com/)* — DARPA, 2023–2025
- *[Alignment Risk Update: Claude Mythos Preview](https://www-cdn.anthropic.com/3edfc1a7f947aa81841cf88305cb513f184c36ae.pdf)* (Anthropic, Apr 2026) — METR found "several specific novel vulnerabilities" red-teaming Mythos against Anthropic's own monitoring infrastructure
