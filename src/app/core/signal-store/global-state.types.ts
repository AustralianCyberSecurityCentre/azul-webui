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

// I feel like there is scope for more but these seem like a good starting point
export enum DimLevels {
  BLACK = "Black",
  DARK = "Dark",
  DEFAULT = "Default",
  LIGHT = "Light",
  FAINT = "Faint",
  WHITE = "White",
}
