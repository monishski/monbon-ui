import type { Meta, StoryObj } from "@storybook/react-vite";

import { Stack } from "../../src/components/primitives/flex";
import {
  Typography,
  typographyVariants,
} from "../../src/components/primitives/typography";
import type { TypographyVariantsProps } from "../../src/components/primitives/typography";
import { getVariantArgTypes } from "../utils/storybook";

const variantArgTypes = getVariantArgTypes<TypographyVariantsProps>({
  variants: typographyVariants.variants,
  defaultVariants: typographyVariants.defaultVariants,
  descriptions: {
    type: "A step of the type scale, or inherit inside another Typography",
    weight: "Override the type scale font weight",
    family: "Font family; inherited unless set",
    align: "Text alignment",
    color: "Text color",
    fullWidth: "Expand to full width",
    wrap: "How text wraps across lines",
    wordBreak: "How long words break",
    truncate: "Single-line ellipsis truncation",
    maxLines: "Multi-line line clamp (wins over truncate)",
  },
});

const meta = {
  title: "Components/Typography/Typography",
  component: Typography,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    as: {
      control: "select",
      description: "HTML element, for its meaning",
      options: ["span", "p", "h1", "h2", "h3", "h4", "h5", "h6"],
      table: {
        defaultValue: { summary: "span" },
        type: { summary: "span | p | h1 | h2 | h3 | h4 | h5 | h6" },
      },
    },
    ...variantArgTypes,
  },
} satisfies Meta<typeof Typography>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Stack className="bg-app oveflow-hidden w-64 rounded-lg p-4">
      <Typography {...args} />
    </Stack>
  ),
  args: {
    children: "Typography",
    ...typographyVariants.defaultVariants,
    align: "center",
  },
};

export const Types: Story = {
  render: () => (
    <Stack className="bg-app rounded-lg p-4">
      <Typography type="large">Large — emphasized body</Typography>
      <Typography type="body-md">Body — default copy</Typography>
      <Typography type="label">Label — UI labels and controls</Typography>
      <Typography type="code">{"const x = 1;"}</Typography>
      <Typography type="supporting">Supporting — helper text, metadata</Typography>
    </Stack>
  ),
};

export const Headings: Story = {
  render: () => (
    <Stack className="bg-app rounded-lg p-4">
      <Typography as="h1" type="heading-1">
        Heading 1
      </Typography>
      <Typography as="h2" type="heading-2">
        Heading 2
      </Typography>
      <Typography as="h3" type="heading-3">
        Heading 3
      </Typography>
      <Typography as="h4" type="heading-4">
        Heading 4
      </Typography>
      <Typography as="h5" type="heading-5">
        Heading 5
      </Typography>
      <Typography as="h6" type="heading-6">
        Heading 6
      </Typography>
    </Stack>
  ),
};

export const Display: Story = {
  render: () => (
    <Stack className="bg-app rounded-lg p-4">
      <Typography as="h1" type="display-1">
        Display 1
      </Typography>
      <Typography as="h2" type="display-2">
        Display 2
      </Typography>
      <Typography as="h3" type="display-3">
        Display 3
      </Typography>
      <Typography as="h4" type="display-4">
        Display 4
      </Typography>
      <Typography as="h5" type="display-5">
        Display 5
      </Typography>
      <Typography as="h6" type="display-6">
        Display 6
      </Typography>
    </Stack>
  ),
};

export const Weights: Story = {
  render: () => (
    <Stack className="bg-app rounded-lg p-4">
      <Typography weight="normal">Normal (400)</Typography>
      <Typography weight="medium">Medium (500)</Typography>
      <Typography weight="semibold">Semibold (600)</Typography>
      <Typography weight="bold">Bold (700)</Typography>
    </Stack>
  ),
};

export const Families: Story = {
  render: () => (
    <Stack className="bg-app rounded-lg p-4">
      <Typography family="sans">Sans — £1,234.56</Typography>
      <Typography family="mono">Mono — £1,234.56</Typography>
      {/* Storybook doesn't load Input on Windows: it requests /@fsC:/Users/…, missing a slash, and gets a 404, so numbers there fall back to a system mono font. */}
      <Typography family="number">Number — £1,234.56</Typography>
    </Stack>
  ),
};

export const Alignment: Story = {
  render: () => (
    <Stack className="bg-app w-64 rounded-lg p-4">
      <Typography align="left">Left</Typography>
      <Typography align="center">Center</Typography>
      <Typography align="right">Right</Typography>
    </Stack>
  ),
};

export const Colors: Story = {
  render: () => (
    <Stack className="bg-app rounded-lg p-4">
      <Typography color="default">Default</Typography>
      <Typography color="muted">Muted</Typography>
      <Typography color="placeholder">Placeholder</Typography>
      <Typography color="disabled">Disabled</Typography>
      <Typography color="accent">Accent</Typography>
      <Typography color="error">Error</Typography>
      <Typography color="success">Success</Typography>
      <Typography color="warning">Warning</Typography>
      <Typography color="info">Info</Typography>
      <Typography color="positive">Positive</Typography>
      <Typography color="negative">Negative</Typography>
      <Typography color="neutral">Neutral</Typography>
    </Stack>
  ),
};

export const Wrap: Story = {
  render: () => (
    <Stack gap="md" className="bg-app max-w-[400px] rounded-lg p-4">
      <Stack gap="xs" align="start" fullWidth={false}>
        <Typography as="p" type="label">
          Wrap (default)
        </Typography>
        <div className="border-default-line w-[200px] overflow-hidden rounded-sm border p-2">
          <Typography as="p" type="body-md" wrap="wrap">
            This text wraps normally at word boundaries when it reaches the edge.
          </Typography>
        </div>
      </Stack>

      <Stack gap="xs" align="start" fullWidth={false}>
        <Typography as="p" type="label">
          Nowrap
        </Typography>
        <div className="border-default-line w-[200px] overflow-hidden rounded-sm border p-2">
          <Typography as="p" type="body-md" wrap="nowrap">
            This text does not wrap and will overflow its container.
          </Typography>
        </div>
      </Stack>

      <Stack gap="xs" align="start" fullWidth={false}>
        <Typography as="p" type="label">
          Balance
        </Typography>
        <div className="border-default-line w-[200px] overflow-hidden rounded-sm border p-2">
          <Typography as="p" type="body-md" wrap="balance">
            This text is balanced for better visual appearance across lines.
          </Typography>
        </div>
      </Stack>

      <Stack gap="xs" align="start" fullWidth={false}>
        <Typography as="p" type="label">
          Pretty
        </Typography>
        <div className="border-default-line w-[200px] overflow-hidden rounded-sm border p-2">
          <Typography as="p" type="body-md" wrap="pretty">
            This text uses pretty wrap to avoid orphans at the end of paragraphs.
          </Typography>
        </div>
      </Stack>
    </Stack>
  ),
};

export const WordBreak: Story = {
  render: () => (
    <Stack gap="md" className="bg-app max-w-md rounded-lg p-4">
      <Stack gap="xs" align="start" fullWidth={false}>
        <Typography as="p" type="label">
          Break-word (default for multi-line)
        </Typography>
        <div className="border-default-line w-[200px] overflow-hidden rounded-sm border p-2">
          <Typography wordBreak="words">
            This is a verylongunbreakableword for a break-word example
          </Typography>
        </div>
      </Stack>

      <Stack gap="xs" align="start" fullWidth={false}>
        <Typography as="p" type="label">
          Break-all (default for single-line)
        </Typography>
        <div className="border-default-line w-[200px] overflow-hidden rounded-sm border p-2">
          <Typography wordBreak="all">
            Breaks anywhere: abcdefghijklmnopqrstuvwxyz0123456789
          </Typography>
        </div>
      </Stack>
    </Stack>
  ),
};

export const Truncation: Story = {
  render: () => (
    <Stack gap="md" className="bg-app max-w-md rounded-lg p-4">
      <Stack gap="xs" align="start" fullWidth={false}>
        <Typography as="p" type="label">
          Single-line truncate
        </Typography>
        <div className="border-default-line w-[200px] overflow-hidden rounded-sm border p-2">
          <Typography truncate>
            The quick brown fox jumps over the lazy dog near the riverbank.
          </Typography>
        </div>
      </Stack>

      <Stack gap="xs" align="start" fullWidth={false}>
        <Typography as="p" type="label">
          {"maxLines={2}"}
        </Typography>
        <div className="border-default-line w-[200px] overflow-hidden rounded-sm border p-2">
          <Typography maxLines={2}>
            The quick brown fox jumps over the lazy dog near the riverbank while the sun
            sets behind the mountains.
          </Typography>
        </div>
      </Stack>

      <Stack gap="xs" align="start" fullWidth={false}>
        <Typography as="p" type="label">
          {"maxLines={3} + wordBreak"}
        </Typography>
        <div className="border-default-line w-[200px] overflow-hidden rounded-sm border p-2">
          <Typography maxLines={3} wordBreak="words">
            https://example.com/very/long/path/that/should/break/across/lines
          </Typography>
        </div>
      </Stack>
    </Stack>
  ),
};

// Figures in the number font
export const Numbers: Story = {
  render: () => (
    <Stack align="start" gap="md">
      <Typography family="number" fullWidth={false} type="large" color="negative">
        −£74,581.24
      </Typography>
      {/* Inside another Typography, it takes that line's size and colour */}
      <Typography type="supporting" color="muted">
        <Typography family="number" fullWidth={false} type="inherit" color="inherit">
          1159
        </Typography>{" "}
        transactions · Other (
        <Typography family="number" fullWidth={false} type="inherit" color="inherit">
          20
        </Typography>{" "}
        categories)
      </Typography>
    </Stack>
  ),
};
