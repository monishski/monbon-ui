import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { Pagination } from "../../src/components/primitives/pagination";

const meta = {
  title: "Components/Table/Pagination",
  component: Pagination,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    page: 1,
    pageCount: 10,
    onPageChange: () => {},
  },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render(args) {
    const [page, setPage] = useState(args.page);

    return <Pagination {...args} page={page} onPageChange={setPage} />;
  },
};

export const ManyPages: Story = {
  args: {
    pageCount: 120,
  },
  render: function Render(args) {
    const [page, setPage] = useState(args.page);

    return <Pagination {...args} page={page} onPageChange={setPage} />;
  },
};
