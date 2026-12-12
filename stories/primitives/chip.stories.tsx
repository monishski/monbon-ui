import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Store } from "lucide-react";
import { fn } from "storybook/test";

import { Avatar } from "../../src/components/primitives/avatar";
import { Chip, chipVariants } from "../../src/components/primitives/chip";
import type { ChipVariantProps } from "../../src/components/primitives/chip";
import { Row } from "../../src/components/primitives/flex";
import { getLogo } from "../utils/images";
import { getVariantArgTypes } from "../utils/storybook";

const variantArgTypes = getVariantArgTypes<ChipVariantProps>({
  variants: chipVariants.variants,
  defaultVariants: chipVariants.defaultVariants,
  descriptions: {
    variant: "Chip variant",
    size: "Chip size, with its X one size below",
  },
});

const meta = {
  title: "Components/Content/Chip",
  component: Chip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    label: "£20 – £50",
    onDismiss: fn(),
  },
  argTypes: {
    label: { control: "text", description: "The value, which also names the X" },
    children: {
      control: false,
      description: "In place of the label, e.g. in another font",
    },
    start: { control: false, description: "Before the value, e.g. an avatar" },
    ...variantArgTypes,
    onDismiss: {
      control: false,
      description: "Called when the X is pressed; without it there is no X",
    },
  },
} satisfies Meta<typeof Chip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ...chipVariants.defaultVariants,
  },
};

export const Variants: Story = {
  render: (args) => (
    <Row gap="sm" className="p-4">
      <Chip {...args} variant="outline" />
      <Chip {...args} variant="secondary" />
    </Row>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Row gap="sm" className="p-4">
      <Chip {...args} size="xs" />
      <Chip {...args} size="sm" />
    </Row>
  ),
};

export const Start: Story = {
  args: {
    label: "Corner Shop",
    start: (
      <Avatar
        size="2xs"
        src={getLogo({ color: "#30a46c", shape: "square" })}
        alt=""
        fallback={<Store />}
      />
    ),
  },
};

export const NoDismiss: Story = {
  args: {
    label: "Groceries",
    variant: "secondary",
    size: "xs",
    onDismiss: undefined,
  },
};

export const Truncated: Story = {
  args: {
    label: "Transfers to savings, pensions and investments",
    className: "max-w-48",
  },
};

export const Dismiss: Story = {
  render: function Render() {
    const [filters, setFilters] = useState(["£20 – £50", "Groceries", "Corner Shop"]);

    return (
      <Row wrap="wrap" justify="start" gap="xs" className="p-4">
        {filters.map((filter) => (
          <Chip
            key={filter}
            label={filter}
            onDismiss={() => {
              setFilters((current) => current.filter((value) => value !== filter));
            }}
          />
        ))}
      </Row>
    );
  },
};
