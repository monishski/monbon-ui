import type { RowData } from "@tanstack/react-table";
import { ChevronDown, Columns3 } from "lucide-react";

import { Button, IconButton } from "../../primitives/button";
import { Row, Stack } from "../../primitives/flex";
import { Popover, PopoverContent, PopoverTrigger } from "../../primitives/popover";
import { SortableCheckList } from "../../primitives/sortable-check-list";
import { dataTableColumnsPickerVariants } from "./data-table-columns-picker.variants";
import type { DataTableInstance } from "./use-data-table";

export type DataTableColumnsPickerProps<TData extends RowData> = {
  table: DataTableInstance<TData>;
};

export function DataTableColumnsPicker<TData extends RowData>({
  table,
}: DataTableColumnsPickerProps<TData>) {
  const columns = table.getAllLeafColumns();

  const listedColumns = columns.filter(
    ({ columnDef }) => columnDef.meta?.showInPicker !== false
  );

  const listedIds = listedColumns.map(({ id }) => id);

  const items = listedColumns.map(({ id, columnDef }) => ({
    id,
    label: columnDef.meta?.label ?? id,
  }));
  const checkedIds = listedColumns
    .filter((column) => column.getIsVisible())
    .map(({ id }) => id);
  // NOTE: The last shown column can't be hidden too, so the table always has one
  const uncheckableIds = listedColumns
    .filter(
      (column) =>
        !column.getCanHide() || (checkedIds.length === 1 && column.getIsVisible())
    )
    .map(({ id }) => id);

  // NOTE: Columns the initial order leaves out follow in definition order, as TanStack places them
  const { columnOrder, columnVisibility } = table.initialState;
  const initialIds = [
    ...columnOrder,
    ...table
      .getAllFlatColumns()
      .map(({ id }) => id)
      .filter((id) => !columnOrder.includes(id)),
  ].filter((id) => listedIds.includes(id));

  const isReordered = initialIds.join() !== listedIds.join();
  const isVisibilityChanged = listedColumns.some(
    (column) => column.getIsVisible() !== (columnVisibility[column.id] ?? true)
  );

  const isChanged = isReordered || isVisibilityChanged;

  const { trigger, triggerIconButton, triggerIcon, popup, list, footer } =
    dataTableColumnsPickerVariants();

  return (
    <Popover>
      <PopoverTrigger className={trigger()}>
        <Columns3 />
        Columns
        <IconButton
          render={<span />}
          nativeButton={false}
          tabIndex={-1}
          variant="ghost"
          size="xs"
          className={triggerIconButton()}
        >
          <ChevronDown className={triggerIcon()} />
        </IconButton>
      </PopoverTrigger>
      <PopoverContent align="end" className={popup()}>
        <Stack align="stretch" className={list()}>
          <SortableCheckList
            items={items}
            checkedIds={checkedIds}
            uncheckableIds={uncheckableIds}
            onReorder={(nextItems) =>
              // NOTE: Columns left out of the picker, like a row menu, stay at the end
              table.setColumnOrder([
                ...nextItems.map(({ id }) => id),
                ...columns.map(({ id }) => id).filter((id) => !listedIds.includes(id)),
              ])
            }
            onCheckedIdsChange={(nextCheckedIds) =>
              table.setColumnVisibility((visibility) => ({
                ...visibility,
                ...Object.fromEntries(
                  listedIds.map((id) => [id, nextCheckedIds.includes(id)])
                ),
              }))
            }
            aria-label="Columns"
          />
        </Stack>
        <Row justify="end" className={footer()}>
          <Button
            variant="ghost"
            size="xs"
            disabled={!isChanged}
            onClick={() => {
              table.resetColumnOrder();
              table.resetColumnVisibility();
            }}
          >
            Reset
          </Button>
        </Row>
      </PopoverContent>
    </Popover>
  );
}
