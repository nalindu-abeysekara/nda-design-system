export type ColorToken = {
  name: string;
  cssVar: string;
  group: "core" | "sidebar" | "chart";
};

export type RadiusToken = {
  name: string;
  /** CSS length used for the demo box border-radius */
  value: string;
  note?: string;
};

export type SpacingToken = {
  name: string;
  /** Tailwind spacing step, e.g. 1 = 0.25rem */
  step: number;
  rem: string;
};

export type TypeSize = {
  name: string;
  className: string;
};

export const colorTokens: ColorToken[] = [
  { name: "background", cssVar: "--background", group: "core" },
  { name: "foreground", cssVar: "--foreground", group: "core" },
  { name: "card", cssVar: "--card", group: "core" },
  { name: "card-foreground", cssVar: "--card-foreground", group: "core" },
  { name: "popover", cssVar: "--popover", group: "core" },
  { name: "popover-foreground", cssVar: "--popover-foreground", group: "core" },
  { name: "primary", cssVar: "--primary", group: "core" },
  { name: "primary-foreground", cssVar: "--primary-foreground", group: "core" },
  { name: "secondary", cssVar: "--secondary", group: "core" },
  {
    name: "secondary-foreground",
    cssVar: "--secondary-foreground",
    group: "core",
  },
  { name: "muted", cssVar: "--muted", group: "core" },
  { name: "muted-foreground", cssVar: "--muted-foreground", group: "core" },
  { name: "accent", cssVar: "--accent", group: "core" },
  { name: "accent-foreground", cssVar: "--accent-foreground", group: "core" },
  { name: "destructive", cssVar: "--destructive", group: "core" },
  { name: "border", cssVar: "--border", group: "core" },
  { name: "input", cssVar: "--input", group: "core" },
  { name: "ring", cssVar: "--ring", group: "core" },
  { name: "sidebar", cssVar: "--sidebar", group: "sidebar" },
  { name: "sidebar-foreground", cssVar: "--sidebar-foreground", group: "sidebar" },
  { name: "sidebar-primary", cssVar: "--sidebar-primary", group: "sidebar" },
  {
    name: "sidebar-primary-foreground",
    cssVar: "--sidebar-primary-foreground",
    group: "sidebar",
  },
  { name: "sidebar-accent", cssVar: "--sidebar-accent", group: "sidebar" },
  {
    name: "sidebar-accent-foreground",
    cssVar: "--sidebar-accent-foreground",
    group: "sidebar",
  },
  { name: "sidebar-border", cssVar: "--sidebar-border", group: "sidebar" },
  { name: "sidebar-ring", cssVar: "--sidebar-ring", group: "sidebar" },
  { name: "chart-1", cssVar: "--chart-1", group: "chart" },
  { name: "chart-2", cssVar: "--chart-2", group: "chart" },
  { name: "chart-3", cssVar: "--chart-3", group: "chart" },
  { name: "chart-4", cssVar: "--chart-4", group: "chart" },
  { name: "chart-5", cssVar: "--chart-5", group: "chart" },
];

export const radiusTokens: RadiusToken[] = [
  { name: "radius", value: "var(--radius)", note: "base token (0.45rem)" },
  { name: "sm", value: "var(--radius-sm)", note: "calc(radius * 0.6)" },
  { name: "md", value: "var(--radius-md)", note: "calc(radius * 0.8)" },
  { name: "lg", value: "var(--radius-lg)", note: "var(--radius)" },
  { name: "xl", value: "var(--radius-xl)", note: "calc(radius * 1.4)" },
  { name: "2xl", value: "var(--radius-2xl)", note: "calc(radius * 1.8)" },
  { name: "3xl", value: "var(--radius-3xl)", note: "calc(radius * 2.2)" },
  { name: "4xl", value: "var(--radius-4xl)", note: "calc(radius * 2.6)" },
];

export const spacingTokens: SpacingToken[] = [
  { name: "1", step: 1, rem: "0.25rem" },
  { name: "2", step: 2, rem: "0.5rem" },
  { name: "3", step: 3, rem: "0.75rem" },
  { name: "4", step: 4, rem: "1rem" },
  { name: "5", step: 5, rem: "1.25rem" },
  { name: "6", step: 6, rem: "1.5rem" },
  { name: "8", step: 8, rem: "2rem" },
  { name: "10", step: 10, rem: "2.5rem" },
  { name: "12", step: 12, rem: "3rem" },
];

export const typeFamilies = [
  { name: "font-sans", cssVar: "--font-sans", sample: "Inter Variable — body" },
  {
    name: "font-heading",
    cssVar: "--font-heading",
    sample: "Inter Variable — heading",
  },
  { name: "font-inter", cssVar: "--font-inter", sample: "Inter Variable — typeset" },
] as const;

export const typeSizes: TypeSize[] = [
  { name: "text-xs", className: "text-xs" },
  { name: "text-sm", className: "text-sm" },
  { name: "text-base", className: "text-base" },
  { name: "text-lg", className: "text-lg" },
  { name: "text-xl", className: "text-xl" },
  { name: "text-2xl", className: "text-2xl" },
  { name: "text-3xl", className: "text-3xl" },
  { name: "text-4xl", className: "text-4xl" },
];

export const typeWeights = [
  { name: "font-normal", className: "font-normal", weight: "400" },
  { name: "font-medium", className: "font-medium", weight: "500" },
  { name: "font-semibold", className: "font-semibold", weight: "600" },
  { name: "font-bold", className: "font-bold", weight: "700" },
] as const;
