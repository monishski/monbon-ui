import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const checkboxVariants = tv({
  slots: {
    root: [
      "size-element-3xs relative inline-flex shrink-0 cursor-pointer items-center justify-center",
      "rounded-element-3xs border-default-border overflow-hidden border outline-none select-none",
      "transition-colors duration-200 ease-out",
      // NOTE: The fill grows from the middle when ticked
      "before:bg-accent-solid before:pointer-events-none before:absolute before:inset-0 before:scale-70 before:opacity-0",
      "before:transition-[scale,opacity] before:duration-200 before:ease-out",
      "data-checked:border-accent-solid data-checked:text-accent-contrast data-checked:before:scale-100 data-checked:before:opacity-100",
      "data-indeterminate:border-accent-solid data-indeterminate:text-accent-contrast data-indeterminate:before:scale-100 data-indeterminate:before:opacity-100",
      "data-disabled:cursor-not-allowed data-disabled:opacity-50",
      "focus-visible:border-accent-border focus-visible:ring-accent-bg focus-visible:ring-focus",
      "aria-[invalid=true]:border-error-border aria-[invalid=true]:ring-error-bg aria-[invalid=true]:ring-focus",
      "aria-[invalid=true]:before:bg-error-solid aria-[invalid=true]:text-error-contrast",
      "aria-[invalid=true]:data-checked:border-error-solid aria-[invalid=true]:data-indeterminate:border-error-solid",
      "motion-reduce:transition-none motion-reduce:before:transition-none",
    ],
    // NOTE: Above the fill, with the tick and minus stacked in one cell
    indicator: "relative grid size-3 *:col-start-1 *:row-start-1 *:size-full",
    // NOTE: 23 is a little over the path's length, so the tick draws in from its short end
    check: [
      "stroke-2 [&_path]:[stroke-dasharray:23] [&_path]:[stroke-dashoffset:-23]",
      "[&_path]:transition-[stroke-dashoffset] [&_path]:duration-150 [&_path]:ease-linear",
      "in-data-checked:[&_path]:[stroke-dashoffset:0]",
      "in-data-indeterminate:invisible",
      "motion-reduce:[&_path]:transition-none",
    ],
    minus: [
      "stroke-2 opacity-0 transition-opacity duration-200",
      "in-data-indeterminate:opacity-100",
      "motion-reduce:transition-none",
    ],
  },
});

export type CheckboxVariantsProps = VariantProps<typeof checkboxVariants>;
