import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const chipVariants = tv({
  slots: {
    root: [
      "w-fit max-w-full shrink-0",
      "border border-transparent bg-clip-padding whitespace-nowrap",
      "text-default-text-contrast",
      // NOTE: The X brings its own padding
      "has-[>button]:pr-1",
    ],
    start: "shrink-0 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
    label: "min-w-0",
    dismiss: "shrink-0",
  },
  variants: {
    variant: {
      outline: {
        root: "border-default-line",
      },
      secondary: {
        root: "bg-default-bg",
      },
    },
    size: {
      xs: {
        root: "h-element-xs rounded-element-xs px-2",
        start: "[&_svg]:size-3",
      },
      sm: {
        root: "h-element-sm rounded-element-sm px-2",
        start: "[&_svg]:size-3.5",
      },
    },
  },
  defaultVariants: {
    variant: "outline",
    size: "sm",
  },
});

export type ChipVariantProps = VariantProps<typeof chipVariants>;
