import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import { Button } from "../../src/components/primitives/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../src/components/primitives/dialog";
import { Stack } from "../../src/components/primitives/flex";
import { Step, Stepper } from "../../src/components/primitives/stepper";
import { Typography } from "../../src/components/primitives/typography";

function ControlledDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setIsOpen(true)}>
        Sync
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent showCloseButton>
          <DialogBody>
            <Stack align="stretch" gap="lg">
              <Stack gap="none">
                <DialogTitle type="heading-1" align="center">
                  You’re up to date
                </DialogTitle>
                <DialogDescription align="center">
                  Your new transactions are in
                </DialogDescription>
              </Stack>
              <Stepper>
                <Step
                  status="complete"
                  title="Access approved"
                  description="You can put your phone away"
                />
                <Step
                  status="complete"
                  title="14 new transactions"
                  description="2 new merchants · 1 new category"
                />
              </Stepper>
            </Stack>
          </DialogBody>
          <DialogFooter>
            <Button fullWidth onClick={() => setIsOpen(false)}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

const meta = {
  title: "Components/Overlay/Dialog",
  component: Dialog,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  // Opens it for the test and the snapshot. Docs pages don't run it
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole("button"));
    await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
  },
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Delete category</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete “Coffee”?</DialogTitle>
          <DialogDescription color="muted">
            Its 42 transactions go back to the category Monzo gave them.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Delete</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

// Without a header, for centred content such as this
export const Controlled: Story = {
  render: () => <ControlledDialog />,
};

export const CloseButton: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Keyboard shortcuts
      </DialogTrigger>
      <DialogContent showCloseButton>
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Typography as="p">
            Press / to search your transactions from any page.
          </Typography>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
};

export const Scrolling: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Privacy policy</DialogTrigger>
      <DialogContent showCloseButton>
        <DialogHeader>
          <DialogTitle>Privacy policy</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Stack align="stretch" gap="lg">
            {Array.from({ length: 12 }, (_, index) => (
              <Typography key={index} as="p">
                {index + 1}. We copy your account and settled transactions from Monzo so
                the dashboard can show them by date, merchant and category. Nobody else
                can see them, and you can delete them at any time.
              </Typography>
            ))}
          </Stack>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button />}>Got it</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
