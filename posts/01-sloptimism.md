# Sloptimism is the new spam — what AI did to bug bounty economics

*Draft. Verify the specific numbers (Bugcrowd internal, Stanford peer-review figures, retraction counts) against sources before publishing.*

---

In March 2026 we made a set of enforcement changes to Bugcrowd's submission
pipeline. The trigger was a three-week stretch in which the triage queue grew
by 334%, almost entirely from low-quality submissions with what our own post
called *"thin evidence, templated write-ups, and minimal pre-submission
validation."* The internal name for the pattern is **sloptimism**:
reports generated quickly and hopefully by people who trust the LLM's output
more than they should.

This post is about why that happened, why the same shape is showing up
everywhere, and what a triage-heavy ecosystem looks like on the other side of
the adjustment.

## The same shape is showing up in four places

**Bug bounty platforms.** Bugcrowd's response to the 334% queue spike was four
concrete changes: permanent bans for submission-farming accounts,
30-day suspensions for any account that accumulates ten consecutive
invalid reports, identity verification required at the same threshold, and
explicit anti-"squatting" rules at program launches. The full writeup is on
our [blog](https://www.bugcrowd.com/blog/bugcrowd-policy-changes-to-address-ai-slop-submissions/).

**Open-source maintainers.** Daniel Stenberg, who maintains curl, documented
the shape [in January 2024](https://daniel.haxx.se/blog/2024/01/02/the-i-in-llm-stands-for-intelligence/).
One submission used Google's Bard to fabricate a CVE-2023-38545 writeup, mixing
old security issues with hallucinations. Another, from late December 2023,
claimed a WebSocket buffer overflow with a proposed fix; Stenberg reviewed the
code three times before concluding *"there was no buffer overflow."* Seth
Larson, security developer-in-residence at the Python Software Foundation,
wrote
[in December 2024](https://sethmlarson.dev/slop-security-reports)
that slop reports produce *"confusion, stress, frustration, and a sense of
isolation due to the secretive nature of security reports."* The cost falls on
maintainers reading alone.

**Academic peer review.** Weixin Liang and collaborators at Stanford measured
how much of the peer-review text at top AI conferences had been substantially
modified by an LLM. Their paper, *Monitoring AI-Modified Content at Scale*
([arXiv 2403.07183](https://arxiv.org/abs/2403.07183)), estimates **6.5% to
16.9% of reviews** at ICLR 2024, NeurIPS 2023, CoRL 2023, and EMNLP 2023
contained substantial LLM modification, with a strong clustering near
submission deadlines. Separately, Guillaume Cabanac and colleagues have
tracked hundreds of published papers containing visible LLM artifacts — the
now-canonical example being the phrase *"As an AI language model, I cannot…"*
surviving into the final PDF.

**Anyone running an inbox.** GitHub security advisories, CERT triage,
community-run vulnerability mailboxes. Every maintainer we talk to is seeing
some version of the same curve.

Four different ecosystems, one structural problem: the cost to *generate* a
plausible-looking report collapsed, and the cost to *validate* one stayed
roughly where it was.

## Why it happened — the scarcity assumption broke

Writing a convincing vulnerability report used to be a bottleneck. You needed
to read code, reproduce a bug, measure blast radius, and document a working
PoC. The cost of generating a plausible-but-false report was high enough that
most reports were worth reading. That's why manual triage worked at all.

LLMs didn't invent bad reports. They inverted the cost asymmetry. Generating
a confident, technically-shaped, well-formatted report is now nearly free.
Validating one still takes a reviewer with expertise and time. The ratio
between generator cost and validator cost is the variable that determines
whether a disclosure channel is tractable, and the ratio moved by orders of
magnitude in under two years.

The historical analog is email spam in the late 1990s. Spam wasn't solved by
one silver-bullet filter — it was solved, imperfectly, by layering identity
(SPF, DKIM, DMARC), reputation (sending-IP and domain scoring), rate
limiting, and ML-based content filters. The equilibrium that email reached
after ten years is where security disclosure is heading over the next several.

## What works so far

Four categories of filter are starting to matter, in roughly the order in
which platforms and maintainers have adopted them:

**Identity.** Real names, verified contact, continuity of account. The
cheapest way to keep a farmer from generating ten throwaway accounts to
dodge rate limits. Bugcrowd's identity-verification trigger at ≥10 invalid
reports is the starting form; it will get stricter and more proactive.

**Reputation.** Not a single score, more like a signal that a submitter has
demonstrated technical competence on prior programs. Incumbent platforms have
a latent advantage here because the signal exists — the work is in surfacing
it so that high-reputation researchers get triaged first and low-reputation
volume gets cheaper handling.

**Rate limits tied to reputation.** A research-mode account with a year of
valid findings should be able to submit freely. A two-day-old account with no
reputation should be gated.

**Pre-submission validation.** Required reproducible PoCs. Sandbox runners
that attempt to execute the attack before a human sees the report. The cost
of validation moves back toward the submitter, which is where it belongs.

What doesn't work, or hasn't worked yet:

- **"Just read more carefully."** Maintainer and triage time does not scale
  to slop volume. This is how you get the Stenberg outcome: three careful
  code reviews to confirm a bug doesn't exist.
- **Classifiers that try to detect LLM-written text.** False-positive rates
  are too high to act on, and the class boundary moves every time a new
  model ships. Useful as a signal in combination with others, not as a gate.
- **Blocking AI-assisted submissions outright.** Legitimate AI-assisted
  research is a growing fraction of valid findings. The goal is to filter
  *dishonest volume*, not the tools.

## For researchers

A few practical notes, since sloptimism isn't one-directional:

- Don't submit LLM output unmodified. A report that says *"the application
  may be vulnerable to XYZ"* without a reproducible PoC is the signature.
  Validate the finding end-to-end before submitting.
- If you use an LLM as a research assistant, say so in the report. Our
  enforcement targets dishonest volume, not tool use. Transparency reads as
  professionalism.
- Build your reputation on programs where your initial submissions don't
  look like farming. Volume-first patterns are exactly what the new filters
  are tuned against.

## For programs

- Require reproducible PoCs at intake. The largest wedge of invalid reports
  has no repro; making repro mandatory handles most of the volume without
  reviewer involvement.
- Pay per triaged-effort, not per valid report. This is uncomfortable but it
  makes farming uneconomic. A program that rewards volume pays slop and
  starves real researchers.
- Budget for filters, not for manual review. Submission rate will continue
  to outpace review capacity for at least the next several years.

## The durable point

The ecosystem is re-learning how to price scarcity. We went through this
transition for email, and the shape of the eventual equilibrium is
predictable even if the specific tooling isn't. The programs that adopt
identity, reputation, rate limits, and validation filters early will be the
ones high-signal researchers keep working on. The ones that don't will keep
sending their best triagers home burnt out.

---

*Further reading:*

- *[Bugcrowd policy changes to address AI-slop submissions](https://www.bugcrowd.com/blog/bugcrowd-policy-changes-to-address-ai-slop-submissions/)*
- Daniel Stenberg, *[The I in LLM stands for intelligence](https://daniel.haxx.se/blog/2024/01/02/the-i-in-llm-stands-for-intelligence/)* (curl, Jan 2024)
- Seth Larson, *[Slop security reports](https://sethmlarson.dev/slop-security-reports)* (PSF, Dec 2024)
- Liang et&nbsp;al., *[Monitoring AI-Modified Content at Scale](https://arxiv.org/abs/2403.07183)* (Stanford, ICML 2024)
