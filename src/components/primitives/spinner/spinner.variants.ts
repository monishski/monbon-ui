import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const spinnerVariants = tv({
  base: ["inline-block animate-spin"],
  variants: {
    size: {
      xs: "h-3 w-3",
      sm: "h-4 w-4",
      md: "h-5 w-5",
      lg: "h-6 w-6",
      xl: "h-8 w-8",
      "2xl": "h-16 w-16",
    },
    color: {
      default: "text-default-text-contrast",
      muted: "text-default-text",
      accent: "text-accent-solid",
    },
  },
  defaultVariants: {
    size: "sm",
    color: "default",
  },
});

export type SpinnerVariantProps = VariantProps<typeof spinnerVariants>;
