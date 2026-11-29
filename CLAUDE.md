# 18-330 AI Lecture — Working Agreement

This is a slide deck for an AI/security lecture. The user is the instructor (David Brumley) and cares about both visual polish and **technical framing**. Optimize for both.

## Review the framing, not just the formatting

When the user asks you to add content to a slide, **always sanity-check the framing before implementing**:

- Is the taxonomy clean, or are categories mixing levels (e.g., paradigm vs. method, goal vs. technique)?
- Are claims the user dictated technically accurate and well-positioned against standard treatments?
- Is anything missing that a student would reasonably expect at this point in the lecture?

If something is off, flag it in 2–3 sentences with a recommendation and the tradeoff before editing. The user explicitly asked for this: "always make sure my positioning is correct." Silent compliance is a disservice here — this content will be taught to students.

This does **not** mean refusing to implement; it means surfacing concerns first, then doing what the user decides.

## Structure with the pyramid principle

Both slides and speaker notes should follow the pyramid principle (Minto):

1. **Lead with the answer / main claim.** The top line of a slide or note states the takeaway, not the setup.
2. **Group supporting points** so each one directly answers "why is the top line true?"
3. **Details underneath** — examples, mechanics, caveats — only after the supporting structure is established.

Concretely for slides: the title and core-idea card state the thesis; the middle cards are the grouped support; Strength/Weakness callouts or closing punchlines are summary-level, not new info. For notes: open with the point the instructor wants to land, then the two or three reasons it matters, then any specifics.

Avoid bottom-up writing that walks through details and saves the takeaway for the last sentence.

## Notes voice — don't sound AI-generated

Speaker notes are for a human instructor to read and absorb. They should sound like a teacher's own margin notes, not generated prose. Concretely:

- **Cut hedges and filler.** No "it's worth noting," "importantly," "this is where things get interesting," "at its core." Just say the thing.
- **No em-dash flourishes or "not just X but Y" constructions.** These are the clearest AI tells.
- **No moralizing summary at the end.** Don't wrap notes with a "this is why it matters" paragraph unless the instructor asked for framing — they already know why it matters, they're teaching it.
- **Be specific.** "Prompt injection targets LLM reasoning" beats "attacks vary across the stack." Name techniques, papers, incidents where you can.
- **Match the instructor's register.** Short declarative sentences. Technical, slightly blunt. First-person plural ("we") is fine if used sparingly.
- **Default to fewer notes, not more.** If there's nothing non-obvious to say beyond what the slide shows, skip the notes block entirely.

When in doubt, write one short paragraph that a busy teacher would actually use as a cue, and stop.

## Deck conventions

**Slide file naming:** `src/data/slides/NN-<section>-<topic>.tsx`
- `landscape-*` → section 1 (accent-blue, Layers icon)
- `anatomy-*` → section 2 (accent-teal, Network icon)
- `security-*` → section 3 (accent-red, Shield icon)
- `offense-*` → section 4 (accent-yellow)
- `defense-*` → section 5 (accent-green)
- `conclusion-intro`, `tldr`, `closing` → wrap-up
- Section dividers: `NN-<section>-intro.tsx`, mirror the agenda-card style (big "0N" + icon + title + subtitle + preview bullets)

**Registration:** every slide is imported in `src/data/slides.tsx` and placed in the `slides` array in order. Each slide's `id` field must equal its position in the array (1-indexed). When reordering, update both the file name, the `id`, and the import in `slides.tsx`. **Also update the slide-id ranges and divider ids in `src/lib/sections.ts`** — the section breadcrumb chip is driven by hardcoded ranges there.

**Cross-references:** refer to other slides by name or section ("the transcript slide", "section 3"), never by slide number — numbers go stale on every reorder.

**Bulleted lists:** always native `list-disc list-outside` with `marker:text-accent-blue`. Padding is `pl-7` for full-width, `pl-5`/`pl-6` inside cards. **Never** hand-roll `<span>&#8226;</span>` bullets with flex rows — misaligns with text centerline.

**Strength / Weakness callouts** (used throughout the landscape mechanism slides):
- Strength: `border-l-4 border-accent-teal` card with uppercase teal label
- Weakness: `border-l-4 border-accent-red` card with uppercase red label

**What-it-enables / What-it-exposes callouts** (used throughout the anatomy slides — same visual pattern, rebadged labels):
- Enables: `border-l-4 border-accent-teal` card, label "WHAT IT ENABLES"
- Exposes: `border-l-4 border-accent-red` card, label "WHAT IT EXPOSES"
- Use this pairing whenever a slide is establishing a component that security will later attack.

**Density:** at most ~2 bulleted cards per slide and ~4 bullets per card. If a slide needs more, move detail to notes or split into a concept slide + a worked-example slide (see Agents / An Agent in Action). Check new slides fit the canvas (below).

**Canvas:** slides render on a fixed **1920×1080** stage (`STAGE_W`/`STAGE_H` in `Presentation.tsx`) that is scaled to fit the browser window, so a slide that fits once fits on every screen. Usable content area is ~1520×968 (stage padding `px-40 py-14`). Never size slides with `vh`/`vw`. To verify, jump through every slide and confirm nothing renders outside the stage's padded box.

**Card container:** `rounded-md border border-border bg-card p-*`

**Click-to-reveal (`reveals` + `<Reveal>`):** Slides can set `reveals: N` and wrap content in `<Reveal step={i}>` from `@/components/reveal`. The presenter advances reveals with arrow/space before advancing to the next slide. **Rule:** when a slide uses reveals, animate **top-down** — any element below a revealable element must itself be gated behind at least as high a step, so the bottom never shows before the top has finished. A clean example is the Training Stack slide: stages 1–4 reveal at steps 1–4, then the glossary and Enables/Exposes row reveal together at step 5.

## Dev

- Tech: React 19 + TypeScript + Vite + Tailwind 4 + shadcn/ui
- The user keeps `npm run dev` running — do not start it.
- Hash-based routing (`#1`–`#N`), keyboard nav via `src/components/Presentation.tsx`.
