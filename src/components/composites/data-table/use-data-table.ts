"use client";

import {
  columnOrderingFeature,
  columnVisibilityFeature,
  createPaginatedRowModel,
  createSortedRowModel,
  createTableHook,
  metaHelper,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  type RowData,
} from "@tanstack/react-table";

import type { TableCellVariantProps } from "../../primitives/table";

type DataTableColumnMeta = Pick<TableCellVariantProps, "align"> & {
  label?: string;
  showInPicker?: boolean;
  width?: string;
};

const features = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  columnVisibilityFeature,
  columnOrderingFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: {
    basic: sortFn_basic,
    text: sortFn_text,
    alphanumeric: sortFn_alphanumeric,
    datetime: sortFn_datetime,
  },
  columnMeta: metaHelper<DataTableColumnMeta>(),
});

export const {
  useAppTable: useDataTable,
  createAppColumnHelper: createDataTableColumnHelper,
} = createTableHook({
  features,
  enableSortingRemoval: false,
  // NOTE: TanStack only sorts undefined last, so a nullable accessor returns undefined
  defaultColumn: { sortUndefined: "last" },
});

export type DataTableInstance<TData extends RowData> = ReturnType<
  typeof useDataTable<TData>
>;
