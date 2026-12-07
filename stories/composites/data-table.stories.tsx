import type { Meta, StoryObj } from "@storybook/react-vite";
import { Boxes, Store, TriangleAlert } from "lucide-react";

import {
  createDataTableColumnHelper,
  DataTable,
  DataTableColumnsPicker,
  DataTablePagination,
  useDataTable,
} from "../../src/components/composites/data-table";
import { Avatar } from "../../src/components/primitives/avatar";
import { Button } from "../../src/components/primitives/button";
import { Chip } from "../../src/components/primitives/chip";
import { Row, Stack } from "../../src/components/primitives/flex";
import { Surface } from "../../src/components/primitives/surface";
import { DateCell, NumericCell, TextCell } from "../../src/components/primitives/table";
import { Typography } from "../../src/components/primitives/typography";
import { getLogo } from "../utils/images";

const MERCHANTS = [
  {
    merchant: "Corner Shop",
    description: "CORNER SHOP LONDON",
    logo: getLogo({ color: "#30a46c", shape: "square" }),
    category: "Groceries",
  },
  {
    merchant: "Northline Rail",
    description: "NORTHLINE RAIL TICKETS",
    logo: getLogo({ color: "#0090ff", shape: "triangle" }),
    category: "Transport",
  },
  {
    merchant: "Bean & Leaf",
    description: "BEAN AND LEAF COFFEE ROASTERS SHOREDITCH",
    logo: getLogo({ color: "#e5484d", shape: "diamond" }),
    category: "Eating out",
  },
  {
    merchant: "Pageturner Books",
    description: "PAGETURNER BOOKS",
    logo: "",
    category: "Shopping",
  },
];

const NOTES = ["Milk and bread", "", "Flat white with Sam, and a pastry", "", "Present"];

// NOTE: 42 transactions, every 19 hours back from 2 Dec, with a salary every 15th
const TRANSACTIONS = Array.from({ length: 42 }, (_, index) => ({
  id: String(index + 1),
  created: new Date(Date.UTC(2026, 11, 2, 18) - index * 19 * 3_600_000).toISOString(),
  ...(index % 15 === 7
    ? {
        merchant: "Acme Ltd",
        description: "Salary",
        logo: getLogo({ color: "#8e4ec6", shape: "circle" }),
        category: "Income",
        pence: 245_000,
      }
    : { ...MERCHANTS[index % MERCHANTS.length], pence: -(((index * 737) % 4800) + 120) }),
  notes: NOTES[index % NOTES.length],
}));

const amountFormat = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  signDisplay: "exceptZero",
});

const columnHelper = createDataTableColumnHelper<(typeof TRANSACTIONS)[number]>();

const columns = columnHelper.columns([
  columnHelper.accessor("created", {
    header: "Date",
    sortDescFirst: true,
    meta: { label: "Date", width: "w-32" },
    cell: ({ getValue }) => <DateCell date={getValue()} color="muted" />,
  }),
  columnHelper.accessor("merchant", {
    header: "Merchant",
    enableHiding: false,
    meta: { label: "Merchant" },
    cell: ({ row }) => (
      <Row justify="start" wrap="nowrap" gap="sm">
        <Avatar size="md" src={row.original.logo} alt="" fallback={<Store />} />
        <Stack gap="none" align="start" className="min-w-0">
          <Typography truncate>{row.original.merchant}</Typography>
          <Typography type="supporting" color="muted" truncate>
            {row.original.description}
          </Typography>
        </Stack>
      </Row>
    ),
  }),
  columnHelper.accessor("category", {
    header: "Category",
    enableSorting: false,
    meta: { label: "Category", width: "w-36" },
    cell: ({ getValue }) => <Chip variant="secondary" size="xs" label={getValue()} />,
  }),
  columnHelper.accessor("notes", {
    header: "Notes",
    enableSorting: false,
    meta: { label: "Notes", width: "w-48" },
    cell: ({ getValue }) => <TextCell color="muted">{getValue()}</TextCell>,
  }),
  columnHelper.accessor("pence", {
    header: "Amount",
    enableHiding: false,
    meta: { label: "Amount", width: "w-32", align: "end" },
    cell: ({ getValue }) => (
      <NumericCell>{amountFormat.format(getValue() / 100)}</NumericCell>
    ),
  }),
]);

const meta = {
  title: "Components/Table/DataTable",
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Render() {
    const table = useDataTable({
      data: TRANSACTIONS,
      columns,
      getRowId: ({ id }) => id,
      initialState: {
        sorting: [{ id: "created", desc: true }],
        pagination: { pageIndex: 0, pageSize: 20 },
      },
    });

    return (
      <Surface padding="none" className="flex h-[38rem] flex-col overflow-hidden">
        <Row justify="end" className="border-default-line border-b p-3">
          <DataTableColumnsPicker table={table} />
        </Row>
        <DataTable
          table={table}
          empty={
            <Surface variant="placeholder" radius="container-inner" className="h-full">
              <Stack gap="sm" fullHeight>
                <Boxes
                  className="text-default-text-placeholder size-10"
                  strokeWidth={1}
                />
                <Typography color="muted" align="center">
                  No transactions in this view
                </Typography>
              </Stack>
            </Surface>
          }
          error={
            <Surface variant="error" radius="container-inner" className="h-full">
              <Stack gap="sm" fullHeight>
                <TriangleAlert
                  className="text-error-text-placeholder size-10"
                  strokeWidth={1}
                />
                <Typography color="error" align="center">
                  Couldn’t load transactions
                </Typography>
                <Button variant="outline" size="sm">
                  Try again
                </Button>
              </Stack>
            </Surface>
          }
        />
        <DataTablePagination table={table} />
      </Surface>
    );
  },
};

export const Loading: Story = {
  render: function Render() {
    const table = useDataTable({
      data: [],
      columns,
      initialState: { pagination: { pageIndex: 0, pageSize: 20 } },
    });

    return (
      <Surface padding="none" className="flex h-[38rem] flex-col overflow-hidden">
        <Row justify="end" className="border-default-line border-b p-3">
          <DataTableColumnsPicker table={table} />
        </Row>
        <DataTable
          table={table}
          isLoading
          empty={
            <Surface variant="placeholder" radius="container-inner" className="h-full">
              <Stack gap="sm" fullHeight>
                <Boxes
                  className="text-default-text-placeholder size-10"
                  strokeWidth={1}
                />
                <Typography color="muted" align="center">
                  No transactions in this view
                </Typography>
              </Stack>
            </Surface>
          }
          error={
            <Surface variant="error" radius="container-inner" className="h-full">
              <Stack gap="sm" fullHeight>
                <TriangleAlert
                  className="text-error-text-placeholder size-10"
                  strokeWidth={1}
                />
                <Typography color="error" align="center">
                  Couldn’t load transactions
                </Typography>
                <Button variant="outline" size="sm">
                  Try again
                </Button>
              </Stack>
            </Surface>
          }
        />
        <DataTablePagination table={table} />
      </Surface>
    );
  },
};

export const Empty: Story = {
  render: function Render() {
    const table = useDataTable({
      data: [],
      columns,
      initialState: { pagination: { pageIndex: 0, pageSize: 20 } },
    });

    return (
      <Surface padding="none" className="flex h-[38rem] flex-col overflow-hidden">
        <Row justify="end" className="border-default-line border-b p-3">
          <DataTableColumnsPicker table={table} />
        </Row>
        <DataTable
          table={table}
          empty={
            <Surface variant="placeholder" radius="container-inner" className="h-full">
              <Stack gap="sm" fullHeight>
                <Boxes
                  className="text-default-text-placeholder size-10"
                  strokeWidth={1}
                />
                <Typography color="muted" align="center">
                  No transactions in this view
                </Typography>
              </Stack>
            </Surface>
          }
          error={
            <Surface variant="error" radius="container-inner" className="h-full">
              <Stack gap="sm" fullHeight>
                <TriangleAlert
                  className="text-error-text-placeholder size-10"
                  strokeWidth={1}
                />
                <Typography color="error" align="center">
                  Couldn’t load transactions
                </Typography>
                <Button variant="outline" size="sm">
                  Try again
                </Button>
              </Stack>
            </Surface>
          }
        />
        <DataTablePagination table={table} />
      </Surface>
    );
  },
};

export const Error: Story = {
  render: function Render() {
    const table = useDataTable({
      data: [],
      columns,
      initialState: { pagination: { pageIndex: 0, pageSize: 20 } },
    });

    return (
      <Surface padding="none" className="flex h-[38rem] flex-col overflow-hidden">
        <Row justify="end" className="border-default-line border-b p-3">
          <DataTableColumnsPicker table={table} />
        </Row>
        <DataTable
          table={table}
          isError
          empty={
            <Surface variant="placeholder" radius="container-inner" className="h-full">
              <Stack gap="sm" fullHeight>
                <Boxes
                  className="text-default-text-placeholder size-10"
                  strokeWidth={1}
                />
                <Typography color="muted" align="center">
                  No transactions in this view
                </Typography>
              </Stack>
            </Surface>
          }
          error={
            <Surface variant="error" radius="container-inner" className="h-full">
              <Stack gap="sm" fullHeight>
                <TriangleAlert
                  className="text-error-text-placeholder size-10"
                  strokeWidth={1}
                />
                <Typography color="error" align="center">
                  Couldn’t load transactions
                </Typography>
                <Button variant="outline" size="sm">
                  Try again
                </Button>
              </Stack>
            </Surface>
          }
        />
        <DataTablePagination table={table} />
      </Surface>
    );
  },
};
