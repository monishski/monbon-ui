import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge, validators } from "tailwind-merge";

// Our own radius and typography tokens, so a className can override them like any other
export const twMergeConfig = {
  extend: {
    theme: {
      radius: [
        "container",
        "container-inner",
        "menu-inner",
        "menu-sm",
        "menu-sm-inner",
        "menu-md",
        "element-3xs",
        "element-2xs",
        "element-xs",
        "element-sm",
        "element-md",
        "element-lg",
        "element-xl",
        "element-2xl",
        "element-3xl",
        "element-4xl",
        "element-5xl",
        "element-6xl",
      ],
    },
    classGroups: {
      "ring-w": ["ring-focus"], // width token, not a ring color
      typography: [{ typography: [validators.isAny] }],
    },
  },
};

const twMerge = extendTailwindMerge(twMergeConfig);

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
