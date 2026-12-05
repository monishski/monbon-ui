import type { Meta, StoryObj } from "@storybook/react-vite";

import { Stack } from "../../src/components/primitives/flex";
import { DateCell, NumericCell, TextCell } from "../../src/components/primitives/table";
import { typographyVariants } from "../../src/components/primitives/typography";

const meta = {
  title: "Components/Table/Cells",
  component: TextCell,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    children: "Flat white with Sam, and a pastry for the train home",
  },
  argTypes: {
    children: { control: "text", description: "The text, cut short at the cell's edge" },
    color: {
      control: "select",
      options: Object.keys(typographyVariants.variants.color),
      description: "Typography's colours",
    },
  },
} satisfies Meta<typeof TextCell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TextCell_: Story = {
  name: "TextCell",
  render: (args) => (
    <Stack className="w-48">
      <TextCell {...args} />
    </Stack>
  ),
};

export const NumericCell_: Story = {
  name: "NumericCell",
  render: () => <NumericCell>−£28.60</NumericCell>,
};

export const DateCell_: Story = {
  name: "DateCell",
  render: () => <DateCell date="2026-12-02T08:14:00Z" />,
};
