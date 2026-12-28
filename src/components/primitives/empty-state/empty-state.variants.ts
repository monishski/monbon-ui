import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const emptyStateVariants = tv({
  slots: {
    root: "h-full",
    content: "",
    // The icon's own padding and the message's line height already space these two, so their
    // gap is smaller than content's to look the same
    media: "",
    // A line of the same width on screen however large the icon: 1.5px, and 2px at xl
    glyph:
      "inline-flex shrink-0 [&_svg]:stroke-[1.5] [&_svg_*]:[vector-effect:non-scaling-stroke]",
    text: "",
    caption: "",
  },
  variants: {
    // The icon and text take the colour from the root
    variant: {
      plain: { root: "text-default-text" },
      outline: { root: "text-default-text" },
      error: { root: "text-error-text" },
    },
    size: {
      md: {
        root: "rounded-container-inner",
        content: "gap-2",
        media: "gap-1",
        glyph: "[&_svg]:size-8",
        text: "typography-body-md",
        caption: "typography-supporting",
      },
      lg: {
        root: "rounded-container-inner",
        content: "gap-3",
        media: "gap-2",
        glyph: "[&_svg]:size-12",
        text: "typography-body-lg",
        caption: "typography-body-md",
      },
      // A whole page, so it rounds like a page's panel
      xl: {
        root: "rounded-container",
        content: "gap-6",
        media: "gap-3",
        glyph: "[&_svg]:size-16 [&_svg]:stroke-[2]",
        text: "typography-heading-1",
        caption: "typography-body-md",
      },
    },
  },
  defaultVariants: {
    variant: "outline",
    size: "md",
  },
});

export type EmptyStateVariantProps = VariantProps<typeof emptyStateVariants>;
