import { forwardRef } from "react";

import type { PolymorphicProps } from "../../../types/utils";
import { getVariantProps } from "../../../utils/tailwind-variants";
import { typographyVariants, type TypographyVariantsProps } from "./typography.variants";

// A span unless `as` gives it a meaning, like a heading or a paragraph
export type TypographyProps = PolymorphicProps<
  "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
> &
  TypographyVariantsProps;

export const Typography = forwardRef<
  HTMLSpanElement & HTMLParagraphElement & HTMLHeadingElement,
  TypographyProps
>(({ children, className, as = "span", truncate, maxLines, wrap, ...props }, ref) => {
  const { variantProps, componentProps } = getVariantProps(
    props,
    typographyVariants.variantKeys
  );

  const Component = as;

  return (
    <Component
      ref={ref}
      data-slot="typography"
      className={typographyVariants({
        ...variantProps,
        // maxLines wins over truncate when both are set
        truncate: maxLines ? undefined : truncate,
        // truncate needs nowrap; the default text-wrap would win otherwise
        wrap: truncate && !maxLines ? "nowrap" : wrap,
        maxLines,
        className,
      })}
      {...componentProps}
    >
      {children}
    </Component>
  );
});

Typography.displayName = "Typography";
