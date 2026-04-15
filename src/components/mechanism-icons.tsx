import type { SVGProps } from "react";

// Shared mechanism glyphs. Each is a standalone SVG that uses `currentColor`
// for both stroke and fill so it picks up whatever text color the parent sets.
// Designed to read at small sizes (title-row inline) and at the larger size
// used on slide 5's overview grid.

type IconProps = SVGProps<SVGSVGElement>;

export function LearningIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth={1} {...props}>
      <g opacity={0.45}>
        {[20, 40, 60].flatMap((y1) =>
          [15, 35, 55, 75].map((y2) => (
            <line key={`${y1}-${y2}-a`} x1={18} y1={y1} x2={50} y2={y2} />
          ))
        )}
        {[15, 35, 55, 75].flatMap((y1) =>
          [30, 50].map((y2) => (
            <line key={`${y1}-${y2}-b`} x1={50} y1={y1} x2={82} y2={y2} />
          ))
        )}
      </g>
      {[20, 40, 60].map((cy) => (
        <circle key={`in-${cy}`} cx={18} cy={cy} r={4} fill="currentColor" />
      ))}
      {[15, 35, 55, 75].map((cy) => (
        <circle key={`hid-${cy}`} cx={50} cy={cy} r={4} fill="currentColor" />
      ))}
      {[30, 50].map((cy) => (
        <circle key={`out-${cy}`} cx={82} cy={cy} r={4} fill="currentColor" />
      ))}
    </svg>
  );
}

export function ReasoningIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 80" fill="currentColor" {...props}>
      <text x={14} y={50} fontSize={32} fontFamily="Georgia, serif" fontStyle="italic">P</text>
      <line x1={38} y1={42} x2={62} y2={42} stroke="currentColor" strokeWidth={2} fill="none" />
      <polygon points="62,37 72,42 62,47" />
      <text x={76} y={50} fontSize={32} fontFamily="Georgia, serif" fontStyle="italic">Q</text>
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <line x1={50} y1={18} x2={25} y2={40} />
      <line x1={50} y1={18} x2={75} y2={40} />
      <line x1={25} y1={40} x2={12} y2={65} />
      <line x1={25} y1={40} x2={35} y2={65} />
      <line x1={75} y1={40} x2={65} y2={65} />
      <line x1={75} y1={40} x2={88} y2={65} />
      <polygon points="50,8 42,22 58,22" fill="currentColor" />
      <polygon points="25,32 17,46 33,46" />
      <polygon points="75,32 67,46 83,46" />
      <circle cx={12} cy={68} r={3.5} fill="currentColor" />
      <circle cx={35} cy={68} r={3.5} fill="currentColor" />
      <circle cx={65} cy={68} r={3.5} fill="currentColor" />
      <circle cx={88} cy={68} r={3.5} fill="currentColor" />
    </svg>
  );
}

export function ProbabilisticIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <line x1={8} y1={65} x2={92} y2={65} strokeWidth={1} opacity={0.5} />
      <path d="M 10 65 C 30 65, 35 15, 50 15 C 65 15, 70 65, 90 65" />
      <line x1={50} y1={62} x2={50} y2={70} strokeWidth={1} />
    </svg>
  );
}

export function OptimizationIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path d="M 8 10 Q 50 110 92 10" />
      <circle cx={22} cy={32} r={2.5} fill="currentColor" />
      <circle cx={34} cy={50} r={2.5} fill="currentColor" />
      <circle cx={44} cy={62} r={2.5} fill="currentColor" />
      <circle cx={50} cy={68} r={4.5} fill="currentColor" />
      <path d="M 22 32 L 48 66" strokeWidth={1} strokeDasharray="3 3" />
    </svg>
  );
}

export function PhysicalIcon(props: IconProps) {
  // Two-link manipulator arm with a circular "end effector" — abstract
  // enough to read next to the other mathematical glyphs but unmistakably
  // embodied/robotic.
  return (
    <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      {/* base */}
      <rect x={20} y={62} width={24} height={8} fill="currentColor" stroke="none" />
      <line x1={20} y1={70} x2={44} y2={70} strokeWidth={1} />
      {/* shoulder joint */}
      <circle cx={32} cy={62} r={3} fill="currentColor" />
      {/* upper link */}
      <line x1={32} y1={62} x2={60} y2={32} />
      {/* elbow joint */}
      <circle cx={60} cy={32} r={3} fill="currentColor" />
      {/* forearm */}
      <line x1={60} y1={32} x2={84} y2={18} />
      {/* end effector / gripper */}
      <circle cx={84} cy={18} r={6} fill="none" />
      <line x1={80} y1={13} x2={80} y2={23} strokeWidth={1.5} />
      <line x1={88} y1={13} x2={88} y2={23} strokeWidth={1.5} />
    </svg>
  );
}

export function HybridIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <circle cx={38} cy={34} r={22} />
      <circle cx={62} cy={34} r={22} />
      <circle cx={50} cy={55} r={22} />
    </svg>
  );
}
