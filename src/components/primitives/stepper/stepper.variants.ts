import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const stepperVariants = tv({
  base: "flex w-full list-none flex-col p-0",
  variants: {
    variant: {
      icon: "",
      dot: "",
    },
  },
  defaultVariants: {
    variant: "icon",
  },
});

export type StepperVariantProps = VariantProps<typeof stepperVariants>;

export const stepVariants = tv({
  slots: {
    root: "group flex gap-2.5",
    rail: "w-4 shrink-0",
    // As tall as the title's line, so the two line up
    marker: "h-5 shrink-0 [&_svg]:size-4",
    line: "flex-1 self-center group-last:hidden",
    content: "min-w-0 flex-1 pb-3.5 group-last:pb-0",
    // Level with the title, like the marker
    end: "h-5 shrink-0",
  },
  variants: {
    status: {
      upcoming: { marker: "text-default-border" },
      current: { marker: "text-default-text-contrast" },
      complete: { marker: "text-success-text" },
      error: { marker: "text-error-text" },
    },
  },
  defaultVariants: {
    status: "upcoming",
  },
});

export type StepVariantProps = VariantProps<typeof stepVariants>;
