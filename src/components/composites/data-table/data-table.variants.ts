import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const dataTableVariants = tv({
  slots: {
    root: "relative h-full min-h-0",
    skeleton: "w-2/3",
    // NOTE: Covers the body below the h-9 header, so the empty and error content fills it
    placeholder: "absolute inset-x-0 top-9 bottom-0 p-3",
  },
  variants: {
    align: {
      start: { skeleton: "" },
      end: { skeleton: "ml-auto" },
    },
  },
  defaultVariants: {
    align: "start",
  },
});

export type DataTableVariantsProps = VariantProps<typeof dataTableVariants>;
