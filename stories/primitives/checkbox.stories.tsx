import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { Checkbox } from "../../src/components/primitives/checkbox";
import { Divider } from "../../src/components/primitives/divider";
import { Row, Stack } from "../../src/components/primitives/flex";
import { Label } from "../../src/components/primitives/label";
import { Typography } from "../../src/components/primitives/typography";

const meta = {
  title: "Components/Form/Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render() {
    const [checked, setChecked] = useState(false);

    return <Checkbox checked={checked} onCheckedChange={setChecked} aria-label="Notes" />;
  },
};

export const Checked: Story = {
  render: function Render() {
    const [checked, setChecked] = useState(true);

    return <Checkbox checked={checked} onCheckedChange={setChecked} aria-label="Notes" />;
  },
};

export const Indeterminate: Story = {
  render: () => <Checkbox indeterminate aria-label="All columns" />,
};

export const Disabled: Story = {
  render: () => <Checkbox checked disabled aria-label="Merchant" />,
};

export const SelectAll: Story = {
  render: function Render() {
    const columns = ["Date", "Category", "Notes"];
    const [checkedColumns, setCheckedColumns] = useState(["Date"]);

    const isAllChecked = checkedColumns.length === columns.length;

    return (
      <Stack align="start" gap="sm" className="w-56">
        <Label>
          <Row as="span" justify="start" gap="sm">
            <Checkbox
              checked={isAllChecked}
              indeterminate={checkedColumns.length > 0 && !isAllChecked}
              onCheckedChange={() => setCheckedColumns(isAllChecked ? [] : columns)}
            />
            <Typography>All columns</Typography>
          </Row>
        </Label>
        <Divider />
        {columns.map((column) => (
          <Label key={column}>
            <Row as="span" justify="start" gap="sm">
              <Checkbox
                checked={checkedColumns.includes(column)}
                onCheckedChange={(checked) =>
                  setCheckedColumns(
                    checked
                      ? [...checkedColumns, column]
                      : checkedColumns.filter((checkedColumn) => checkedColumn !== column)
                  )
                }
              />
              <Typography>{column}</Typography>
            </Row>
          </Label>
        ))}
      </Stack>
    );
  },
};
