import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Printer, StickyNote } from "lucide-react";
import type { Slide } from "@/types/slides";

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
  const [showNotes, setShowNotes] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, slides.length - 1));
      setCurrentSlide(clamped);
      window.history.replaceState(null, "", `#${clamped + 1}`);
    },
    [slides.length],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        setCurrentSlide((prev) => {
          const next = Math.min(prev + 1, slides.length - 1);
          window.history.replaceState(null, "", `#${next + 1}`);
          return next;
        });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrentSlide((prev) => {
          const next = Math.max(prev - 1, 0);
          window.history.replaceState(null, "", `#${next + 1}`);
          return next;
        });
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(slides.length - 1);
      } else if (e.key === "n") {
        setShowNotes((prev) => !prev);
      }
    };

    const handleHashChange = () => {
      setCurrentSlide(getSlideFromHash(slides.length));
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [slides.length, goTo]);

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
      {/* Screen View */}
      <div className="screen-only flex min-h-screen flex-col">
        {/* Slide content area */}
        <div className="flex-1 flex items-center justify-center px-12 py-10">
          <div className="w-full max-w-5xl">
            <div className="slide-content min-h-[600px] flex flex-col">
              {slide?.content}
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
            arrows/space to navigate &middot; n for notes &middot; d to toggle theme
          </span>

          <div className="flex items-center gap-1">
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

      {/* Print View */}
      <div className="print-only">
        {slides.map((s) => (
          <div key={s.id} className="print-slide">
            {s.content}
          </div>
        ))}
      </div>
    </div>
  );
}
