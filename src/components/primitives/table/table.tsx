import type { ComponentProps } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

import { getVariantProps } from "../../../utils/tailwind-variants";
import { Button } from "../button";
import { ScrollArea } from "../scroll-area";
import { Typography } from "../typography";
import {
  tableBodyVariants,
  tableCellVariants,
  tableHeaderVariants,
  tableHeadVariants,
  tableRowVariants,
  tableVariants,
  type TableCellVariantProps,
  type TableHeadVariantProps,
  type TableRowVariantProps,
} from "./table.variants";

export type TableProps = ComponentProps<"table">;

// NOTE: No scrollbar, since the row-tall fade below the sticky header shows there's more
export function Table({ className, ...props }: TableProps) {
  const { container, table } = tableVariants();

  return (
    <ScrollArea showScrollbar={false} size={56} className={container()}>
      <table data-slot="table" className={table({ className })} {...props} />
    </ScrollArea>
  );
}

export type TableHeaderProps = ComponentProps<"thead">;

export function TableHeader({ className, ...props }: TableHeaderProps) {
  return (
    <thead
      data-slot="table-header"
      className={tableHeaderVariants({ className })}
      {...props}
    />
  );
}

export type TableBodyProps = ComponentProps<"tbody">;

export function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <tbody
      data-slot="table-body"
      className={tableBodyVariants({ className })}
      {...props}
    />
  );
}

export type TableRowProps = ComponentProps<"tr"> & TableRowVariantProps;

export function TableRow({ className, ...props }: TableRowProps) {
  const { variantProps, componentProps } = getVariantProps(
    props,
    tableRowVariants.variantKeys
  );

  return (
    <tr
      data-slot="table-row"
      className={tableRowVariants({ ...variantProps, className })}
      {...componentProps}
    />
  );
}

// NOTE: The old HTML align attribute gives way to the variant
export type TableHeadProps = Omit<ComponentProps<"th">, "align"> &
  TableHeadVariantProps & {
    // NOTE: The same values as TanStack Table's column.getIsSorted()
    sorted?: false | "asc" | "desc";
    // NOTE: Makes the label a button that asks for the next sort
    onSort?: () => void;
    // NOTE: Keeps the sort button and its arrow but stops it sorting, such as while rows load
    disabled?: boolean;
  };

export function TableHead({
  sorted = false,
  onSort,
  disabled = false,
  className,
  children,
  ...props
}: TableHeadProps) {
  const { variantProps, componentProps } = getVariantProps(
    props,
    tableHeadVariants.variantKeys
  );
  const { root, label, sortButton, sortHint } = tableHeadVariants(variantProps);

  const ariaSort = { asc: "ascending", desc: "descending" } as const;

  // NOTE: Owns the header's type, so the sort button's doesn't apply
  const labelElement = (
    <Typography type="label" weight="semibold" truncate className={label()}>
      {children}
    </Typography>
  );

  return (
    <th
      data-slot="table-head"
      className={root({ className })}
      {...(onSort && {
        "data-sortable": "",
        "aria-sort": sorted ? ariaSort[sorted] : "none",
      })}
      {...componentProps}
    >
      {onSort ? (
        <Button
          variant="ghost"
          size="xs"
          disabled={disabled}
          onClick={onSort}
          className={sortButton()}
        >
          {labelElement}
          {sorted === "asc" && <ArrowUp />}
          {sorted === "desc" && <ArrowDown />}
          {!sorted && <ArrowUpDown className={sortHint()} />}
        </Button>
      ) : (
        labelElement
      )}
    </th>
  );
}

export type TableCellProps = Omit<ComponentProps<"td">, "align"> & TableCellVariantProps;

// NOTE: Layout only, as what's in the cell owns its font and format
export function TableCell({ className, ...props }: TableCellProps) {
  const { variantProps, componentProps } = getVariantProps(
    props,
    tableCellVariants.variantKeys
  );

  return (
    <td
      data-slot="table-cell"
      className={tableCellVariants({ ...variantProps, className })}
      {...componentProps}
    />
  );
}
