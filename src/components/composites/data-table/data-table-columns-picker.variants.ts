import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const dataTableColumnsPickerVariants = tv({
  slots: {
    // NOTE: A field like the filters', with a chevron that turns while open, as in Select
    trigger: [
      "flex shrink-0 cursor-pointer items-center gap-1.5",
      "h-element-md rounded-element-md pr-1.5 pl-3",
      "typography-body-md text-default-text-contrast",
      "bg-panel border-default-line border bg-clip-padding shadow-xs select-none",
      "transition-all duration-150 ease-in-out outline-none",
      "[&>svg]:size-4.5 [&>svg]:shrink-0 [&>svg]:stroke-[1.5]",
      "focus-visible:border-accent-border focus-visible:ring-accent-bg focus-visible:ring-focus",
      "data-[popup-open]:border-accent-border data-[popup-open]:ring-accent-bg data-[popup-open]:ring-focus",
    ],
    triggerIconButton: "in-data-[popup-open]:bg-default-bg-hover",
    triggerIcon: "transition-transform duration-200 in-data-[popup-open]:rotate-180",
    popup: "w-48 min-w-0 p-0",
    list: "p-1",
    footer: "border-default-line h-element-md border-t pr-1 pl-3",
  },
});

export type DataTableColumnsPickerVariantsProps = VariantProps<
  typeof dataTableColumnsPickerVariants
>;
