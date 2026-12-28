import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const tableVariants = tv({
  slots: {
    // NOTE: The fade starts below the h-9 header, and min-h-0 lets the rows scroll in a flex column
    container: "h-full min-h-0 [--scroll-area-inset-top:--spacing(9)]",
    table: [
      // NOTE: Column widths come from a <colgroup>, not the content
      "w-full table-fixed",
      // NOTE: Separate borders, so the sticky header keeps its line while the rows scroll
      "border-separate border-spacing-0",
    ],
  },
});

export type TableVariantProps = VariantProps<typeof tableVariants>;

export const tableHeaderVariants = tv({
  base: "sticky top-0 z-10",
});

export type TableHeaderVariantProps = VariantProps<typeof tableHeaderVariants>;

// NOTE: The last row's line would double up with the edge of whatever holds the table
export const tableBodyVariants = tv({
  base: "[&>tr:last-child>td]:border-b-0",
});

export type TableBodyVariantProps = VariantProps<typeof tableBodyVariants>;

export const tableRowVariants = tv({
  base: "transition-colors duration-150 ease-in-out",
  variants: {
    // NOTE: The hover step, so it shows on a panel in both themes and a secondary Chip stands out
    hoverable: {
      true: "hover:bg-default-bg-hover",
    },
  },
  defaultVariants: {
    hoverable: true,
  },
});

export type TableRowVariantProps = VariantProps<typeof tableRowVariants>;

export const tableHeadVariants = tv({
  slots: {
    root: [
      "h-9 px-3 align-middle",
      // NOTE: The outer columns sit further in, so their text isn't tight to the table's edges
      "first:pl-4 last:pr-4",
      // NOTE: A step up from a panel in both themes, as an inset Surface is
      "bg-default-bg border-default-line border-b",
      // NOTE: The sort button's padding makes up the rest, so its label lines up with the cells
      "data-sortable:px-1 data-sortable:first:pl-2 data-sortable:last:pr-2",
    ],
    label: "",
    sortButton: [
      // NOTE: A block, so the cell centres it like a plain label rather than on a text baseline
      "flex w-fit",
      // NOTE: Looks the same while disabled, so the headers don't flicker each time rows load
      "disabled:opacity-100",
    ],
    sortHint: [
      "opacity-0 transition-opacity duration-150 ease-in-out",
      "[button:focus-visible>&]:opacity-100 [button:hover>&]:opacity-100",
    ],
  },
  variants: {
    align: {
      start: { root: "text-left" },
      // NOTE: The arrow goes before the label, so the label lines up with the cells
      end: {
        root: "text-right",
        label: "text-right",
        sortButton: "ml-auto flex-row-reverse",
      },
    },
    // NOTE: Only the label, so the header's background stays as it is
    muted: {
      true: { label: "opacity-50" },
    },
  },
  defaultVariants: {
    align: "start",
  },
});

export type TableHeadVariantProps = VariantProps<typeof tableHeadVariants>;

// NOTE: Tall enough for an avatar, or a line with a smaller one below it
export const tableCellVariants = tv({
  base: [
    "h-12 px-3 align-middle",
    // NOTE: The outer columns sit further in, so their text isn't tight to the table's edges
    "first:pl-4 last:pr-4",
    "border-default-line border-b",
  ],
  variants: {
    align: {
      start: "text-left",
      end: "text-right",
    },
  },
  defaultVariants: {
    align: "start",
  },
});

export type TableCellVariantProps = VariantProps<typeof tableCellVariants>;
