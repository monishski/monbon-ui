import type { Meta, StoryObj } from "@storybook/react-vite";

import { Row } from "../../src/components/primitives/flex";
import { StatusDot, statusDotVariants } from "../../src/components/primitives/status-dot";
import type { StatusDotVariantProps } from "../../src/components/primitives/status-dot";
import { getVariantArgTypes } from "../utils/storybook";

const variantArgTypes = getVariantArgTypes<StatusDotVariantProps>({
  variants: statusDotVariants.variants,
  defaultVariants: statusDotVariants.defaultVariants,
  descriptions: {
    color: "Dot color: a status, or a chart series",
    size: "Dot size",
  },
});

const meta = {
  title: "Components/Feedback/StatusDot",
  component: StatusDot,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    ...variantArgTypes,
  },
} satisfies Meta<typeof StatusDot>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ...statusDotVariants.defaultVariants,
  },
};

export const Colors: Story = {
  render: () => (
    <Row gap="lg" className="p-4">
      <StatusDot color="positive" />
      <StatusDot color="neutral" />
      <StatusDot color="negative" />
      <StatusDot color="accent" />
      <StatusDot color="default" />
    </Row>
  ),
};

export const ChartColors: Story = {
  render: () => (
    <Row gap="lg" className="p-4">
      <StatusDot color="chart-1" />
      <StatusDot color="chart-2" />
      <StatusDot color="chart-3" />
      <StatusDot color="chart-4" />
      <StatusDot color="chart-5" />
      <StatusDot color="chart-6" />
    </Row>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Row align="end" gap="lg" className="p-4">
      <StatusDot size="xs" />
      <StatusDot size="sm" />
      <StatusDot size="md" />
      <StatusDot size="lg" />
    </Row>
  ),
};
