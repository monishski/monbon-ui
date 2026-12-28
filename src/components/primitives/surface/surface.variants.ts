import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const surfaceVariants = tv({
  variants: {
    variant: {
      panel: "bg-panel border-default-line border shadow-md",
      inset: "bg-default-bg",
      error: "bg-error-bg-subtle border-error-border border border-dashed",
      outline: "bg-panel border-default-border border border-dashed",
      // No fill or border, for content that sits straight on its parent
      plain: "",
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
