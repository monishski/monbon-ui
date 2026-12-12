import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const emptyStateVariants = tv({
  slots: {
    root: "h-full",
    media: "",
  },
  variants: {
    variant: {
      placeholder: { media: "bg-default-bg-active" },
      error: { media: "bg-error-bg-active" },
    },
    size: {
      md: {},
      lg: {},
    },
  },
  defaultVariants: {
    variant: "placeholder",
    size: "md",
  },
});

export type EmptyStateVariantProps = VariantProps<typeof emptyStateVariants>;
