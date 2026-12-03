/** Different themes available for user selection. */
export const enum ColorTheme {
  Light = "light",
  Dark = "dark",
}

export enum RelationalGraphLevel {
  NO = "no cousins",
  YES_SMALL = "show fewest cousins",
  YES = "show cousins",
  YES_LARGE = "show max cousins",
}

export enum SourceViewEnum {
  References = "References",
  GroupedReferences = "Grouped References",
  Submission = "Submission",
}

// Valid options for hex view groupings
// Note this directly maps to what class is used for rendering (on the hex view tab) so adding more requires more classes be created.
export enum ValidHexSpaces {
  opt1 = "1",
  opt2 = "2",
  opt4 = "4",
  opt16 = "16",
}

export interface PluginExploreShowColumnModel {
  version: boolean;
  security: boolean;
  description: boolean;
  last_completed: boolean;
  features: boolean;
  completed: boolean;
  errors: boolean;
  completed_percent: boolean;
}

export enum HexViewThemeEnum {
  HIGHLIGHT_ASCII = "Highlight ASCII characters",
  NO_THEME = "Dim null bytes",
  MONOCHROME = "Monochrome",
}

export enum MultiColourPicker {
  RED = "Red",
  ORANGE = "Orange",
  AMBER = "Amber",
  YELLOW = "Yellow",
  LIME = "Lime",
  GREEN = "Green",
  EMERALD = "Emerald",
  TEAL = "Teal",
  CYAN = "Cyan",
  SKY = "Sky",
  BLUE = "Blue",
  INDIGO = "Indigo",
  VIOLET = "Violet",
  PURPLE = "Purple",
  FUCHSIA = "Fuchsia",
  PINK = "Pink",
  BLACK = "Black",
  WHITE = "White",
}

export enum DimLevels {
  DEFAULT = "text-slate-600",
  VERY_SUBTLE1 = "text-gray-500",
  VERY_SUBTLE2 = "text-slate-500",
  SUBTLE1 = "text-zinc-500",
  SUBTLE2 = "text-neutral-500",
  MEDIUM1 = "text-gray-400",
  MEDIUM2 = "text-slate-400",
  MEDIUM3 = "text-zinc-400",
  MEDIUM4 = "text-stone-400",
  STRONG1 = "text-gray-300",
  STRONG2 = "text-slate-300",
  STRONG3 = "text-zinc-300",
  STRONG4 = "text-neutral-300",
}
