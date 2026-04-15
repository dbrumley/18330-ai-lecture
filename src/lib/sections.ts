// Central map of which slide IDs belong to which section, and the display
// metadata for each section. Adding a new slide to a section just means
// extending its range here.

export type SectionKey = "landscape" | "anatomy" | "security" | "offense";

export type SectionMeta = {
  number: string; // two-digit section number as shown on dividers / chips
  label: string; // short label for the chip
  colorClass: string; // tailwind text-* utility for accent color
  borderClass: string; // tailwind border-* utility for accent color
};

export const SECTIONS: Record<SectionKey, SectionMeta> = {
  landscape: {
    number: "01",
    label: "Landscape",
    colorClass: "text-accent-blue",
    borderClass: "border-accent-blue/40",
  },
  anatomy: {
    number: "02",
    label: "Anatomy",
    colorClass: "text-accent-teal",
    borderClass: "border-accent-teal/40",
  },
  security: {
    number: "03",
    label: "AI Security",
    colorClass: "text-accent-red",
    borderClass: "border-accent-red/40",
  },
  offense: {
    number: "04",
    label: "Offense Using AI",
    colorClass: "text-accent-yellow",
    borderClass: "border-accent-yellow/40",
  },
};

// Inclusive slide-id ranges for each section.
const RANGES: Array<[number, number, SectionKey]> = [
  [4, 13, "landscape"],
  [14, 19, "anatomy"],
  [20, 33, "security"],
  [34, 37, "offense"],
];

// Section-divider slides — these are the big "0N" title slides and do not
// show the breadcrumb chip (they already announce the section loudly).
const DIVIDER_IDS = new Set([4, 14, 20, 34]);

export function sectionForSlide(id: number): SectionKey | undefined {
  for (const [lo, hi, key] of RANGES) {
    if (id >= lo && id <= hi) return key;
  }
  return undefined;
}

export function isSectionDivider(id: number): boolean {
  return DIVIDER_IDS.has(id);
}
