import type { ComponentProps, ReactNode } from "react";
import { Boxes, ServerCrash } from "lucide-react";

import { Stack } from "../flex";
import { Surface } from "../surface";
import { Typography } from "../typography";
import { emptyStateVariants, type EmptyStateVariantProps } from "./empty-state.variants";

const DEFAULT_ICONS = {
  plain: <Boxes />,
  outline: <Boxes />,
  error: <ServerCrash />,
} as const satisfies Record<keyof typeof emptyStateVariants.variants.variant, ReactNode>;

export type EmptyStateProps = Omit<ComponentProps<"div">, "children"> &
  EmptyStateVariantProps & {
    icon?: ReactNode;
    message: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
  };

export function EmptyState({
  icon,
  message,
  description,
  action,
  variant = "outline",
  size = "md",
  className,
  ...props
}: EmptyStateProps) {
  const { root, content, media, glyph, text, caption } = emptyStateVariants({
    variant,
    size,
  });

  return (
    <Surface
      data-slot="empty-state"
      variant={variant}
      className={root({ className })}
      {...props}
    >
      <Stack fullHeight className={content()}>
        <Stack className={media()}>
          {/* TODO: icon should be wrapped in 'Icon' */}
          <span aria-hidden className={glyph()}>
            {icon ?? DEFAULT_ICONS[variant]}
          </span>
          <Stack gap="xs">
            <Typography
              color="inherit"
              align="center"
              wrap="balance"
              maxLines={2}
              className={text()}
            >
              {message}
            </Typography>
            {description && (
              <Typography
                color="inherit"
                align="center"
                wrap="balance"
                className={caption()}
              >
                {description}
              </Typography>
            )}
          </Stack>
        </Stack>
        {action}
      </Stack>
    </Surface>
  );
}
