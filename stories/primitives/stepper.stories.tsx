import type { Meta, StoryObj } from "@storybook/react-vite";

import { Step, Stepper, stepperVariants } from "../../src/components/primitives/stepper";
import type { StepperVariantProps } from "../../src/components/primitives/stepper";
import { Typography } from "../../src/components/primitives/typography";
import { getVariantArgTypes } from "../utils/storybook";

const variantArgTypes = getVariantArgTypes<StepperVariantProps>({
  variants: stepperVariants.variants,
  defaultVariants: stepperVariants.defaultVariants,
  descriptions: {
    variant:
      "icon shows each step's status, dot only lists the steps, such as ones still to come",
  },
});

const meta = {
  title: "Components/Content/Stepper",
  component: Stepper,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    className: "w-80",
  },
  argTypes: {
    children: { control: false, description: "The Steps, in order" },
    ...variantArgTypes,
  },
} satisfies Meta<typeof Stepper>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Stepper {...args}>
      <Step
        status="complete"
        title="Access approved"
        description="You can put your phone away"
      />
      <Step
        status="current"
        title="Importing your transactions"
        description="Everything since March 2021"
      />
      <Step title="Sort them into categories" />
    </Stepper>
  ),
};

export const Complete: Story = {
  render: (args) => (
    <Stepper {...args}>
      <Step
        status="complete"
        title="Access approved"
        description="You can put your phone away"
      />
      <Step
        status="complete"
        title="Account found"
        description="Personal account · opened March 2021"
      />
      <Step
        status="complete"
        title="2,431 transactions imported"
        description="312 merchants · 18 categories"
      />
    </Stepper>
  ),
};

// Figures on the right, such as when each step happened or what it found
export const End: Story = {
  render: (args) => (
    <Stepper {...args}>
      <Step
        status="complete"
        title="Access approved"
        end={<Typography color="muted">20:14</Typography>}
      />
      <Step
        status="complete"
        title="Account found"
        description="Personal retail account"
        end={<Typography color="muted">Mar 2021</Typography>}
      />
      <Step
        status="complete"
        title="Transactions imported"
        description="312 merchants · 18 categories"
        end={<Typography family="number">2,431</Typography>}
      />
    </Stepper>
  ),
};

export const Error: Story = {
  render: (args) => (
    <Stepper {...args}>
      <Step
        status="complete"
        title="Access approved"
        description="You can put your phone away"
      />
      <Step
        status="error"
        title="Couldn’t import your transactions"
        description="None were saved, so it’s safe to try again"
      />
    </Stepper>
  ),
};

export const Dot: Story = {
  args: {
    variant: "dot",
  },
  render: (args) => (
    <Stepper {...args}>
      <Step
        title="Sign in with Monzo"
        description="The link they email you brings you back here"
      />
      <Step title="Approve on your phone" description="In the Monzo app" />
      <Step
        title="Come back here to sync"
        description="It starts by itself once you’ve approved"
      />
    </Stepper>
  ),
};
