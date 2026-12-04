import type { Meta, StoryObj } from "@storybook/react-vite";

import { Chip } from "../../src/components/primitives/chip";
import { Row, Stack } from "../../src/components/primitives/flex";
import {
  AvatarSkeleton,
  ChipSkeleton,
  Skeleton,
  TextSkeleton,
} from "../../src/components/primitives/skeleton";
import { Surface } from "../../src/components/primitives/surface";
import { Typography } from "../../src/components/primitives/typography";

const meta = {
  title: "Components/Feedback/Skeleton",
  component: Skeleton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

// NOTE: A plain block, for shapes no semantic skeleton covers
export const Default: Story = {
  render: () => <Skeleton className="rounded-container h-32 w-62" />,
};

export const Subtle: Story = {
  render: () => (
    <Surface
      variant="inset"
      radius="container-inner"
      padding="none"
      className="px-3 py-2"
    >
      <Stack align="start" gap="2xs">
        <TextSkeleton variant="subtle" type="display-3" className="w-40" />
        <TextSkeleton variant="subtle" type="supporting" className="w-48" />
      </Stack>
    </Surface>
  ),
};

// Each line takes its type's line height, but only its font size is drawn
export const Text_: Story = {
  name: "Text",
  render: () => (
    <Row gap="xl" align="start">
      <Stack align="start" gap="2xs">
        <TextSkeleton type="display-3" className="w-40" />
        <TextSkeleton type="supporting" className="w-48" />
        <TextSkeleton type="supporting" className="w-24" />
      </Stack>
      <Stack align="start" gap="2xs">
        <Typography as="h3" type="display-3" family="number">
          −£74,581.24
        </Typography>
        <Typography type="supporting">£77,632.63 out · £3,051.39 in</Typography>
        <Typography type="supporting">2622 transactions</Typography>
      </Stack>
    </Row>
  ),
};

export const Avatar: Story = {
  render: () => (
    <Row gap="sm">
      <AvatarSkeleton size="md" />
      <Stack align="start" gap="none">
        <TextSkeleton type="body-md" className="w-32" />
        <TextSkeleton type="supporting" className="w-20" />
      </Stack>
    </Row>
  ),
};

// Holds a chip's place while its value loads
export const Chip_: Story = {
  name: "Chip",
  render: () => (
    <Row gap="1.5">
      <Chip variant="secondary" label="Groceries" onDismiss={() => {}} />
      <ChipSkeleton className="w-24" />
      <ChipSkeleton size="xs" className="w-20" />
    </Row>
  ),
};
