/** Collection of pre-defined colours */
export interface ColourDefinitions {
  readonly background: string;
  readonly contrast: string;
  readonly text: string;
  readonly hover: string;
  readonly highlight: string;
}

export interface Themes {
  readonly light: ColourDefinitions;
  readonly dark: ColourDefinitions;
}

export const DIM_COLOURS = {
  Black: {
    normal: "text-black",
    hover: "[&.hovered]:!text-slate-800",
    highlight: "[&.selected]:!text-slate-800",
    highlightNotHovered: "[&.selected:not(.hovered)]:!text-black",
  },
  Dark: {
    normal: "text-slate-800",
    hover: "[&.hovered]:!text-slate-600",
    highlight: "[&.selected]:!text-slate-600",
    highlightNotHovered: "[&.selected:not(.hovered)]:!text-black",
  },
  Default: {
    normal: "text-slate-600",
    hover: "[&.hovered]:!text-slate-400",
    highlight: "[&.selected]:!text-slate-400",
    highlightNotHovered: "[&.selected:not(.hovered)]:!text-slate-800",
  },
  Light: {
    normal: "text-slate-400",
    hover: "[&.hovered]:!text-slate-200",
    highlight: "[&.selected]:!text-slate-200",
    highlightNotHovered: "[&.selected:not(.hovered)]:!text-slate-600",
  },
  Faint: {
    normal: "text-slate-200",
    hover: "[&.hovered]:!text-white",
    highlight: "[&.selected]:!text-white",
    highlightNotHovered: "[&.selected:not(.hovered)]:!text-slate-400",
  },
  White: {
    normal: "text-white",
    hover: "[&.hovered]:!text-white",
    highlight: "[&.selected]:!text-white",
    highlightNotHovered: "[&.selected:not(.hovered)]:!text-slate-200",
  },
};

export const COLOUR_SET: Readonly<Record<string, Themes>> = {
  Red: {
    light: {
      background: "bg-red-600",
      contrast: "text-white",
      text: "text-red-600",
      hover: "[&.hovered]:!text-red-400",
      highlight: "[&.selected:not(.hovered)]:!text-red-800",
    },
    dark: {
      background: "bg-red-400",
      contrast: "text-black",
      text: "text-red-400",
      hover: "[&.hovered]:!text-red-200",
      highlight: "[&.selected:not(.hovered)]:!text-red-600",
    },
  },

  Orange: {
    light: {
      background: "bg-orange-600",
      contrast: "text-white",
      text: "text-orange-600",
      hover: "[&.hovered]:!text-orange-400",
      highlight: "[&.selected:not(.hovered)]:!text-orange-800",
    },
    dark: {
      background: "bg-orange-400",
      contrast: "text-black",
      text: "text-orange-400",
      hover: "[&.hovered]:!text-orange-200",
      highlight: "[&.selected:not(.hovered)]:!text-orange-600",
    },
  },

  Amber: {
    light: {
      background: "bg-amber-600",
      contrast: "text-black",
      text: "text-amber-800",
      hover: "[&.hovered]:!text-amber-600",
      highlight: "[&.selected:not(.hovered)]:!text-amber-950",
    },
    dark: {
      background: "bg-amber-400",
      contrast: "text-black",
      text: "text-amber-400",
      hover: "[&.hovered]:!text-amber-200",
      highlight: "[&.selected:not(.hovered)]:!text-amber-600",
    },
  },

  Yellow: {
    light: {
      background: "bg-yellow-600",
      contrast: "text-black",
      text: "text-yellow-600",
      hover: "[&.hovered]:!text-yellow-400",
      highlight: "[&.selected:not(.hovered)]:!text-yellow-800",
    },
    dark: {
      background: "bg-yellow-300",
      contrast: "text-black",
      text: "text-yellow-300",
      hover: "[&.hovered]:!text-yellow-100",
      highlight: "[&.selected:not(.hovered)]:!text-yellow-500",
    },
  },

  Lime: {
    light: {
      background: "bg-lime-600",
      contrast: "text-white",
      text: "text-lime-600",
      hover: "[&.hovered]:!text-lime-400",
      highlight: "[&.selected:not(.hovered)]:!text-lime-800",
    },
    dark: {
      background: "bg-lime-400",
      contrast: "text-black",
      text: "text-lime-400",
      hover: "[&.hovered]:!text-lime-200",
      highlight: "[&.selected:not(.hovered)]:!text-lime-600",
    },
  },

  Green: {
    light: {
      background: "bg-green-600",
      contrast: "text-black",
      text: "text-green-600",
      hover: "[&.hovered]:!text-green-400",
      highlight: "[&.selected:not(.hovered)]:!text-green-800",
    },
    dark: {
      background: "bg-green-400",
      contrast: "text-black",
      text: "text-green-400",
      hover: "[&.hovered]:!text-green-200",
      highlight: "[&.selected:not(.hovered)]:!text-green-600",
    },
  },

  Emerald: {
    light: {
      background: "bg-emerald-600",
      contrast: "text-white",
      text: "text-emerald-600",
      hover: "[&.hovered]:!text-emerald-400",
      highlight: "[&.selected:not(.hovered)]:!text-emerald-800",
    },
    dark: {
      background: "bg-emerald-400",
      contrast: "text-black",
      text: "text-emerald-400",
      hover: "[&.hovered]:!text-emerald-200",
      highlight: "[&.selected:not(.hovered)]:!text-emerald-600",
    },
  },

  Teal: {
    light: {
      background: "bg-teal-600",
      contrast: "text-white",
      text: "text-teal-600",
      hover: "[&.hovered]:!text-teal-400",
      highlight: "[&.selected:not(.hovered)]:!text-teal-800",
    },
    dark: {
      background: "bg-teal-400",
      contrast: "text-black",
      text: "text-teal-400",
      hover: "[&.hovered]:!text-teal-200",
      highlight: "[&.selected:not(.hovered)]:!text-teal-600",
    },
  },

  Cyan: {
    light: {
      background: "bg-cyan-600",
      contrast: "text-white",
      text: "text-cyan-600",
      hover: "[&.hovered]:!text-cyan-400",
      highlight: "[&.selected:not(.hovered)]:!text-cyan-800",
    },
    dark: {
      background: "bg-cyan-400",
      contrast: "text-black",
      text: "text-cyan-400",
      hover: "[&.hovered]:!text-cyan-200",
      highlight: "[&.selected:not(.hovered)]:!text-cyan-600",
    },
  },

  Sky: {
    light: {
      background: "bg-sky-600",
      contrast: "text-white",
      text: "text-sky-600",
      hover: "[&.hovered]:!text-sky-400",
      highlight: "[&.selected:not(.hovered)]:!text-sky-800",
    },
    dark: {
      background: "bg-sky-400",
      contrast: "text-black",
      text: "text-sky-400",
      hover: "[&.hovered]:!text-sky-200",
      highlight: "[&.selected:not(.hovered)]:!text-sky-600",
    },
  },

  Blue: {
    light: {
      background: "bg-blue-600",
      contrast: "text-white",
      text: "text-blue-600",
      hover: "[&.hovered]:!text-blue-400",
      highlight: "[&.selected:not(.hovered)]:!text-blue-800",
    },
    dark: {
      background: "bg-blue-400",
      contrast: "text-black",
      text: "text-blue-400",
      hover: "[&.hovered]:!text-blue-200",
      highlight: "[&.selected:not(.hovered)]:!text-blue-600",
    },
  },

  Indigo: {
    light: {
      background: "bg-indigo-600",
      contrast: "text-white",
      text: "text-indigo-600",
      hover: "[&.hovered]:!text-indigo-400",
      highlight: "[&.selected:not(.hovered)]:!text-indigo-800",
    },
    dark: {
      background: "bg-indigo-400",
      contrast: "text-white",
      text: "text-indigo-400",
      hover: "[&.hovered]:!text-indigo-200",
      highlight: "[&.selected:not(.hovered)]:!text-indigo-600",
    },
  },

  Violet: {
    light: {
      background: "bg-violet-600",
      contrast: "text-white",
      text: "text-violet-600",
      hover: "[&.hovered]:!text-violet-400",
      highlight: "[&.selected:not(.hovered)]:!text-violet-800",
    },
    dark: {
      background: "bg-violet-400",
      contrast: "text-black",
      text: "text-violet-400",
      hover: "[&.hovered]:!text-violet-200",
      highlight: "[&.selected:not(.hovered)]:!text-violet-600",
    },
  },

  Purple: {
    light: {
      background: "bg-purple-600",
      contrast: "text-white",
      text: "text-purple-600",
      hover: "[&.hovered]:!text-purple-400",
      highlight: "[&.selected:not(.hovered)]:!text-purple-800",
    },
    dark: {
      background: "bg-purple-400",
      contrast: "text-white",
      text: "text-purple-400",
      hover: "[&.hovered]:!text-purple-200",
      highlight: "[&.selected:not(.hovered)]:!text-purple-600",
    },
  },

  Fuchsia: {
    light: {
      background: "bg-fuchsia-600",
      contrast: "text-white",
      text: "text-fuchsia-600",
      hover: "[&.hovered]:!text-fuchsia-400",
      highlight: "[&.selected:not(.hovered)]:!text-fuchsia-800",
    },
    dark: {
      background: "bg-fuchsia-400",
      contrast: "text-black",
      text: "text-fuchsia-400",
      hover: "[&.hovered]:!text-fuchsia-200",
      highlight: "[&.selected:not(.hovered)]:!text-fuchsia-600",
    },
  },

  Pink: {
    light: {
      background: "bg-pink-600",
      contrast: "text-white",
      text: "text-pink-600",
      hover: "[&.hovered]:!text-pink-400",
      highlight: "[&.selected:not(.hovered)]:!text-pink-800",
    },
    dark: {
      background: "bg-pink-400",
      contrast: "text-black",
      text: "text-pink-400",
      hover: "[&.hovered]:!text-pink-200",
      highlight: "[&.selected:not(.hovered)]:!text-pink-600",
    },
  },

  Black: {
    light: {
      background: "bg-black",
      contrast: "text-white",
      text: "text-black",
      hover: "[&.hovered]:!text-slate-400",
      highlight: "[&.selected:not(.hovered)]:!text-black",
    },
    dark: {
      background: "bg-black",
      contrast: "text-white",
      text: "text-black",
      hover: "[&.hovered]:!text-slate-400",
      highlight: "[&.selected:not(.hovered)]:!text-black",
    },
  },

  White: {
    light: {
      background: "bg-white",
      contrast: "text-black",
      text: "text-white",
      hover: "[&.hovered]:!text-white",
      highlight: "[&.selected:not(.hovered)]:!text-slate-400",
    },
    dark: {
      background: "bg-white",
      contrast: "text-black",
      text: "text-white",
      hover: "[&.hovered]:!text-white",
      highlight: "[&.selected:not(.hovered)]:!text-slate-400",
    },
  },
} as const;
