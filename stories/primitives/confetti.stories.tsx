import { useRef, type ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PartyPopper } from "lucide-react";

import { Button } from "../../src/components/primitives/button";
import { Confetti, shapeFromText } from "../../src/components/primitives/confetti";
import type { ConfettiRef } from "../../src/components/primitives/confetti";
import { Stack } from "../../src/components/primitives/flex";
import { Surface } from "../../src/components/primitives/surface";
import { Typography } from "../../src/components/primitives/typography";

const meta = {
  title: "Components/Feedback/Confetti",
  component: Confetti,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Confetti>;

export default meta;

type Story = StoryObj<typeof meta>;

function ConfettiCard({
  options,
}: {
  options?: ComponentProps<typeof Confetti>["options"];
}) {
  const confettiRef = useRef<ConfettiRef>(null);

  return (
    <Surface className="relative h-96 w-96 overflow-hidden">
      <Stack gap="lg" className="h-full">
        <PartyPopper strokeWidth={1.25} className="text-success-solid size-16" />
        <Typography type="heading-3">You’re all set</Typography>
        <Button
          variant="secondary"
          className="relative z-10"
          onClick={() => confettiRef.current?.fire()}
        >
          Again
        </Button>
      </Stack>
      <Confetti
        ref={confettiRef}
        options={options}
        className="pointer-events-none absolute inset-0 size-full"
      />
    </Surface>
  );
}

// Bursts across its canvas when it mounts, and again with its ref's fire
export const Default: Story = {
  render: () => <ConfettiCard />,
};

// Emoji in place of confetti, with shapes made by shapeFromText
export const Emoji: Story = {
  render: () => (
    <ConfettiCard
      options={{ shapes: [shapeFromText({ text: "🎈", scalar: 3 })], scalar: 3 }}
    />
  ),
};
