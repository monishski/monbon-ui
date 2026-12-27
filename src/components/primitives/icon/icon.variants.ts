import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const iconVariants = tv({
  base: [
    "inline-flex shrink-0 items-center justify-center",
    "border border-transparent bg-clip-padding outline-none",
    // Focusable as a tooltip trigger, so it rings like an IconButton
    "focus-visible:border-accent-border focus-visible:ring-accent-bg focus-visible:ring-focus",
    // Only a button is enabled or disabled
    "enabled:cursor-pointer disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
  ],
  variants: {
    size: {
      ["3xs"]: "size-element-3xs rounded-element-3xs [&_svg]:size-2.5",
      ["2xs"]: "size-element-2xs rounded-element-2xs [&_svg]:size-3",
      xs: "size-element-xs rounded-element-xs [&_svg]:size-3.5",
      sm: "size-element-sm rounded-element-sm [&_svg]:size-4",
      md: "size-element-md rounded-element-md [&_svg]:size-4.5",
      lg: "size-element-lg rounded-element-lg [&_svg]:size-5",
      xl: "size-element-xl rounded-element-xl [&_svg]:size-5.5",
      "2xl": "size-element-2xl rounded-element-2xl [&_svg]:size-6",
      "3xl": "size-element-3xl rounded-element-3xl [&_svg]:size-6.5",
      "4xl": "size-element-4xl rounded-element-4xl [&_svg]:size-7",
      "5xl": "size-element-5xl rounded-element-5xl [&_svg]:size-7.5",
      "6xl": "size-element-6xl rounded-element-6xl [&_svg]:size-8",
      // TODO: this is temp, icon element vs icon sizes need to sorted out
      display: "size-16 rounded-full [&_svg]:size-16 [&_svg]:stroke-[1.25]",
    },
    color: {
      inherit: "",
      default: "text-default-text-contrast",
      muted: "text-default-text",
      placeholder: "text-default-text-placeholder",
      accent: "text-accent-text",
      error: "text-error-text",
      warning: "text-warning-text",
      positive: "text-positive-text",
      negative: "text-negative-text",
    },
  },
  defaultVariants: {
    size: "md",
    color: "default",
  },
});

export type IconVariantProps = VariantProps<typeof iconVariants>;
