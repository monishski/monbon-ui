import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const segmentedBarVariants = tv({
  base: "h-2 overflow-hidden rounded-full",
});

export const segmentedBarSegmentVariants = tv({
  base: [
    // Grows by its value from nothing, so the gaps never push the bar past full
    "min-w-1 basis-0",
    "transition-opacity duration-150 ease-in-out",
    "[button&]:cursor-pointer",
  ],
  variants: {
    color: {
      default: "bg-default-solid",
      "chart-1": "bg-chart-1",
      "chart-2": "bg-chart-2",
      "chart-3": "bg-chart-3",
      "chart-4": "bg-chart-4",
      "chart-5": "bg-chart-5",
      "chart-6": "bg-chart-6",
    },
    muted: {
      true: "opacity-50",
    },
  },
  defaultVariants: {
    color: "default",
  },
});

export type SegmentedBarSegmentVariantProps = VariantProps<
  typeof segmentedBarSegmentVariants
>;
