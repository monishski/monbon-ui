"use client";

import type { RowData } from "@tanstack/react-table";
import { useLocale } from "react-aria-components";

import { Row } from "../../primitives/flex";
import { Pagination } from "../../primitives/pagination";
import { Typography } from "../../primitives/typography";
import { dataTablePaginationVariants } from "./data-table-pagination.variants";
import type { DataTableInstance } from "./use-data-table";

export type DataTablePaginationProps<TData extends RowData> = {
  table: DataTableInstance<TData>;
};

export function DataTablePagination<TData extends RowData>({
  table,
}: DataTablePaginationProps<TData>) {
  const { locale } = useLocale();

  const { root, summary, pagination } = dataTablePaginationVariants();

  const formatter = new Intl.NumberFormat(locale);

  const { pageIndex, pageSize } = table.state.pagination;
  const rowCount = table.getRowCount();

  const firstRow = pageIndex * pageSize + 1;
  const lastRow = Math.min((pageIndex + 1) * pageSize, rowCount);

  return (
    <Row justify="between" className={root()}>
      {rowCount > 0 && (
        <Typography type="body-sm" color="muted" fullWidth={false} className={summary()}>
          {formatter.format(firstRow)}–{formatter.format(lastRow)} of{" "}
          {formatter.format(rowCount)}
        </Typography>
      )}
      <Pagination
        page={pageIndex + 1}
        pageCount={table.getPageCount()}
        onPageChange={(page) => table.setPageIndex(page - 1)}
        className={pagination()}
      />
    </Row>
  );
}
