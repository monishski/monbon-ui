import type { ComponentProps, ReactNode } from "react";
import { X } from "lucide-react";

import { getVariantProps } from "../../../utils/tailwind-variants";
import { IconButton } from "../button";
import { Flex, Row } from "../flex";
import { Typography } from "../typography";
import { chipVariants, type ChipVariantProps } from "./chip.variants";

// The X is one size below the chip
const CHIP_SIZES = {
  xs: { textType: "body-sm", gap: "1.5", iconButtonSize: "3xs" },
  sm: { textType: "body-md", gap: "sm", iconButtonSize: "2xs" },
} as const satisfies Record<NonNullable<ChipVariantProps["size"]>, unknown>;

export type ChipProps = ComponentProps<"div"> &
  ChipVariantProps & {
    label: string;
    start?: ReactNode;
    onDismiss?: () => void;
  };

export function Chip({
  label,
  start,
  onDismiss,
  children = label,
  size = "sm",
  className,
  ...props
}: ChipProps) {
  const { variantProps, componentProps } = getVariantProps(
    { size, ...props },
    chipVariants.variantKeys
  );
  const { textType, gap, iconButtonSize } = CHIP_SIZES[size];

  const {
    root,
    start: startSlot,
    label: labelSlot,
    dismiss,
  } = chipVariants(variantProps);

  return (
    <Row
      data-slot="chip"
      inline
      justify="start"
      wrap="nowrap"
      gap={gap}
      className={root({ className })}
      {...componentProps}
    >
      {start && <Flex className={startSlot()}>{start}</Flex>}
      <Typography type={textType} fullWidth={false} truncate className={labelSlot()}>
        {children}
      </Typography>
      {onDismiss && (
        <IconButton
          variant="ghost"
          size={iconButtonSize}
          aria-label={`Remove ${label}`}
          onClick={onDismiss}
          className={dismiss()}
        >
          <X />
        </IconButton>
      )}
    </Row>
  );
}
