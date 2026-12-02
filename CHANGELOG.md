# @monbon-ui/react

## 0.3.0

### Minor Changes

- [#7](https://github.com/monishski/monbon-ui/pull/7) [`41f87cc`](https://github.com/monishski/monbon-ui/commit/41f87cc4dc559c61142012a65b8c117e1219af82) Thanks [@monishski](https://github.com/monishski)! - - Add the Chip, a value to remove like an applied filter, with its X built in: pass its `label`, which also names the X, and `onDismiss`. In outline and secondary at xs and sm
  - Add a `chips` variant to Combobox, which works like a Select: its `placeholder`, then a chip for each selection, wrapping within the popup's width. `maxChips` sums up the rest in a badge, "+3"
  - Add a `3xs` IconButton, 16px, and its `element-3xs` size token
  - Add the SegmentedBar, which splits an 8px bar between an array of `segments` by their values, in the chart colours in order unless a segment sets its `color`. A segment can be `muted`, show `tooltipContent` on hover, or take an `onClick` to become a button
  - Add `muted` to Button and IconButton, for one that's unselected beside a selected one
  - Add Icon, which sizes and colours the icon it wraps in IconButton's sizes, names it for screen readers with `label` or hides it from them, and rings on focus like an IconButton, so it can be a tooltip trigger
  - Button's xs size has a 6px gap, down from 8px
  - Add six categorical chart colours, `chart-1` to `chart-6`: Chart.js's blue, pink, teal, orange, purple and yellow, with darker values in dark mode. Apps can point them at their brand colours
  - **Breaking:** Surface's `variant` is now what it is: `panel` (the default), `inset` (sunk into the one around it), `placeholder` (dashed, for loading or empty content) or `error` (its error-coloured counterpart). Its radius is `radius`, `container` or `container-inner` for a surface inside another, and its padding is `padding`, `container` or `none`
  - **Breaking:** `p-container` is now 16px, the padding `p-content` had, and `p-content` is gone. `rounded-container-inner` stays 8px
  - Add a `2xs` StatusDot
  - Add TextSkeleton, a line of a given type that's its font size tall with the rest of the line height as margin; and AvatarSkeleton, in the Avatar's sizes
  - Combobox's default item skeleton is now a TextSkeleton
  - **Breaking:** Combobox's search box text is now `searchPlaceholder`; `placeholder` is the field's, shown with chips
  - **Breaking:** Combobox no longer rings itself while something is selected. Pass `active` to opt in, e.g. for an applied filter
  - **Breaking:** StatusDot's `status` prop is now `color`, which also takes the chart colours
  - **Breaking:** Text and Heading are now one Typography, a span unless `as` makes it a `p` or `h1`–`h6`, with the whole type scale in `type`. Set `type` with `as` for a heading, since it no longer follows the level, and `wrap="balance"` if you want it. `type` and `color` take `inherit` to sit inside another Typography, and `family="number"` sets figures in the number font. TextSkeleton takes Typography's types and AvatarSkeleton the Avatar's sizes

## 0.2.0

### Minor Changes

- [#5](https://github.com/monishski/monbon-ui/pull/5) [`a64234b`](https://github.com/monishski/monbon-ui/commit/a64234bac3d4a63f1e2f6d013baefdf53b56398e) Thanks [@monishski](https://github.com/monishski)! - Add `isItemMuted` to `Combobox`, which fades the rows it returns true for. A muted row comes back while highlighted, and its selected check stays clear.

- [#5](https://github.com/monishski/monbon-ui/pull/5) [`c977fbb`](https://github.com/monishski/monbon-ui/commit/c977fbbffa1439aaf80f1f14cdef71b1c26d3206) Thanks [@monishski](https://github.com/monishski)! - Add an `as` prop to `Flex`, `Row` and `Stack`, so they can render as a `span` inside a button or link.

- [#5](https://github.com/monishski/monbon-ui/pull/5) [`cf4c4ed`](https://github.com/monishski/monbon-ui/commit/cf4c4edc0a1e86f47befa6f758725952611530cc) Thanks [@monishski](https://github.com/monishski)! - Add the List component: `List` and `ListItem`, which takes `label`, `description`, `start` and `end` props. Rows can render as buttons or links, with `active` and `muted` states.

## 0.1.0

### Minor Changes

- First release ([#1](https://github.com/monishski/monbon-ui/pull/1), [#2](https://github.com/monishski/monbon-ui/pull/2)).
  - Design tokens for colour, typography and layout, split into primitives and semantics, with light and dark themes. One stylesheet, `@monbon-ui/react/styles.css`, brings in the tokens and their Tailwind theme mappings.
  - Primitive components built on Base UI and React Aria: Avatar, Badge, Button, IconButton, Calendar, RangeCalendar, Combobox, DateInput, DatePicker, DateRangeInput, DateRangePicker, Divider, Field, Row and Stack, Heading, Text, Input, Label, Menu, Popover, ScrollArea, Select, Skeleton, Spinner, StatusDot, Surface, Switch, Thumbnail and Tooltip.
  - `cn`, `useDebouncedValue` and the date range preset helpers.
