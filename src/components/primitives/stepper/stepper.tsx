"use client";

import { createContext, useContext } from "react";
import type { ComponentProps, ReactNode } from "react";
import { CircleCheckIcon, CircleIcon, CircleXIcon } from "lucide-react";

import { Divider } from "../divider";
import { Stack } from "../flex";
import { Spinner } from "../spinner";
import { StatusDot } from "../status-dot";
import { Typography } from "../typography";
import {
  stepperVariants,
  stepVariants,
  type StepperVariantProps,
  type StepVariantProps,
} from "./stepper.variants";

const StepperContext = createContext<StepperVariantProps["variant"]>(
  stepperVariants.defaultVariants.variant
);

const STATUS_PROPS = {
  upcoming: {
    icon: <CircleIcon aria-label="Not started" />,
    titleColor: "muted",
    titleWeight: "normal",
    descriptionColor: "muted",
  },
  current: {
    icon: <Spinner aria-label="In progress" />,
    titleColor: "default",
    titleWeight: "medium",
    descriptionColor: "muted",
  },
  complete: {
    icon: <CircleCheckIcon aria-label="Complete" />,
    titleColor: "default",
    titleWeight: "medium",
    descriptionColor: "muted",
  },
  error: {
    icon: <CircleXIcon aria-label="Failed" />,
    titleColor: "default",
    titleWeight: "medium",
    descriptionColor: "error",
  },
} as const satisfies Record<keyof typeof stepVariants.variants.status, object>;

export type StepperProps = ComponentProps<"ol"> & StepperVariantProps;

export function Stepper({ variant = "icon", className, ...props }: StepperProps) {
  return (
    <StepperContext value={variant}>
      <ol className={stepperVariants({ variant, className })} {...props} />
    </StepperContext>
  );
}

export type StepProps = Omit<ComponentProps<"li">, "title" | "children"> &
  StepVariantProps & {
    title: ReactNode;
    description?: ReactNode;
    // On the right, level with the title, such as a time or a count
    end?: ReactNode;
  };

export function Step({
  title,
  description,
  end,
  status = "upcoming",
  className,
  ...props
}: StepProps) {
  const step = useContext(StepperContext);

  const { icon, titleColor, titleWeight, descriptionColor } = STATUS_PROPS[status];

  const { root, rail, marker, line, content, end: endSlot } = stepVariants({ status });

  const isDot = step === "dot";

  return (
    <li
      aria-current={status === "current" ? "step" : undefined}
      className={root({ className })}
      {...props}
    >
      <Stack justify="start" gap="xs" className={rail()}>
        <Stack as="span" className={marker()}>
          {isDot ? <StatusDot color="accent" size="xs" /> : icon}
        </Stack>
        <Divider orientation="vertical" aria-hidden className={line()} />
      </Stack>

      <Stack align="start" justify="start" gap="none" className={content()}>
        <Typography
          color={isDot ? "default" : titleColor}
          weight={isDot ? "medium" : titleWeight}
        >
          {title}
        </Typography>
        {description != null && (
          <Typography type="supporting" color={descriptionColor}>
            {description}
          </Typography>
        )}
      </Stack>

      {end != null && (
        <Stack as="span" align="end" className={endSlot()}>
          {end}
        </Stack>
      )}
    </li>
  );
}
