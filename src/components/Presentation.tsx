import { useState, useEffect, useCallback, useLayoutEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Moon,
  Printer,
  StickyNote,
  Sun,
} from "lucide-react";
import type { Slide } from "@/types/slides";
import { RevealContext } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useTheme } from "@/components/theme-provider";
import {
  SECTIONS,
  isSectionDivider,
  sectionForSlide,
} from "@/lib/sections";

// Slides are laid out on a fixed 16:9 design canvas and scaled to fit the
// window, so a slide that fits once fits on every screen and projector.
// Design every slide to fit inside STAGE_W x STAGE_H (minus padding).
export const STAGE_W = 1920;
export const STAGE_H = 1080;

function useStageScale() {
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(width / STAGE_W, height / STAGE_H));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [el]);
  return [setEl, scale] as const;
}

function SectionChip({ slideId }: { slideId: number }) {
  const key = sectionForSlide(slideId);
  if (!key) return null;
  if (isSectionDivider(slideId)) return null;
  const meta = SECTIONS[key];
  return (
    <Badge
      variant="outline"
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 right-0 gap-2 font-mono tracking-wide ${meta.borderClass}`}
    >
      <span className={`font-bold ${meta.colorClass}`}>{meta.number}</span>
      <span className="text-muted-foreground">&middot;</span>
      <span className={`uppercase ${meta.colorClass}`}>{meta.label}</span>
    </Badge>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  // We need the *resolved* theme to show the right icon. Observe the `.dark`
  // class on <html> so we pick up explicit and system changes alike.
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : false,
  );

  useEffect(() => {
    const root = document.documentElement;
    const update = () => setIsDark(root.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [theme]);

  const Icon = isDark ? Sun : Moon;
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className="h-6 px-2 text-sm text-muted-foreground hover:text-foreground"
    >
      <Icon className="h-4 w-4" />
    </Button>
  );
}

type PresentationProps = {
  slides: Slide[];
};

function getSlideFromHash(totalSlides: number): number {
  const hash = window.location.hash.replace("#", "");
  const num = parseInt(hash, 10);
  if (!isNaN(num) && num >= 1 && num <= totalSlides) {
    return num - 1;
  }
  return 0;
}

export function Presentation({ slides }: PresentationProps) {
  const [currentSlide, setCurrentSlide] = useState(() =>
    getSlideFromHash(slides.length),
  );
  const [stageRef, stageScale] = useStageScale();
  const [revealIndex, setRevealIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [jumpOpen, setJumpOpen] = useState(false);

  const maxReveals = slides[currentSlide]?.reveals ?? 0;

  // Jump to a slide. `fullyRevealed` determines whether we land with reveals
  // already shown (user jumped via hash / back-arrow) or fresh (user is
  // advancing forward through the deck).
  const goTo = useCallback(
    (index: number, fullyRevealed = true) => {
      const clamped = Math.max(0, Math.min(index, slides.length - 1));
      const targetMax = slides[clamped]?.reveals ?? 0;
      setCurrentSlide(clamped);
      setRevealIndex(fullyRevealed ? targetMax : 0);
      window.history.replaceState(null, "", `#${clamped + 1}`);
    },
    [slides],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // While the jump-to dialog is open, let its own input handle keys
      if (jumpOpen) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        if (revealIndex < maxReveals) {
          setRevealIndex(revealIndex + 1);
        } else if (currentSlide < slides.length - 1) {
          const nextIdx = currentSlide + 1;
          setCurrentSlide(nextIdx);
          setRevealIndex(0);
          window.history.replaceState(null, "", `#${nextIdx + 1}`);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (revealIndex > 0) {
          setRevealIndex(revealIndex - 1);
        } else if (currentSlide > 0) {
          const prevIdx = currentSlide - 1;
          const prevMax = slides[prevIdx]?.reveals ?? 0;
          setCurrentSlide(prevIdx);
          setRevealIndex(prevMax);
          window.history.replaceState(null, "", `#${prevIdx + 1}`);
        }
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(slides.length - 1);
      } else if (e.key === "n") {
        setShowNotes((prev) => !prev);
      } else if (e.key === "j") {
        e.preventDefault();
        setJumpOpen(true);
      }
    };

    const handleHashChange = () => {
      const idx = getSlideFromHash(slides.length);
      goTo(idx);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [slides, goTo, maxReveals, currentSlide, revealIndex, jumpOpen]);

  // Set initial hash if none present
  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, "", "#1");
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const slide = slides[currentSlide];
  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div className="presentation-container">
      {/* Jump-to-slide picker (cmdk / shadcn CommandDialog).
          Accepts a slide number or a substring of the title; cmdk handles
          fuzzy match, arrow-key navigation, Enter to select, Esc to close. */}
      <CommandDialog
        open={jumpOpen}
        onOpenChange={setJumpOpen}
        title="Jump to slide"
        description="Type a number or search by title."
      >
        <Command>
          <CommandInput placeholder="Jump to slide number or title…" />
          <CommandList className="max-h-[60vh]">
            <CommandEmpty>No matching slide.</CommandEmpty>
            <CommandGroup>
              {slides.map((s, i) => {
                const n = i + 1;
                return (
                  <CommandItem
                    key={s.id}
                    // Including the number in value ensures number search works
                    value={`${n} ${s.title}`}
                    onSelect={() => {
                      goTo(i);
                      setJumpOpen(false);
                    }}
                  >
                    <span className="w-8 text-right font-mono tabular-nums text-muted-foreground">
                      {n}
                    </span>
                    <span className="ml-2 truncate">{s.title}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>

      {/* Screen View */}
      <div className="screen-only flex h-screen flex-col">
        {/* Slide stage: fixed 1920x1080 canvas, scaled to the available area */}
        <div ref={stageRef} className="relative flex-1 min-h-0 overflow-hidden">
          <div
            className="absolute left-1/2 top-1/2 flex items-center justify-center px-40 py-14"
            style={{
              width: STAGE_W,
              height: STAGE_H,
              transform: `translate(-50%, -50%) scale(${stageScale})`,
            }}
          >
          <div className="w-full">
            <div className="slide-content relative min-h-[600px] flex flex-col">
              {/* `key={currentSlide}` remounts the wrapper on every slide change,
                  which re-triggers the fade-in animation. Result: the previous
                  slide's DOM is torn down and the new one fades in, instead of
                  the hard cut we had before. */}
              <div
                key={currentSlide}
                className="flex flex-1 flex-col motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300"
              >
                {slide && <SectionChip slideId={slide.id} />}
                <RevealContext.Provider
                  value={{ current: revealIndex, max: maxReveals }}
                >
                  {slide?.content}
                </RevealContext.Provider>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Speaker notes panel */}
        {showNotes && (
          <div className="border-t border-border bg-card px-6 py-4 max-h-[200px] overflow-y-auto">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-2 mb-2">
                <StickyNote className="h-4 w-4 text-accent-blue" />
                <span className="text-sm font-medium text-accent-blue">Speaker Notes</span>
              </div>
              {slide?.notes ? (
                <div className="text-base text-muted-foreground leading-relaxed">
                  {slide.notes}
                </div>
              ) : (
                <p className="text-base text-muted-foreground/60 italic">
                  No notes for this slide.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Progress bar — thin line above status bar */}
        <div className="h-px w-full bg-border">
          <div
            className="h-full bg-accent-blue transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status bar — VS Code style */}
        <div className="flex items-center justify-between bg-accent-blue/10 px-4 py-1.5 text-sm">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => goTo(currentSlide - 1)}
              disabled={currentSlide === 0}
              className="disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-muted-foreground tabular-nums">
              {currentSlide + 1} / {slides.length}
              {maxReveals > 0 && (
                <span className="ml-2 text-xs text-accent-blue">
                  · step {revealIndex}/{maxReveals}
                </span>
              )}
            </span>
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => goTo(currentSlide + 1)}
              disabled={currentSlide === slides.length - 1}
              className="disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <span className="text-muted-foreground">
            arrows/space to navigate &middot; n for notes &middot; j to jump
          </span>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowNotes((prev) => !prev)}
              className={`h-6 px-2 text-sm ${showNotes ? "text-accent-blue" : "text-muted-foreground hover:text-foreground"}`}
            >
              <StickyNote className="h-4 w-4 mr-1" />
              Notes
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePrint}
              className="text-muted-foreground hover:text-foreground h-6 px-2 text-sm"
            >
              <Printer className="h-4 w-4 mr-1" />
              Print
            </Button>
          </div>
        </div>
      </div>

      {/* Print View — render all slides fully revealed */}
      <div className="print-only">
        {slides.map((s) => (
          <div key={s.id} className="print-slide relative">
            <SectionChip slideId={s.id} />
            <RevealContext.Provider
              value={{ current: s.reveals ?? 0, max: s.reveals ?? 0 }}
            >
              {s.content}
            </RevealContext.Provider>
          </div>
        ))}
      </div>
    </div>
  );
}
