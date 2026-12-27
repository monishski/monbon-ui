import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { getVariantProps } from "../../../utils/tailwind-variants";
import type { LinkVariantsProps } from "./link.variants";
import { linkVariants } from "./link.variants";

type LinkAnchorProps = useRender.ComponentProps<"a"> & LinkVariantsProps;

type LinkButtonProps = useRender.ComponentProps<"button"> & LinkVariantsProps;

// An `a` to go somewhere, or a `button` for an action that looks like a link, each with
// its own element's props. Render the `a` as a router's link with `render`
export type LinkProps =
  ({ as?: "a" } & LinkAnchorProps) | ({ as: "button" } & LinkButtonProps);

function LinkAnchor({ className, render, ...props }: LinkAnchorProps) {
  const { variantProps, componentProps } = getVariantProps(
    props,
    linkVariants.variantKeys
  );

  const element = useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      { className: linkVariants({ ...variantProps, className }) },
      componentProps
    ),
  });

  return element;
}

function LinkButton({ className, render, ...props }: LinkButtonProps) {
  const { variantProps, componentProps } = getVariantProps(
    props,
    linkVariants.variantKeys
  );

  const element = useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">(
      // A button inside a form would submit it otherwise
      { type: "button", className: linkVariants({ ...variantProps, className }) },
      componentProps
    ),
  });

  return element;
}

export function Link(props: LinkProps) {
  // Narrow on props.as before taking it out, so the rest keeps its element's props
  if (props.as === "button") {
    const { as: _as, ...buttonProps } = props;
    return <LinkButton {...buttonProps} />;
  }

  const { as: _as, ...anchorProps } = props;
  return <LinkAnchor {...anchorProps} />;
}
