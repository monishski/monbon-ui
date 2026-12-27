import type { Meta, StoryObj } from "@storybook/react-vite";

import { Row } from "../../src/components/primitives/flex";
import {
  Spinner,
  spinnerVariants,
  type SpinnerVariantProps,
} from "../../src/components/primitives/spinner";
import { getVariantArgTypes } from "../utils/storybook";

const variantArgTypes = getVariantArgTypes<SpinnerVariantProps>({
  variants: spinnerVariants.variants,
  defaultVariants: spinnerVariants.defaultVariants,
  descriptions: {
    size: "Spinner size",
    color:
      "default for most places, muted next to secondary text, accent for something the user is waiting on",
  },
});

const meta = {
  title: "Components/Feedback/Spinner",
  component: Spinner,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    ...variantArgTypes,
  },
} satisfies Meta<typeof Spinner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    return <Spinner {...args} />;
  },
  args: spinnerVariants.defaultVariants,
};

export const Sizes: Story = {
  render: () => (
    <Row gap="lg" className="p-4">
      <Spinner size="xs" />
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
      <Spinner size="2xl" />
    </Row>
  ),
};

export const Colors: Story = {
  render: () => (
    <Row gap="lg" className="p-4">
      <Spinner color="default" size="xl" />
      <Spinner color="muted" size="xl" />
      <Spinner color="accent" size="xl" />
    </Row>
  ),
};
