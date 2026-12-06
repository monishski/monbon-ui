---
"@monbon-ui/react": minor
---

- Add Table and its parts: `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead` and `TableCell`. The table scrolls itself without a scrollbar, with a sticky header and a row-tall scroll fade below it, and shrinks in a flex column so what sits above and below keeps its height. `TableHead` becomes a sort button when given `onSort`, which `disabled` stops sorting, and `muted` dims its label, and `align="end"` lines a header up with right-aligned cells. `TableRow` highlights on hover unless `hoverable={false}`, as for skeleton rows
- Add `TextCell`, `NumericCell` and `DateCell` for what goes in a table cell. `TextCell` truncates, `NumericCell` sets figures in the number font aligned right, and `DateCell` formats an ISO date as "2 Dec 2026" in the reader's locale
- Add `Checkbox`, on Base UI's, at 16px. Its fill grows from the middle as the tick draws in, and `indeterminate` shows a minus for a partly ticked group. With `aria-invalid` it gets the error ring, and fills with the error colour when ticked
- Add `SortableCheckList`, a list whose rows can be ticked, with a tick on the right as in Select, and dragged into a new order with the pointer or keyboard. Pass `items` in order with `onReorder`, `checkedIds` with `onCheckedIdsChange`, and `uncheckableIds` for rows whose tick stays as it is, with no hover, but which can still move
- Add `Pagination`, controlled with `page` (from 1), `pageCount` and `onPageChange`. It shows the first and last pages and the current one with one either side, in at most 7 slots, so the arrows stay put as you page
- Add `ChipSkeleton`, which holds a chip's place while its value loads
- `Chip`'s `onDismiss` is now optional, so a chip can show a value with no X
- `Typography`'s `truncate` now works in any parent, not just in a flex layout
- Labels (`typography-label`) are now semibold rather than medium, so they stand out more from body text
- ScrollArea's top fade can start lower down, set by `--scroll-area-inset-top`
