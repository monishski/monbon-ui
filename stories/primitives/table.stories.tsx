import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Store } from "lucide-react";

import { Avatar } from "../../src/components/primitives/avatar";
import { Chip } from "../../src/components/primitives/chip";
import { Row, Stack } from "../../src/components/primitives/flex";
import {
  DateCell,
  NumericCell,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TextCell,
} from "../../src/components/primitives/table";
import { Typography } from "../../src/components/primitives/typography";
import { getLogo } from "../utils/images";

const TRANSACTIONS = [
  {
    id: "1",
    created: "2026-12-02T08:14:00Z",
    merchant: "Corner Shop",
    description: "CORNER SHOP LONDON",
    logo: getLogo({ color: "#30a46c", shape: "square" }),
    category: "Groceries",
    notes: "Milk and bread",
    pence: -412,
  },
  {
    id: "2",
    created: "2026-12-01T17:40:00Z",
    merchant: "Northline Rail",
    description: "NORTHLINE RAIL TICKETS",
    logo: getLogo({ color: "#0090ff", shape: "triangle" }),
    category: "Transport",
    notes: "",
    pence: -2860,
  },
  {
    id: "3",
    created: "2026-12-01T06:00:00Z",
    merchant: "Acme Ltd",
    description: "Salary December",
    logo: getLogo({ color: "#8e4ec6", shape: "circle" }),
    category: "Income",
    notes: "",
    pence: 245000,
  },
  {
    id: "4",
    created: "2026-11-30T09:05:00Z",
    merchant: "Bean & Leaf",
    description: "BEAN AND LEAF COFFEE ROASTERS SHOREDITCH",
    logo: getLogo({ color: "#e5484d", shape: "diamond" }),
    category: "Eating out",
    notes: "Flat white with Sam, and a pastry for the train home",
    pence: -675,
  },
  {
    id: "5",
    created: "2026-11-29T19:22:00Z",
    merchant: "Corner Shop",
    description: "CORNER SHOP LONDON",
    logo: getLogo({ color: "#30a46c", shape: "square" }),
    category: "Groceries",
    notes: "",
    pence: -1830,
  },
  {
    id: "6",
    created: "2026-11-28T13:48:00Z",
    merchant: "Pageturner Books",
    description: "PAGETURNER BOOKS",
    logo: "",
    category: "Shopping",
    notes: "Birthday present",
    pence: -1499,
  },
];

const amountFormat = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  signDisplay: "exceptZero",
});

const meta = {
  title: "Components/Table/Table",
  component: Table,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Table>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Table>
      <colgroup>
        <col className="w-32" />
        <col />
        <col className="w-36" />
        <col className="w-48" />
        <col className="w-32" />
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead>Merchant</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Notes</TableHead>
          <TableHead align="end">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {TRANSACTIONS.map((transaction) => (
          <TableRow key={transaction.id}>
            <TableCell>
              <DateCell date={transaction.created} color="muted" />
            </TableCell>
            <TableCell>
              <Row justify="start" wrap="nowrap" gap="sm">
                <Avatar size="md" src={transaction.logo} alt="" fallback={<Store />} />
                <Stack gap="none" align="start" className="min-w-0">
                  <Typography truncate>{transaction.merchant}</Typography>
                  <Typography type="supporting" color="muted" truncate>
                    {transaction.description}
                  </Typography>
                </Stack>
              </Row>
            </TableCell>
            <TableCell>
              <Chip variant="secondary" size="xs" label={transaction.category} />
            </TableCell>
            <TableCell>
              <TextCell color="muted">{transaction.notes}</TextCell>
            </TableCell>
            <TableCell align="end">
              <NumericCell>{amountFormat.format(transaction.pence / 100)}</NumericCell>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

export const Sorting: Story = {
  render: function Render() {
    const [sort, setSort] = useState<{
      by: "merchant" | "pence";
      order: "asc" | "desc";
    } | null>({ by: "pence", order: "asc" });

    // Each click goes ascending, descending, then back to unsorted
    const handleSort = (by: "merchant" | "pence") => {
      if (sort?.by !== by) return setSort({ by, order: "asc" });
      if (sort.order === "asc") return setSort({ by, order: "desc" });
      setSort(null);
    };

    const transactions = sort
      ? TRANSACTIONS.toSorted((a, b) => {
          const compared =
            sort.by === "pence"
              ? a.pence - b.pence
              : a.merchant.localeCompare(b.merchant);
          return sort.order === "asc" ? compared : -compared;
        })
      : TRANSACTIONS;

    return (
      <Table>
        <colgroup>
          <col className="w-32" />
          <col />
          <col className="w-36" />
          <col className="w-48" />
          <col className="w-32" />
        </colgroup>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead
              sorted={sort?.by === "merchant" && sort.order}
              onSort={() => handleSort("merchant")}
            >
              Merchant
            </TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Notes</TableHead>
            <TableHead
              align="end"
              sorted={sort?.by === "pence" && sort.order}
              onSort={() => handleSort("pence")}
            >
              Amount
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell>
                <DateCell date={transaction.created} color="muted" />
              </TableCell>
              <TableCell>
                <Row justify="start" wrap="nowrap" gap="sm">
                  <Avatar size="md" src={transaction.logo} alt="" fallback={<Store />} />
                  <Stack gap="none" align="start" className="min-w-0">
                    <Typography truncate>{transaction.merchant}</Typography>
                    <Typography type="supporting" color="muted" truncate>
                      {transaction.description}
                    </Typography>
                  </Stack>
                </Row>
              </TableCell>
              <TableCell>
                <Chip variant="secondary" size="xs" label={transaction.category} />
              </TableCell>
              <TableCell>
                <TextCell color="muted">{transaction.notes}</TextCell>
              </TableCell>
              <TableCell align="end">
                <NumericCell>{amountFormat.format(transaction.pence / 100)}</NumericCell>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};

export const Scrolling: Story = {
  render: () => (
    <Stack className="h-96">
      <Table>
        <colgroup>
          <col className="w-32" />
          <col />
          <col className="w-36" />
          <col className="w-48" />
          <col className="w-32" />
        </colgroup>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Merchant</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Notes</TableHead>
            <TableHead align="end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {[1, 2, 3, 4].flatMap((page) =>
            TRANSACTIONS.map((transaction) => (
              <TableRow key={`${page}-${transaction.id}`}>
                <TableCell>
                  <DateCell date={transaction.created} color="muted" />
                </TableCell>
                <TableCell>
                  <Row justify="start" wrap="nowrap" gap="sm">
                    <Avatar
                      size="md"
                      src={transaction.logo}
                      alt=""
                      fallback={<Store />}
                    />
                    <Stack gap="none" align="start" className="min-w-0">
                      <Typography truncate>{transaction.merchant}</Typography>
                      <Typography type="supporting" color="muted" truncate>
                        {transaction.description}
                      </Typography>
                    </Stack>
                  </Row>
                </TableCell>
                <TableCell>
                  <Chip variant="secondary" size="xs" label={transaction.category} />
                </TableCell>
                <TableCell>
                  <TextCell color="muted">{transaction.notes}</TextCell>
                </TableCell>
                <TableCell align="end">
                  <NumericCell>
                    {amountFormat.format(transaction.pence / 100)}
                  </NumericCell>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </Stack>
  ),
};
