"use client";

import { Check, GripVertical } from "lucide-react";
import {
  Button as AriaButton,
  DropIndicator,
  GridList,
  GridListItem,
  useDragAndDrop,
} from "react-aria-components";

import { Typography } from "../typography";
import { sortableCheckListVariants } from "./sortable-check-list.variants";

export type SortableCheckListItem = { id: string; label: string };

export type SortableCheckListProps = {
  items: SortableCheckListItem[];
  checkedIds: string[];
  // Can't be ticked or unticked, but can still be moved
  uncheckableIds?: string[];
  onReorder: (items: SortableCheckListItem[]) => void;
  onCheckedIdsChange: (checkedIds: string[]) => void;
  "aria-label": string;
};

export function SortableCheckList({
  items,
  checkedIds,
  uncheckableIds = [],
  onReorder,
  onCheckedIdsChange,
  "aria-label": ariaLabel,
}: SortableCheckListProps) {
  const { root, dropIndicator } = sortableCheckListVariants();

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ "text/plain": String(key) })),
    onReorder: ({ keys, target }) => {
      const moved = items.filter(({ id }) => keys.has(id));
      const rest = items.filter(({ id }) => !keys.has(id));
      const targetIndex = rest.findIndex(({ id }) => id === target.key);
      const index = target.dropPosition === "after" ? targetIndex + 1 : targetIndex;
      onReorder([...rest.slice(0, index), ...moved, ...rest.slice(index)]);
    },
    renderDropIndicator: (target) => (
      <DropIndicator target={target} className={dropIndicator()} />
    ),
  });

  return (
    <GridList
      aria-label={ariaLabel}
      items={items}
      // NOTE: Rows only re-render when these change, so the ticks stay current
      dependencies={[checkedIds, uncheckableIds]}
      dragAndDropHooks={dragAndDropHooks}
      className={root()}
    >
      {({ id, label }) => {
        const isChecked = checkedIds.includes(id);
        const isUncheckable = uncheckableIds.includes(id);

        const {
          item,
          dragHandle,
          label: labelSlot,
          check,
        } = sortableCheckListVariants({
          checked: isChecked,
          uncheckable: isUncheckable,
        });

        return (
          <GridListItem
            id={id}
            textValue={label}
            // NOTE: Not react-aria's selection, which would drag every ticked row together
            onAction={() => {
              if (isUncheckable) return;
              onCheckedIdsChange(
                isChecked
                  ? checkedIds.filter((checkedId) => checkedId !== id)
                  : [...checkedIds, id]
              );
            }}
            className={item()}
          >
            <AriaButton slot="drag" className={dragHandle()}>
              <GripVertical />
            </AriaButton>
            <Typography truncate className={labelSlot()}>
              {label}
            </Typography>
            <Check aria-hidden className={check()} />
          </GridListItem>
        );
      }}
    </GridList>
  );
}
