/** Collection of pre-defined colours */
export interface ColourDefinitions {
  readonly background: string;
  readonly text: string;
  readonly contrast: string;
}

export interface Themes {
  readonly light: ColourDefinitions;
  readonly dark: ColourDefinitions;
}

export const DIM_COLOURS = {
  "text-gray-500": "Very subtle",
  "text-slate-500": "Very subtle",
  "text-zinc-500": "Subtle",
  "text-neutral-500": "Subtle",
  "text-gray-400": "Medium",
  "text-slate-400": "Medium",
  "text-zinc-400": "Medium",
  "text-stone-400": "Medium",
  "text-gray-300": "Strong",
  "text-slate-300": "Strong",
  "text-zinc-300": "Strong",
  "text-neutral-300": "Strong",
};

export const COLOUR_SET: Readonly<Record<string, Themes>> = {
  Red: {
    light: {
      background: "bg-red-600",
      text: "text-red-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-red-400",
      text: "text-red-400",
      contrast: "text-black",
    },
  },

  Orange: {
    light: {
      background: "bg-orange-600",
      text: "text-orange-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-orange-400",
      text: "text-orange-400",
      contrast: "text-black",
    },
  },

  Amber: {
    light: {
      background: "bg-amber-600",
      text: "text-amber-800",
      contrast: "text-black",
    },
    dark: {
      background: "bg-amber-400",
      text: "text-amber-400",
      contrast: "text-black",
    },
  },

  Yellow: {
    light: {
      background: "bg-yellow-600",
      text: "text-yellow-600",
      contrast: "text-black",
    },
    dark: {
      background: "bg-yellow-300",
      text: "text-yellow-300",
      contrast: "text-black",
    },
  },

  Lime: {
    light: {
      background: "bg-lime-600",
      text: "text-lime-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-lime-400",
      text: "text-lime-400",
      contrast: "text-black",
    },
  },

  Green: {
    light: {
      background: "bg-green-600",
      text: "text-green-600",
      contrast: "text-black",
    },
    dark: {
      background: "bg-green-400",
      text: "text-green-400",
      contrast: "text-black",
    },
  },

  Emerald: {
    light: {
      background: "bg-emerald-600",
      text: "text-emerald-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-emerald-400",
      text: "text-emerald-400",
      contrast: "text-black",
    },
  },

  Teal: {
    light: {
      background: "bg-teal-600",
      text: "text-teal-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-teal-400",
      text: "text-teal-400",
      contrast: "text-black",
    },
  },

  Cyan: {
    light: {
      background: "bg-cyan-600",
      text: "text-cyan-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-cyan-400",
      text: "text-cyan-400",
      contrast: "text-black",
    },
  },

  Sky: {
    light: {
      background: "bg-sky-600",
      text: "text-sky-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-sky-400",
      text: "text-sky-400",
      contrast: "text-black",
    },
  },

  Blue: {
    light: {
      background: "bg-blue-600",
      text: "text-blue-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-blue-400",
      text: "text-blue-400",
      contrast: "text-black",
    },
  },

  Indigo: {
    light: {
      background: "bg-indigo-600",
      text: "text-indigo-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-indigo-400",
      text: "text-indigo-400",
      contrast: "text-white",
    },
  },

  Violet: {
    light: {
      background: "bg-violet-600",
      text: "text-violet-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-violet-400",
      text: "text-violet-400",
      contrast: "text-black",
    },
  },

  Purple: {
    light: {
      background: "bg-purple-600",
      text: "text-purple-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-purple-400",
      text: "text-purple-400",
      contrast: "text-white",
    },
  },

  Fuchsia: {
    light: {
      background: "bg-fuchsia-600",
      text: "text-fuchsia-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-fuchsia-400",
      text: "text-fuchsia-400",
      contrast: "text-black",
    },
  },

  Pink: {
    light: {
      background: "bg-pink-600",
      text: "text-pink-600",
      contrast: "text-white",
    },
    dark: {
      background: "bg-pink-400",
      text: "text-pink-400",
      contrast: "text-black",
    },
  },

  Black: {
    light: {
      background: "bg-black",
      text: "text-black",
      contrast: "text-white",
    },
    dark: {
      background: "bg-black",
      text: "text-black",
      contrast: "text-white",
    },
  },

  White: {
    light: {
      background: "bg-white",
      text: "text-white",
      contrast: "text-black",
    },
    dark: {
      background: "bg-white",
      text: "text-white",
      contrast: "text-black",
    },
  },
} as const;
