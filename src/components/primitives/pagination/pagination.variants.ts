import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const paginationVariants = tv({
  slots: {
    content: "flex items-center gap-1",
    // NOTE: Square up to two digits, with tabular-nums giving three-digit pages one width
    button: "min-w-element-sm px-1 tabular-nums",
    ellipsis: [
      "size-element-sm flex items-center justify-center",
      "text-default-text-placeholder [&_svg]:size-4 [&_svg]:stroke-[1.5]",
    ],
  },
});

export type PaginationVariantsProps = VariantProps<typeof paginationVariants>;
