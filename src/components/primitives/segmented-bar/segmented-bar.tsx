import type { ComponentProps, ReactNode } from "react";

import { Row } from "../flex";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip";
import {
  segmentedBarSegmentVariants,
  segmentedBarVariants,
  type SegmentedBarSegmentVariantProps,
} from "./segmented-bar.variants";

const CHART_COLORS = [
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
  "chart-6",
] as const;

export type SegmentedBarSegmentProps = SegmentedBarSegmentVariantProps & {
  value: number;
  tooltipContent?: ReactNode;
  onClick?: () => void;
};

function SegmentedBarSegment({
  value,
  color,
  muted,
  tooltipContent,
  onClick,
}: SegmentedBarSegmentProps) {
  const segmentProps = {
    className: segmentedBarSegmentVariants({ color, muted }),
    style: { flexGrow: value },
  };

  const segment = onClick ? (
    <button type="button" tabIndex={-1} onClick={onClick} {...segmentProps} />
  ) : (
    <span {...segmentProps} />
  );

  if (tooltipContent == null) return segment;

  return (
    <Tooltip>
      <TooltipTrigger delay={0} render={segment} />
      <TooltipContent>{tooltipContent}</TooltipContent>
    </Tooltip>
  );
}

export type SegmentedBarProps = Omit<ComponentProps<"div">, "children"> & {
  segments: SegmentedBarSegmentProps[];
};

export function SegmentedBar({ segments, className, ...props }: SegmentedBarProps) {
  return (
    <Row
      data-slot="segmented-bar"
      align="stretch"
      justify="start"
      gap="2xs"
      fullWidth
      className={segmentedBarVariants({ className })}
      {...props}
    >
      {segments.map((segment, index) => (
        <SegmentedBarSegment
          key={index}
          {...segment}
          color={segment.color ?? CHART_COLORS.at(index) ?? "default"}
        />
      ))}
    </Row>
  );
}
