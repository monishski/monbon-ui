import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, ExternalLink } from "lucide-react";

import { Row, Stack } from "../../src/components/primitives/flex";
import { Link, linkVariants } from "../../src/components/primitives/link";
import type { LinkVariantsProps } from "../../src/components/primitives/link";
import { Typography } from "../../src/components/primitives/typography";
import { getVariantArgTypes } from "../utils/storybook";

const variantArgTypes = getVariantArgTypes<LinkVariantsProps>({
  variants: linkVariants.variants,
  defaultVariants: linkVariants.defaultVariants,
  descriptions: {
    size: "Link size, matching Button's",
  },
});

const meta = {
  title: "Components/Action/Link",
  component: Link,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    ...variantArgTypes,
  },
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    href: "#",
    children: "View all transactions",
    ...linkVariants.defaultVariants,
  },
};

export const Sizes: Story = {
  render: () => (
    <Stack align="start" gap="md">
      <Link href="#" size="xs">
        Extra small
      </Link>
      <Link href="#" size="sm">
        Small
      </Link>
      <Link href="#" size="md">
        Medium
      </Link>
      <Link href="#" size="lg">
        Large
      </Link>
    </Stack>
  ),
};

export const Icon: Story = {
  render: () => (
    <Stack align="start" gap="md">
      <Link href="#">
        Continue
        <ArrowRight />
      </Link>
      <Link href="https://docs.monzo.com" target="_blank" rel="noreferrer">
        Monzo API docs
        <ExternalLink />
      </Link>
    </Stack>
  ),
};

export const Button: Story = {
  render: () => (
    <Row gap="xs">
      <Typography type="body-sm" color="muted">
        Dismissed by mistake?
      </Typography>
      <Link as="button" size="sm">
        Sign in again
        <ArrowRight />
      </Link>
    </Row>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Link as="button" disabled>
      Sign in again
      <ArrowRight />
    </Link>
  ),
};
