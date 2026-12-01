import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const surfaceVariants = tv({
  variants: {
    variant: {
      panel: "bg-panel border-default-line border shadow-md",
      inset: "bg-default-bg",
      placeholder: "bg-default-bg border-default-border border border-dashed",
      error: "bg-error-bg-subtle border-error-border border border-dashed",
    },
    radius: {
      container: "rounded-container",
      "container-inner": "rounded-container-inner",
    },
    padding: {
      none: "p-0",
      container: "p-container",
    },
  },
  defaultVariants: {
    variant: "panel",
    radius: "container",
    padding: "container",
  },
});

export type SurfaceVariantProps = VariantProps<typeof surfaceVariants>;
