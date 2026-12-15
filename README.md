# monbon

A React component library built on [Base UI](https://base-ui.com) and
[React Aria](https://react-spectrum.adobe.com/react-aria/), styled with
[Tailwind CSS v4](https://tailwindcss.com).

**[Storybook](https://main--6af065bc0758bab4249d54f3.chromatic.com)** · **[npm](https://www.npmjs.com/package/@monbon-ui/react)**

> [!NOTE]
> Early days: the API may change between `0.x` releases.

## Install

```sh
pnpm add @monbon-ui/react
```

`react` and `react-dom` 19 and `tailwindcss` 4 are peer dependencies. Import the styles
after Tailwind in your app's CSS:

```css
@import "tailwindcss";
@import "@monbon-ui/react/styles.css";
```

Dark mode follows a `dark` class on a parent element, for example `<html class="dark">`.

## Usage

```tsx
import { Button } from "@monbon-ui/react";

export function SaveButton() {
  return <Button variant="primary">Save</Button>;
}
```

## Components

What monbon ships today and what's planned next. The shipped ones are all in
[Storybook](https://main--6af065bc0758bab4249d54f3.chromatic.com).

| Group      | Shipped                                                                                                                                                                                                                                                 | Planned                                                                                                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Actions    | `Button` · `IconButton`                                                                                                                                                                                                                                 | `ButtonGroup` · `Link` · `ToggleGroup` · `Kbd`                                                                                                                           |
| Forms      | `Field` · `FieldLabel` · `FieldDescription` · `FieldError` · `Label` · `Input` · `Checkbox` · `Switch` · `Select` · `Combobox` · `Calendar` · `RangeCalendar` · `DateInput` · `DateRangeInput` · `DatePicker` · `DateRangePicker` · `SortableCheckList` | `Form` · `AffixInput` · `TextArea` · `RichTextEditor` · `CheckboxGroup` · `Radio` · `RadioGroup` · `Slider` · `NumberInput` · `Autocomplete` · `TimeInput` · `FileInput` |
| Content    | `Typography` · `Avatar` · `AvatarGroup` · `Badge` · `Chip` · `List` · `ListItem` · `Skeleton` · `Spinner` · `StatusDot` · `Divider` · `Thumbnail` · `Icon` · `EmptyState` · `SegmentedBar`                                                              | `Text` · `Heading` · `Banner` · `Accordion` · `ProgressBar` · `ProgressRing` · `CodeBlock` · `Markdown` · `Blockquote` · `Image`                                         |
| Overlays   | `Menu` · `Tooltip` · `Popover`                                                                                                                                                                                                                          | `Dialog` · `Drawer` · `Toast`                                                                                                                                            |
| Navigation | `Pagination`                                                                                                                                                                                                                                            | `Breadcrumbs` · `Tabs` · `Stepper`                                                                                                                                       |
| Layout     | `Flex` · `Stack` · `Row` · `Surface` · `ScrollArea`                                                                                                                                                                                                     | `Grid` · `Resizable` · `AspectRatio` · `Carousel`                                                                                                                        |
| Table      | `Table` · `TableHeader` · `TableBody` · `TableRow` · `TableHead` · `TableCell` · `TextCell` · `NumericCell` · `DateCell` · `DataTable` · `DataTablePagination` · `DataTableColumnsPicker`                                                               | —                                                                                                                                                                        |
| Charts     | —                                                                                                                                                                                                                                                       | `Doughnut` · `Bar` · `Line` · `Sparkline` · `Scatter` · `Radar` · `Gauge` · `ChartLegend` · `ChartTooltip`                                                               |

## Development

```sh
pnpm install
npx playwright install chromium   # once, for the Storybook tests

pnpm storybook    # Storybook on http://localhost:6006
pnpm test         # run every story as a test in headless Chromium
pnpm build        # build the package into dist/
pnpm typecheck
pnpm lint
```

## Licence

[MIT](./LICENSE)
