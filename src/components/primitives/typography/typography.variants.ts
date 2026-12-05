import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const typographyVariants = tv({
  variants: {
    type: {
      // The size of the text around it, sitting in that line's own height
      inherit: "in-data-[slot=typography]:leading-none",
      "body-xs": "typography-body-xs",
      "body-sm": "typography-body-sm",
      "body-md": "typography-body-md",
      "body-lg": "typography-body-lg",
      large: "typography-large",
      label: "typography-label",
      code: "typography-code font-mono",
      supporting: "typography-supporting",
      "heading-1": "typography-heading-1",
      "heading-2": "typography-heading-2",
      "heading-3": "typography-heading-3",
      "heading-4": "typography-heading-4",
      "heading-5": "typography-heading-5",
      "heading-6": "typography-heading-6",
      "display-1": "typography-display-1",
      "display-2": "typography-display-2",
      "display-3": "typography-display-3",
      "display-4": "typography-display-4",
      "display-5": "typography-display-5",
      "display-6": "typography-display-6",
    },
    // Overrides the type scale weight; ! so it wins over typography-* utilities
    weight: {
      normal: "!font-normal",
      medium: "!font-medium",
      semibold: "!font-semibold",
      bold: "!font-bold",
    },
    family: {
      sans: "font-sans",
      mono: "font-mono",
      number: "font-number",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
    color: {
      // The colour of the text around it
      inherit: "",
      default: "text-default-text-contrast",
      muted: "text-default-text",
      placeholder: "text-default-text-placeholder",
      disabled: "text-default-text-disabled",
      accent: "text-accent-text",
      error: "text-error-text",
      success: "text-success-text",
      warning: "text-warning-text",
      info: "text-info-text",
      positive: "text-positive-text",
      negative: "text-negative-text",
      neutral: "text-neutral-text",
    },
    fullWidth: {
      true: "w-full",
    },
    wrap: {
      wrap: "text-wrap",
      nowrap: "text-nowrap",
      balance: "text-balance",
      pretty: "text-pretty",
    },
    wordBreak: {
      normal: "break-normal",
      words: "break-words",
      all: "break-all",
      keep: "break-keep",
    },
    truncate: {
      // NOTE: Clipping needs a block, as inline text has no edge to cut at
      true: "block truncate",
    },
    maxLines: {
      1: "line-clamp-1",
      2: "line-clamp-2",
      3: "line-clamp-3",
      4: "line-clamp-4",
      5: "line-clamp-5",
      6: "line-clamp-6",
    },
  },
  defaultVariants: {
    type: "body-md",
    align: "left",
    color: "default",
    fullWidth: true,
    wrap: "wrap",
    wordBreak: "normal",
  },
});

export type TypographyVariantsProps = VariantProps<typeof typographyVariants>;
