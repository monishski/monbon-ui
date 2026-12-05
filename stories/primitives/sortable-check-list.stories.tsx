import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { Stack } from "../../src/components/primitives/flex";
import { SortableCheckList } from "../../src/components/primitives/sortable-check-list";

const meta = {
  title: "Components/Form/SortableCheckList",
  component: SortableCheckList,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof SortableCheckList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [],
    checkedIds: [],
    onReorder: () => {},
    onCheckedIdsChange: () => {},
    "aria-label": "Columns",
  },
  render: function Render() {
    const [items, setItems] = useState([
      { id: "date", label: "Date" },
      { id: "merchant", label: "Merchant" },
      { id: "category", label: "Category" },
      { id: "notes", label: "Notes" },
      { id: "amount", label: "Amount" },
    ]);
    const [checkedIds, setCheckedIds] = useState([
      "date",
      "merchant",
      "category",
      "amount",
    ]);

    return (
      <Stack className="w-80">
        <SortableCheckList
          items={items}
          checkedIds={checkedIds}
          uncheckableIds={["merchant", "amount"]}
          onReorder={setItems}
          onCheckedIdsChange={setCheckedIds}
          aria-label="Columns"
        />
      </Stack>
    );
  },
};
