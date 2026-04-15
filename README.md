# 18-330 — AI Security Lecture

A slide deck for the *AI Security* lecture of 18-330 at Carnegie Mellon.
46 slides across five sections:

1. **The AI Landscape** — what AI actually is (seven mechanisms, brief history)
2. **AI Anatomy** — the concrete moving parts of modern LLM systems (training
   stack, context window, tools, agents)
3. **Securing AI** — attack surface of AI-powered systems (threat models,
   adversarial ML, prompt injection, tool abuse, agentic attacks, defenses)
4. **Offense Using AI** — AI wielded by attackers (CGC, AIxCC, the new market,
   the Mythos capability frontier)
5. **Defense Using AI** — AI wielded by defenders (autonomous defenders, SOC
   triage, AI slop & responsible disclosure, compliance & governance)

## Running

The dev server is what the slides are viewed from.

```bash
npm install
npm run dev
```

Open <http://localhost:5173>. Slides live at `#N` — e.g. <http://localhost:5173/#14>.

To print a PDF copy of the whole deck, click **Print** in the status bar (or
press ⌘P / Ctrl+P). Print CSS forces each slide onto its own page.

## Keyboard shortcuts

| key | action |
|-----|--------|
| `→` / `space` | next reveal, or next slide when no reveals remain |
| `←` | previous reveal, or previous slide (lands fully revealed) |
| `Home` / `End` | jump to first / last slide |
| `j` | open jump-to-slide dialog (type number, Enter) |
| `n` | toggle speaker notes |
| `d` | toggle dark/light theme |
| `Esc` | close jump dialog |

Sun/moon toggle button in the status bar mirrors the `d` shortcut.

## Tech

- React 19 + TypeScript + Vite 7
- Tailwind CSS 4 with a VS Code Dark+ palette
- shadcn/ui primitives (Button, Badge)
- lucide-react icons
- recharts for the stats charts on slide 2
- Hash-based routing; each slide declares its `id` matching its file number

## Project layout

```
src/
  data/
    slides.tsx                      # registry — imports & orders every slide
    slides/NN-<section>-<topic>.tsx # one file per slide
  components/
    Presentation.tsx                # main presenter shell (nav, reveals, chip)
    reveal.tsx                      # <Reveal step={N}> click-to-reveal primitive
    mechanism-icons.tsx             # shared SVG glyphs for the 7 mechanisms
    theme-provider.tsx              # light/dark mode state
    ui/                             # shadcn primitives
  lib/
    sections.ts                     # slide-id → section metadata map
  styles/
    print.css                       # print-only overrides
```

## Adding a slide

1. Create `src/data/slides/NN-<section>-<topic>.tsx` where `NN` is the next slide
   number and `<section>` is one of `landscape`, `anatomy`, `security`,
   `offense`, or `defense`.
2. Export a `Slide` with `id: NN` matching the file number.
3. Import and insert it in `src/data/slides.tsx` at the matching array index.
4. If the slide belongs to a section, extend the range in `src/lib/sections.ts`
   so the section chip appears.

Reveal animations: set `reveals: N` on the `Slide` and wrap content in
`<Reveal step={i}>`. The presenter advances reveals before moving to the next
slide. Content below a reveal must itself be gated at ≥ the same step so the
slide animates strictly top-down. See `CLAUDE.md` for the full convention
catalog.

## Conventions

See [CLAUDE.md](./CLAUDE.md) for the working agreement on technical framing,
pyramid-principle structure, speaker-notes voice, and visual conventions
(bullet style, card container, Strength/Weakness callouts, etc.).
