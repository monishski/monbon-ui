# @monbon-ui/react

## 0.6.0

### Minor Changes

- [#15](https://github.com/monishski/monbon-ui/pull/15) [`4f24a37`](https://github.com/monishski/monbon-ui/commit/4f24a371a30de5d06ef07fca28d6c310d977b145) Thanks [@monishski](https://github.com/monishski)! - Button and IconButton get an `error` variant, an outline in error colours for the action of a failed state such as "Try again"

- [#15](https://github.com/monishski/monbon-ui/pull/15) [`3bff390`](https://github.com/monishski/monbon-ui/commit/3bff3906b4e85c9237d188c2c30fc1b7190aab4a) Thanks [@monishski](https://github.com/monishski)! - DataTable takes a `minWidth` class: in a narrower space the table scrolls sideways instead of squeezing its columns until they overlap. Table rows are shorter (`h-12`), fitting an avatar or a line with a smaller one below it

- [#15](https://github.com/monishski/monbon-ui/pull/15) [`4f24a37`](https://github.com/monishski/monbon-ui/commit/4f24a371a30de5d06ef07fca28d6c310d977b145) Thanks [@monishski](https://github.com/monishski)! - EmptyState's variants are now `outline` (the default: a panel with a dashed border), `plain` (no fill or border) and `error`; the grey `placeholder` variant is gone, from Surface too, and Surface gets `plain` and `outline`. EmptyState also takes a `description` and an `xl` size for a whole page, rounded like a page's panel. Its icon no longer sits on a tinted background: it's larger, with a line of the same width on screen however large it is (1.5px, 2px at xl). The error variant's icon is now ServerCrash, and its description is in error colours

### Patch Changes

- [#15](https://github.com/monishski/monbon-ui/pull/15) [`4f24a37`](https://github.com/monishski/monbon-ui/commit/4f24a371a30de5d06ef07fca28d6c310d977b145) Thanks [@monishski](https://github.com/monishski)! - A Spinner inside a Button takes the button's text colour, so it's red in a destructive button

- [#15](https://github.com/monishski/monbon-ui/pull/15) [`4f24a37`](https://github.com/monishski/monbon-ui/commit/4f24a371a30de5d06ef07fca28d6c310d977b145) Thanks [@monishski](https://github.com/monishski)! - `cn` and the components' className merging know the library's radius (`rounded-container`, `rounded-element-*`, …) and `typography-*` classes, so a className that sets one replaces the component's own instead of both applying

## 0.5.0

### Minor Changes

- [#13](https://github.com/monishski/monbon-ui/pull/13) [`a6af76f`](https://github.com/monishski/monbon-ui/commit/a6af76f8ee1efb1fbb54ccf0f53fb773fec1a9e0) Thanks [@monishski](https://github.com/monishski)! - - Add `Dialog`, on Base UI's. Open it from a `DialogTrigger`, or control it with `open` and `onOpenChange`. `DialogContent` is 400px wide with the overlay built in, and a close button in the corner with `showCloseButton`. It takes a `DialogHeader`, for the `DialogTitle`, level with the close button, and the `DialogDescription`, a `DialogBody`, which scrolls when the dialog is taller than the screen, and a `DialogFooter` for the actions, below a divider. Leave the header out for centred content. `DialogTitle` and `DialogDescription` take Typography's props, such as `align`, and `DialogClose` closes it from any button
  - Add `Stepper` and `Step`, a list of steps with a line joining them. A step takes a `title`, a `description` and a `status` (`upcoming`, `current`, `complete` or `error`), shown as an icon that's named for screen readers. `variant="dot"` swaps the icons for accent-coloured dots, for steps that are only being listed. `end` puts something on the right of a step, level with its title, such as a time or a count
  - Add `contentClassName` to `ScrollArea`, for styling its content, such as with padding, without a wrapper
  - Add `color="warning"` to `Icon`, for an icon that flags something to check
  - Add `as="button"` to `Icon`, for an icon that's pressed, such as a screen's main icon that sets off confetti. It takes a button's props, such as `onClick` and `disabled`, and needs a `label` to name it
  - Add `size="display"` to `Icon`, 64px with a thinner stroke, for a screen's main icon above its heading, the size of a `2xl` Spinner
  - Add `color` to `Spinner`: `default`, `muted`, or `accent` for something the user is waiting on. A `2xl` size, 64px, is for a spinner that stands in for a page's main icon
  - Add `Link`, text that's underlined on hover, with none of a button's padding. It's an `a` by default; render it as your router's link with `render={<NextLink href="/" />}`. `as="button"` makes it a button for an action, which takes a button's props, such as `disabled`, and doesn't submit a form. `size` matches Button's, and the underline runs under an icon after the text too
  - Remove Button's `variant="link"`. Use `Link` instead
  - Add `Confetti`, copied from Magic UI's, on canvas-confetti: a canvas that bursts when it mounts (`manualstart` stops that), with a `fire(options)` on its `ref` for more. `options` takes canvas-confetti's, such as `origin`, `particleCount` and `disableForReducedMotion`. `shapeFromText({ text: "🎈" })` makes a shape from an emoji, for `options.shapes`
  - Tooltip text now wraps with `text-wrap: pretty` instead of `balance`, so a tooltip of several lines no longer leaves space either side of its text

## 0.4.0

### Minor Changes

- [#9](https://github.com/monishski/monbon-ui/pull/9) [`d7b5290`](https://github.com/monishski/monbon-ui/commit/d7b5290cdb7a7eeaca60a8eeb03466ed760ee9a8) Thanks [@monishski](https://github.com/monishski)! - - Add Table and its parts: `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead` and `TableCell`. The table scrolls itself without a scrollbar, with a sticky header and a row-tall scroll fade below it, and shrinks in a flex column so what sits above and below keeps its height. `TableHead` becomes a sort button when given `onSort`, which `disabled` stops sorting, and `muted` dims its label, and `align="end"` lines a header up with right-aligned cells. `TableRow` highlights on hover unless `hoverable={false}`, as for skeleton rows
  - Add `TextCell`, `NumericCell` and `DateCell` for what goes in a table cell. `TextCell` truncates, `NumericCell` sets figures in the number font aligned right, and `DateCell` formats an ISO date as "2 Dec 2026" in the reader's locale
  - Add `Checkbox`, on Base UI's, at 16px. Its fill grows from the middle as the tick draws in, and `indeterminate` shows a minus for a partly ticked group. With `aria-invalid` it gets the error ring, and fills with the error colour when ticked
  - Add `SortableCheckList`, a list whose rows can be ticked, with a tick on the right as in Select, and dragged into a new order with the pointer or keyboard. Pass `items` in order with `onReorder`, `checkedIds` with `onCheckedIdsChange`, and `uncheckableIds` for rows whose tick stays as it is, with no hover, but which can still move
  - Add `Pagination`, controlled with `page` (from 1), `pageCount` and `onPageChange`. It shows the first and last pages and the current one with one either side, in at most 7 slots, so the arrows stay put as you page
  - Add `DataTable`, on TanStack Table. `useDataTable` and `createDataTableColumnHelper` set up sorting, paging, hiding and reordering columns, with `meta` giving a column its label, width and alignment, and `showInPicker: false` leaving it out of the Columns picker. Undefined values sort last in both directions. `DataTable` renders the table with sortable headers, which only sort while there are rows, and dim and drop their arrow when there are none, a skeleton row per row of the page while `isLoading`, and the `empty` or `error` content filling the body below the header. `DataTablePagination` is the table's footer, with "51–100 of 142" beside `Pagination`. `DataTableColumnsPicker` is a Columns field that opens like Select, listing the columns to show, hide and drag into order, with a Reset. The last column shown can't be hidden. The TanStack state types (`SortingState`, `PaginationState`, `ColumnVisibilityState`, `ColumnOrderState`) are exported too
  - Add `EmptyState`, for an area with nothing to show because it's empty or failed to load. `variant="error"` gives it the error colours, and each variant has its own icon, which `icon` replaces. `message` is clamped at two lines, `action` takes a Button below it, and `size="lg"` scales it up for a larger area such as a table's body. It fills its parent unless given a height
  - Add the `--size-element-xl` to `--size-element-6xl` tokens (40px to 60px, 4px apart), with their radii, and `Icon` sizes `xl` to `6xl` that use them
  - Add `ChipSkeleton`, which holds a chip's place while its value loads
  - `Chip`'s `onDismiss` is now optional, so a chip can show a value with no X
  - `Typography`'s `truncate` now works in any parent, not just in a flex layout
  - Labels (`typography-label`) are now semibold rather than medium, so they stand out more from body text
  - ScrollArea's top fade can start lower down, set by `--scroll-area-inset-top`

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
