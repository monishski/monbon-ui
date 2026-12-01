import type { Meta, StoryObj } from "@storybook/react-vite";
import { Boxes, TriangleAlert } from "lucide-react";

import { Button } from "../../src/components/primitives/button";
import { Stack } from "../../src/components/primitives/flex";
import { Surface, surfaceVariants } from "../../src/components/primitives/surface";
import type { SurfaceVariantProps } from "../../src/components/primitives/surface";
import { Typography } from "../../src/components/primitives/typography";
import { getVariantArgTypes } from "../utils/storybook";

const variantArgTypes = getVariantArgTypes<SurfaceVariantProps>({
  variants: surfaceVariants.variants,
  defaultVariants: surfaceVariants.defaultVariants,
  descriptions: {
    variant: "What the surface is: a panel, or one inside it",
    radius: "The container radius, or the inner one for a surface inside another",
    padding: "The container padding, or none to set your own",
  },
});

const meta = {
  title: "Components/Layout/Surface",
  component: Surface,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    ...variantArgTypes,
  },
} satisfies Meta<typeof Surface>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Surface {...args} className="w-72">
      <Stack align="start" gap="xs">
        <Typography as="h2" type="heading-4">
          Summary
        </Typography>
        <Typography type="supporting" color="muted">
          Children are laid out by Stack and Row, not the surface.
        </Typography>
      </Stack>
    </Surface>
  ),
};

export const Inset: Story = {
  render: () => (
    <Surface className="w-72">
      <Surface
        variant="inset"
        radius="container-inner"
        padding="none"
        className="px-3 py-2"
      >
        <Typography type="supporting" color="muted">
          A panel of figures, sunk into the card
        </Typography>
      </Surface>
    </Surface>
  ),
};

export const Placeholder: Story = {
  render: () => (
    <Surface className="w-72">
      <Surface variant="placeholder" radius="container-inner" className="h-40">
        <Stack gap="sm" fullHeight>
          <Boxes className="text-default-text-placeholder size-10" strokeWidth={1} />
          <Typography color="muted" align="center">
            No merchants in this view
          </Typography>
        </Stack>
      </Surface>
    </Surface>
  ),
};

export const Error_: Story = {
  name: "Error",
  render: () => (
    <Surface className="w-72">
      <Surface variant="error" radius="container-inner" className="h-40">
        <Stack gap="sm" fullHeight>
          <TriangleAlert
            className="text-error-text-placeholder size-10"
            strokeWidth={1}
          />
          <Typography color="error" align="center">
            Couldn’t load merchants
          </Typography>
          <Button variant="outline" size="sm">
            Try again
          </Button>
        </Stack>
      </Surface>
    </Surface>
  ),
};
