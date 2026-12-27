import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const linkVariants = tv({
  base: [
    "relative inline-flex w-fit shrink-0 cursor-pointer items-center gap-1",
    "rounded-element-xs outline-none",
    "text-default-text-contrast",
    // Drawn under the whole link, so it runs under an icon too, which text-decoration skips
    "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-current after:opacity-0 hover:after:opacity-100",
    "focus-visible:ring-accent-bg focus-visible:ring-focus",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:stroke-2",
  ],
  variants: {
    size: {
      xs: "typography-body-xs [&_svg]:size-3",
      sm: "typography-body-sm [&_svg]:size-3.5",
      md: "typography-body-md [&_svg]:size-4",
      lg: "typography-body-lg [&_svg]:size-4.5",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export type LinkVariantsProps = VariantProps<typeof linkVariants>;
