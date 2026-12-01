import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const statusDotVariants = tv({
  base: ["inline-block shrink-0 rounded-full"],
  variants: {
    color: {
      positive: "bg-positive-solid",
      neutral: "bg-neutral-solid",
      negative: "bg-negative-solid",
      accent: "bg-accent-solid",
      default: "bg-default-solid",
      "chart-1": "bg-chart-1",
      "chart-2": "bg-chart-2",
      "chart-3": "bg-chart-3",
      "chart-4": "bg-chart-4",
      "chart-5": "bg-chart-5",
      "chart-6": "bg-chart-6",
    },
    size: {
      "2xs": "size-1.5",
      xs: "size-2",
      sm: "size-2.5",
      md: "size-3",
      lg: "size-3.5",
    },
  },
  defaultVariants: {
    color: "default",
    size: "md",
  },
});

export type StatusDotVariantProps = VariantProps<typeof statusDotVariants>;
