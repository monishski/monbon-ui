import type { ReactNode } from "react";
import type { RowData } from "@tanstack/react-table";

import { Stack } from "../../primitives/flex";
import { TextSkeleton } from "../../primitives/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../primitives/table";
import { dataTableVariants } from "./data-table.variants";
import type { DataTableInstance } from "./use-data-table";

export type DataTableProps<TData extends RowData> = {
  table: DataTableInstance<TData>;
  // Fills the body below the header when there are no rows
  empty: ReactNode;
  // Fills the body below the header when isError is set
  error: ReactNode;
  isLoading?: boolean;
  isError?: boolean;
  // A min-w-* class: narrower than it, the table scrolls sideways instead of squeezing its columns
  minWidth?: string;
};

// NOTE: Fills its parent and scrolls itself, like Table
export function DataTable<TData extends RowData>({
  table,
  empty,
  error,
  isLoading = false,
  isError = false,
  minWidth,
}: DataTableProps<TData>) {
  const { root, skeleton, placeholder } = dataTableVariants();

  const columns = table.getVisibleLeafColumns();
  const { rows } = table.getRowModel();
  const isEmpty = !isLoading && !isError && rows.length === 0;
  const isData = !isLoading && !isError && rows.length > 0;

  return (
    <Stack align="stretch" gap="none" className={root()}>
      <Table className={minWidth}>
        <colgroup>
          {columns.map(({ id, columnDef }) => (
            <col key={id} className={columnDef.meta?.width} />
          ))}
        </colgroup>

        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  align={header.column.columnDef.meta?.align}
                  // NOTE: No arrow without rows, though it stays while they load so a click shows at once
                  sorted={(isLoading || isData) && header.column.getIsSorted()}
                  onSort={
                    !header.column.getCanSort()
                      ? undefined
                      : () => header.column.toggleSorting()
                  }
                  // NOTE: Nothing to sort while it loads, is empty or has failed
                  disabled={!isData}
                  // NOTE: Dimmed when empty or failed, but not while loading, so it doesn't flicker
                  muted={!isLoading && !isData}
                >
                  <table.FlexRender header={header} />
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {isLoading &&
            Array.from({ length: table.state.pagination.pageSize }, (_, index) => (
              <TableRow key={index} hoverable={false}>
                {columns.map(({ id, columnDef }) => (
                  <TableCell key={id} align={columnDef.meta?.align}>
                    <TextSkeleton
                      className={skeleton({ align: columnDef.meta?.align })}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}

          {isData &&
            rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} align={cell.column.columnDef.meta?.align}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
        </TableBody>
      </Table>

      {!isLoading && isError && (
        <Stack align="stretch" className={placeholder()}>
          {error}
        </Stack>
      )}

      {isEmpty && (
        <Stack align="stretch" className={placeholder()}>
          {empty}
        </Stack>
      )}
    </Stack>
  );
}
