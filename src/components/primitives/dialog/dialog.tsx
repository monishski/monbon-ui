"use client";

import type { ComponentProps } from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";

import { IconButton } from "../button";
import { Divider } from "../divider";
import { Row, Stack, type FlexProps } from "../flex";
import { ScrollArea, type ScrollAreaProps } from "../scroll-area";
import { Typography, type TypographyProps } from "../typography";
import { dialogVariants } from "./dialog.variants";

const {
  overlay,
  viewport,
  popup,
  closeButton,
  header,
  title,
  body,
  bodyContent,
  footer,
} = dialogVariants();

export type DialogProps = ComponentProps<typeof BaseDialog.Root>;

export function Dialog({ ...props }: DialogProps) {
  return <BaseDialog.Root {...props} />;
}

export type DialogTriggerProps = ComponentProps<typeof BaseDialog.Trigger>;

export function DialogTrigger({ ...props }: DialogTriggerProps) {
  return <BaseDialog.Trigger {...props} />;
}

export type DialogCloseProps = ComponentProps<typeof BaseDialog.Close>;

export function DialogClose({ ...props }: DialogCloseProps) {
  return <BaseDialog.Close {...props} />;
}

export type DialogContentProps = ComponentProps<typeof BaseDialog.Popup> & {
  showCloseButton?: boolean;
};

export function DialogContent({
  showCloseButton = false,
  className,
  children,
  ...props
}: DialogContentProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className={overlay()} />
      <BaseDialog.Viewport className={viewport()}>
        <BaseDialog.Popup
          data-close-button={showCloseButton || undefined}
          className={(state) =>
            popup({
              className: typeof className === "function" ? className(state) : className,
            })
          }
          {...props}
        >
          {children}
          {/* Last, so the dialog's own controls get the focus first */}
          {showCloseButton && (
            <BaseDialog.Close
              render={<IconButton variant="ghost" aria-label="Close" />}
              className={closeButton()}
            >
              <XIcon />
            </BaseDialog.Close>
          )}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export type DialogHeaderProps = FlexProps;

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <Stack align="start" gap="none" className={header({ className })} {...props} />;
}

export type DialogTitleProps = TypographyProps;

export function DialogTitle({
  as = "h2",
  type = "heading-2",
  className,
  ...props
}: DialogTitleProps) {
  return (
    <BaseDialog.Title
      render={
        <Typography as={as} type={type} className={title({ className })} {...props} />
      }
    />
  );
}

export type DialogDescriptionProps = TypographyProps;

export function DialogDescription({
  as = "p",
  type = "supporting",
  ...props
}: DialogDescriptionProps) {
  return (
    <BaseDialog.Description render={<Typography as={as} type={type} {...props} />} />
  );
}

export type DialogBodyProps = ScrollAreaProps;

// Scrolls when the dialog is taller than the screen, between the header and footer
export function DialogBody({ className, contentClassName, ...props }: DialogBodyProps) {
  return (
    <ScrollArea
      className={(state) =>
        body({
          className: typeof className === "function" ? className(state) : className,
        })
      }
      contentClassName={(state) =>
        bodyContent({
          className:
            typeof contentClassName === "function"
              ? contentClassName(state)
              : contentClassName,
        })
      }
      {...props}
    />
  );
}

export type DialogFooterProps = FlexProps;

export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <>
      <Divider />
      <Row justify="end" className={footer({ className })} {...props} />
    </>
  );
}
