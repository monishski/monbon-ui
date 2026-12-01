import type { ComponentProps } from "react";

import { getVariantProps } from "../../../utils/tailwind-variants";
import { iconVariants, type IconVariantProps } from "./icon.variants";

export type IconProps = ComponentProps<"span"> &
  IconVariantProps & {
    label?: string; // NOTE: Names the icon for screen readers
  };

export function Icon({ label, className, ...props }: IconProps) {
  const { variantProps, componentProps } = getVariantProps(
    props,
    iconVariants.variantKeys
  );

  return (
    <span
      data-slot="icon"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={iconVariants({ ...variantProps, className })}
      {...componentProps}
    />
  );
}
