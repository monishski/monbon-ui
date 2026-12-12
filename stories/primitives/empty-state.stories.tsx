import type { Meta, StoryObj } from "@storybook/react-vite";
import { PackageSearch } from "lucide-react";

import { Button } from "../../src/components/primitives/button";
import {
  EmptyState,
  emptyStateVariants,
} from "../../src/components/primitives/empty-state";
import type { EmptyStateVariantProps } from "../../src/components/primitives/empty-state";
import { Row } from "../../src/components/primitives/flex";
import { getVariantArgTypes } from "../utils/storybook";

const variantArgTypes = getVariantArgTypes<EmptyStateVariantProps>({
  variants: emptyStateVariants.variants,
  defaultVariants: emptyStateVariants.defaultVariants,
  descriptions: {
    variant: "Empty or failed to load, which sets the colours and the default icon",
    size: "md for a card, lg for a larger area such as a table's body",
  },
});

const meta = {
  title: "Components/Feedback/EmptyState",
  component: EmptyState,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  args: {
    message: "No transactions in this view",
    className: "h-60",
  },
  argTypes: {
    icon: { control: false, description: "In place of the variant's own icon" },
    message: { control: "text", description: "Clamped at two lines" },
    action: {
      control: false,
      description: "A Button below the message, sm at md and md at lg",
    },
    ...variantArgTypes,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Error: Story = {
  args: {
    variant: "error",
    message: "Couldn’t load transactions",
    action: (
      <Button variant="outline" size="sm">
        Try again
      </Button>
    ),
  },
};

export const Icon: Story = {
  args: {
    icon: <PackageSearch />,
    message: "No transactions match “coffee”",
    action: (
      <Button variant="outline" size="sm">
        Clear search
      </Button>
    ),
  },
};

export const Sizes: Story = {
  render: (args) => (
    <Row align="stretch" gap="lg">
      <EmptyState
        {...args}
        size="md"
        className="h-80 min-w-0 flex-1"
        action={
          <Button variant="outline" size="sm">
            Clear search
          </Button>
        }
      />
      <EmptyState
        {...args}
        size="lg"
        className="h-80 min-w-0 flex-1"
        action={
          <Button variant="outline" size="md">
            Clear search
          </Button>
        }
      />
    </Row>
  ),
};
