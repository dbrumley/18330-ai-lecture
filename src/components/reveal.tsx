import { createContext, useContext } from "react";

type RevealState = { current: number; max: number };

// Presenter component sets `current` to the presenter's reveal index. Slide
// children wrap their content in <Reveal step={N}> — the element becomes
// visible once `current >= step`. Elements that should always be visible
// simply don't use <Reveal> at all.

export const RevealContext = createContext<RevealState>({ current: 0, max: 0 });

export function Reveal({
  step,
  children,
  className = "",
}: {
  step: number;
  children: React.ReactNode;
  className?: string;
}) {
  const { current } = useContext(RevealContext);
  const visible = current >= step;
  return (
    <div
      aria-hidden={!visible}
      className={`transition-opacity duration-500 ease-out ${className} ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {children}
    </div>
  );
}
