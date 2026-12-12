import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const dataTablePaginationVariants = tv({
  slots: {
    root: [
      "border-default-line w-full border-t py-3",
      // NOTE: Lines the summary and the last arrow up with the table's outer columns
      "pr-2.5 pl-4",
    ],
    summary: "tabular-nums",
    pagination: "ml-auto",
  },
});

export type DataTablePaginationVariantsProps = VariantProps<
  typeof dataTablePaginationVariants
>;
