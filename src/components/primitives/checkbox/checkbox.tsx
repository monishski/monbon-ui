"use client";

import type { ComponentProps } from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";

import { checkboxVariants } from "./checkbox.variants";

export type CheckboxProps = ComponentProps<typeof BaseCheckbox.Root>;

export function Checkbox({ className, ...props }: CheckboxProps) {
  const { root, indicator, check, minus } = checkboxVariants();

  return (
    <BaseCheckbox.Root
      data-slot="checkbox"
      className={(state) =>
        root({
          className: typeof className === "function" ? className(state) : className,
        })
      }
      {...props}
    >
      {/* NOTE: Always mounted, so the tick can animate and the box doesn't shift */}
      <BaseCheckbox.Indicator keepMounted className={indicator()}>
        <Check className={check()} />
        <Minus className={minus()} />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}
