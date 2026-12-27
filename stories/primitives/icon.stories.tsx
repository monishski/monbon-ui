import type { Meta, StoryObj } from "@storybook/react-vite";
import { Info, PartyPopper } from "lucide-react";

import { Row } from "../../src/components/primitives/flex";
import { Icon, iconVariants } from "../../src/components/primitives/icon";
import type { IconVariantProps } from "../../src/components/primitives/icon";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../../src/components/primitives/tooltip";
import { Typography } from "../../src/components/primitives/typography";
import { getVariantArgTypes } from "../utils/storybook";

const variantArgTypes = getVariantArgTypes<IconVariantProps>({
  variants: iconVariants.variants,
  defaultVariants: iconVariants.defaultVariants,
  descriptions: {
    size: "Icon size, matching IconButton's",
    color: "Icon colour, or the colour of the text around it",
  },
});

const meta = {
  title: "Components/Content/Icon",
  component: Icon,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    children: <Info />,
  },
  argTypes: {
    children: { control: false, description: "The icon, which needs no props" },
    label: {
      control: "text",
      description: "Names the icon for screen readers, which skip it without one",
    },
    ...variantArgTypes,
  },
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ...iconVariants.defaultVariants,
  },
};

export const Sizes: Story = {
  render: () => (
    <Row gap="md" className="p-4">
      {(
        [
          "3xs",
          "2xs",
          "xs",
          "sm",
          "md",
          "lg",
          "xl",
          "2xl",
          "3xl",
          "4xl",
          "5xl",
          "6xl",
          "display",
        ] as const
      ).map((size) => (
        <Icon key={size} size={size}>
          <Info />
        </Icon>
      ))}
    </Row>
  ),
};

export const Colors: Story = {
  render: () => (
    <Row gap="md" className="p-4">
      {(["default", "muted", "placeholder", "accent", "error", "positive"] as const).map(
        (color) => (
          <Icon key={color} color={color}>
            <Info />
          </Icon>
        )
      )}
    </Row>
  ),
};

export const Tooltip_: Story = {
  name: "Tooltip",
  render: () => (
    <Row justify="start" gap="xs">
      <Typography as="h2" type="heading-3">
        Categories
      </Typography>
      <Tooltip>
        <TooltipTrigger
          render={
            <Icon size="xs" label="About categories" tabIndex={0}>
              <Info />
            </Icon>
          }
        />
        <TooltipContent className="max-w-56 text-center">
          The top 5 categories by amount. The rest are grouped in Other.
        </TooltipContent>
      </Tooltip>
    </Row>
  ),
};

// A button with the icon's look, such as a screen's main icon that sets something off
export const Button: Story = {
  render: () => (
    <Icon as="button" size="display" color="inherit" label="More confetti">
      <PartyPopper className="text-success-solid" />
    </Icon>
  ),
};
