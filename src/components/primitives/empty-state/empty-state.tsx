import type { ComponentProps, ReactNode } from "react";
import { Boxes, TriangleAlert } from "lucide-react";

import { Stack } from "../flex";
import { Icon } from "../icon";
import { Surface } from "../surface";
import { Typography } from "../typography";
import { emptyStateVariants, type EmptyStateVariantProps } from "./empty-state.variants";

const SIZE_PROPS = {
  md: { gap: "sm", iconSize: "3xl", messageType: "body-md" },
  lg: { gap: "md", iconSize: "6xl", messageType: "body-lg" },
} as const satisfies Record<keyof typeof emptyStateVariants.variants.size, object>;

const VARIANT_PROPS = {
  placeholder: { icon: <Boxes />, iconColor: "muted", messageColor: "muted" },
  error: {
    icon: <TriangleAlert />,
    iconColor: "error",
    messageColor: "error",
  },
} as const satisfies Record<keyof typeof emptyStateVariants.variants.variant, object>;

export type EmptyStateProps = Omit<ComponentProps<"div">, "children"> &
  EmptyStateVariantProps & {
    icon?: ReactNode;
    message: ReactNode;
    action?: ReactNode;
  };

export function EmptyState({
  icon,
  message,
  action,
  variant = "placeholder",
  size = "md",
  className,
  ...props
}: EmptyStateProps) {
  const { gap, iconSize, messageType } = SIZE_PROPS[size];
  const { icon: defaultIcon, iconColor, messageColor } = VARIANT_PROPS[variant];
  const { root, media } = emptyStateVariants({ variant, size });

  return (
    <Surface
      data-slot="empty-state"
      variant={variant}
      radius="container-inner"
      className={root({ className })}
      {...props}
    >
      <Stack gap={gap} fullHeight>
        <Icon size={iconSize} color={iconColor} className={media()}>
          {icon ?? defaultIcon}
        </Icon>
        <Typography type={messageType} color={messageColor} align="center" maxLines={2}>
          {message}
        </Typography>
        {action}
      </Stack>
    </Surface>
  );
}
