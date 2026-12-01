import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { SegmentedBar } from "../../src/components/primitives/segmented-bar";

const meta = {
  title: "Components/Content/SegmentedBar",
  component: SegmentedBar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    segments: [{ value: 1250 }, { value: 412.3 }, { value: 268.9 }],
  },
  argTypes: {
    segments: {
      control: "object",
      description:
        "Each segment's value, and optionally its colour (the chart colours in order by default), muted, tooltipContent and onClick",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SegmentedBar>;

export default meta;

type Story = StoryObj<typeof meta>;

const categories = [
  { id: "bills", name: "Bills", amount: 1250 },
  { id: "groceries", name: "Groceries", amount: 412.3 },
  { id: "eating-out", name: "Eating out", amount: 268.9 },
  { id: "transport", name: "Transport", amount: 154.2 },
  { id: "shopping", name: "Shopping", amount: 131.75 },
  { id: "entertainment", name: "Entertainment", amount: 64 },
];

export const Default: Story = {};

// The rest of a series past its top few, in the default colour
export const Remainder: Story = {
  args: {
    segments: [
      ...categories.map(({ amount }) => ({ value: amount })),
      { value: 96.59, color: "default" },
    ],
  },
};

// The tooltips name each segment, so the bar is hidden from assistive tech;
// a list or legend beside it should carry the same values
export const Tooltips: Story = {
  args: {
    "aria-hidden": true,
    segments: categories.map(({ name, amount }) => ({
      value: amount,
      tooltipContent: `${name} · £${amount.toFixed(2)}`,
    })),
  },
};

export const Selectable: Story = {
  render: function Render() {
    const [selectedIds, setSelectedIds] = useState<string[]>(["groceries"]);
    const hasSelection = selectedIds.length > 0;

    return (
      <SegmentedBar
        aria-hidden
        segments={categories.map(({ id, amount }) => {
          const isSelected = selectedIds.includes(id);

          return {
            value: amount,
            muted: hasSelection && !isSelected,
            onClick: () => {
              setSelectedIds((current) =>
                isSelected
                  ? current.filter((selectedId) => selectedId !== id)
                  : [...current, id]
              );
            },
          };
        })}
      />
    );
  },
};
