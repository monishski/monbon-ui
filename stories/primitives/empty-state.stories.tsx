import type { Meta, StoryObj } from "@storybook/react-vite";
import { LayoutDashboard, PackageSearch } from "lucide-react";

import { Button } from "../../src/components/primitives/button";
import {
  EmptyState,
  emptyStateVariants,
} from "../../src/components/primitives/empty-state";
import type { EmptyStateVariantProps } from "../../src/components/primitives/empty-state";
import { Row, Stack } from "../../src/components/primitives/flex";
import { Surface } from "../../src/components/primitives/surface";
import { Typography } from "../../src/components/primitives/typography";
import { getVariantArgTypes } from "../utils/storybook";

const variantArgTypes = getVariantArgTypes<EmptyStateVariantProps>({
  variants: emptyStateVariants.variants,
  defaultVariants: emptyStateVariants.defaultVariants,
  descriptions: {
    variant:
      "outline is a panel with a dashed border, for something empty or not built yet; plain has no fill or border, for one inside a panel of its own; error is for something that failed to load. Each sets the colours and the default icon",
    size: "md for a card, lg for a larger area such as a table's body, xl for a whole page",
  },
});

const meta = {
  title: "Components/Feedback/EmptyState",
  component: EmptyState,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  args: {
    message: "No transactions in this view",
    className: "h-60",
  },
  argTypes: {
    icon: { control: false, description: "In place of the variant's own icon" },
    message: { control: "text", description: "Clamped at two lines" },
    description: { control: "text", description: "A line below the message" },
    action: {
      control: false,
      description:
        "A Button below the message: sm at md, md at lg and xl. An error Button on the error variant",
    },
    ...variantArgTypes,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <Row align="stretch" gap="lg">
      {(["outline", "plain", "error"] as const).map((variant) => (
        <Stack key={variant} gap="sm" align="stretch" className="min-w-0 flex-1">
          <Typography type="label">{variant}</Typography>
          {/* In a card, as an empty state usually is, so plain has a panel to sit on */}
          <Surface>
            <EmptyState
              {...args}
              variant={variant}
              message={variant === "error" ? "Couldn’t load transactions" : args.message}
              action={
                <Button variant={variant === "error" ? "error" : "outline"} size="sm">
                  {variant === "error" ? "Try again" : "Clear search"}
                </Button>
              }
            />
          </Surface>
        </Stack>
      ))}
    </Row>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Row align="stretch" gap="lg">
      {(
        [
          { size: "md", buttonSize: "sm" },
          { size: "lg", buttonSize: "md" },
          { size: "xl", buttonSize: "md" },
        ] as const
      ).map(({ size, buttonSize }) => (
        <Stack key={size} gap="sm" align="stretch" className="min-w-0 flex-1">
          <Typography type="label">{size}</Typography>
          <EmptyState
            {...args}
            size={size}
            description="They show up here after your next sync"
            action={
              <Button variant="outline" size={buttonSize}>
                Clear search
              </Button>
            }
            className="h-96"
          />
        </Stack>
      ))}
    </Row>
  ),
};

export const Error: Story = {
  args: {
    variant: "error",
    message: "Couldn’t load transactions",
    action: (
      <Button variant="error" size="sm">
        Try again
      </Button>
    ),
  },
};

export const Icon: Story = {
  args: {
    icon: <PackageSearch />,
    message: "No transactions match “coffee”",
    action: (
      <Button variant="outline" size="sm">
        Clear search
      </Button>
    ),
  },
};

export const Page: Story = {
  args: {
    size: "xl",
    icon: <LayoutDashboard />,
    message: "Your dashboard is coming soon",
    description: "Your spending, income and trends at a glance",
    action: <Button variant="secondary">Go to Transactions</Button>,
    className: "h-128",
  },
};

export const PageError: Story = {
  args: {
    ...Page.args,
    variant: "error",
    icon: undefined,
    message: "Something went wrong",
    description: "It’s a problem on our side. Try again in a moment",
    action: <Button variant="error">Try again</Button>,
  },
};
