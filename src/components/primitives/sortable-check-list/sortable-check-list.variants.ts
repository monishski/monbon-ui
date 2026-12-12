import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const sortableCheckListVariants = tv({
  slots: {
    root: "flex w-full flex-col gap-0.5 outline-none",
    item: [
      "flex w-full cursor-default items-center gap-2 text-left",
      "rounded-element-sm border border-transparent px-2 py-1.5",
      "typography-body-md text-default-text-contrast",
      "transition-[background-color,opacity] duration-150 ease-in-out",
      "data-dragging:opacity-50",
      // NOTE: Inset, so the ring doesn't spill onto the rows either side
      "data-focus-visible:border-accent-border data-focus-visible:ring-accent-bg data-focus-visible:ring-focus outline-none data-focus-visible:ring-inset",
    ],
    dragHandle: [
      "flex shrink-0 cursor-grab items-center",
      "rounded-element-3xs text-default-text-placeholder outline-none",
      "[&_svg]:size-4 [&_svg]:stroke-[1.5]",
      // NOTE: Takes back the pointer events react-aria turns off, to show the grab cursor
      "[&_svg]:pointer-events-auto",
      "data-focus-visible:ring-accent-bg data-focus-visible:ring-focus",
    ],
    label: "min-w-0 flex-1",
    // NOTE: On the right, as in Select, so it doesn't crowd the drag handle
    check: "size-4 shrink-0",
    // NOTE: Takes up one gap, so the rows don't move apart mid-drag and the line sits mid-gap
    dropIndicator: "outline-default-border -my-px data-drop-target:outline-1",
  },
  variants: {
    checked: {
      false: { check: "invisible" },
    },
    // NOTE: No hover as a click does nothing, but the drag handle isn't dimmed since the row can still move
    uncheckable: {
      false: { item: "data-hovered:bg-default-bg" },
      true: { label: "opacity-50", check: "opacity-50" },
    },
  },
});

export type SortableCheckListVariantsProps = VariantProps<
  typeof sortableCheckListVariants
>;
