import type { ComponentProps } from "react";

import { getVariantProps } from "../../../utils/tailwind-variants";
import { iconVariants, type IconVariantProps } from "./icon.variants";

type IconSpanProps = ComponentProps<"span"> &
  IconVariantProps & {
    label?: string; // NOTE: Names the icon for screen readers
  };

type IconAsButtonProps = ComponentProps<"button"> &
  IconVariantProps & {
    label: string; // NOTE: A button needs a name, and the icon has none
  };

// A span by default, or a button for an icon that's pressed, each with its own
// element's props
export type IconProps =
  ({ as?: "span" } & IconSpanProps) | ({ as: "button" } & IconAsButtonProps);

function IconSpan({ label, className, ...props }: IconSpanProps) {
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

function IconAsButton({ label, className, ...props }: IconAsButtonProps) {
  const { variantProps, componentProps } = getVariantProps(
    props,
    iconVariants.variantKeys
  );

  return (
    <button
      data-slot="icon"
      // A button inside a form would submit it otherwise
      type="button"
      aria-label={label}
      className={iconVariants({ ...variantProps, className })}
      {...componentProps}
    />
  );
}

export function Icon(props: IconProps) {
  // Narrow on props.as before taking it out, so the rest keeps its element's props
  if (props.as === "button") {
    const { as: _as, ...buttonProps } = props;
    return <IconAsButton {...buttonProps} />;
  }

  const { as: _as, ...spanProps } = props;
  return <IconSpan {...spanProps} />;
}
