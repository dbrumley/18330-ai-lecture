export type Slide = {
  id: number;
  title: string;
  content: React.ReactNode;
  notes?: React.ReactNode;
  // Number of click-to-reveal steps on this slide. If unset or 0, the slide
  // advances on one right-arrow press. Elements inside `content` use the
  // `<Reveal step={N}>` wrapper to appear on the Nth press.
  reveals?: number;
};
