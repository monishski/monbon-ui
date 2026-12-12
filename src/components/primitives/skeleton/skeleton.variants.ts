import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";
import { avatarVariants } from "../avatar/avatar.variants";
import { typographyVariants } from "../typography/typography.variants";

export const skeletonVariants = tv({
  base: ["rounded-element-sm animate-pulse"],
  variants: {
    variant: {
      default: "bg-default-bg",
      subtle: "bg-default-bg-subtle", // For skeletons sitting on bg-default-bg
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type SkeletonVariantProps = VariantProps<typeof skeletonVariants>;

// NOTE: as tall as its font size, with the rest of the line height as margin
export const textSkeletonVariants = tv({
  base: "my-[calc((1lh_-_1em)/2)] h-[1em]",
  variants: {
    type: typographyVariants.variants.type,
  },
  defaultVariants: {
    type: "body-md",
  },
});

export type TextSkeletonVariantProps = VariantProps<typeof textSkeletonVariants>;

export const avatarSkeletonVariants = tv({
  base: "shrink-0 rounded-full",
  variants: {
    size: avatarVariants.variants.size,
  },
  defaultVariants: {
    size: "md",
  },
});

export type AvatarSkeletonVariantProps = VariantProps<typeof avatarSkeletonVariants>;

// NOTE: A chip's size and radius, with a width that follows the value it stands in for
export const chipSkeletonVariants = tv({
  base: "shrink-0",
  variants: {
    size: {
      xs: "h-element-xs rounded-element-xs",
      sm: "h-element-sm rounded-element-sm",
    },
  },
  defaultVariants: {
    size: "sm",
  },
});

export type ChipSkeletonVariantProps = VariantProps<typeof chipSkeletonVariants>;
