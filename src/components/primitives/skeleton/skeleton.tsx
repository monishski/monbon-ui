import type { ComponentProps } from "react";

import { getVariantProps } from "../../../utils/tailwind-variants";
import {
  avatarSkeletonVariants,
  skeletonVariants,
  textSkeletonVariants,
  type AvatarSkeletonVariantProps,
  type SkeletonVariantProps,
  type TextSkeletonVariantProps,
} from "./skeleton.variants";

export type SkeletonProps = ComponentProps<"div"> & SkeletonVariantProps;

export function Skeleton({ className, ...props }: SkeletonProps) {
  const { variantProps, componentProps } = getVariantProps(
    props,
    skeletonVariants.variantKeys
  );

  return (
    <div
      data-slot="skeleton"
      className={skeletonVariants({ ...variantProps, className })}
      {...componentProps}
    />
  );
}

export type TextSkeletonProps = SkeletonProps & TextSkeletonVariantProps;

export function TextSkeleton({ className, ...props }: TextSkeletonProps) {
  const { variantProps, componentProps } = getVariantProps(
    props,
    textSkeletonVariants.variantKeys
  );

  return (
    <Skeleton
      className={textSkeletonVariants({ ...variantProps, className })}
      {...componentProps}
    />
  );
}

export type AvatarSkeletonProps = SkeletonProps & AvatarSkeletonVariantProps;

export function AvatarSkeleton({ className, ...props }: AvatarSkeletonProps) {
  const { variantProps, componentProps } = getVariantProps(
    props,
    avatarSkeletonVariants.variantKeys
  );

  return (
    <Skeleton
      className={avatarSkeletonVariants({ ...variantProps, className })}
      {...componentProps}
    />
  );
}
