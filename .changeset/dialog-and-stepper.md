---
"@monbon-ui/react": minor
---

- Add `Dialog`, on Base UI's. Open it from a `DialogTrigger`, or control it with `open` and `onOpenChange`. `DialogContent` is 400px wide with the overlay built in, and a close button in the corner with `showCloseButton`. It takes a `DialogHeader`, for the `DialogTitle`, level with the close button, and the `DialogDescription`, a `DialogBody`, which scrolls when the dialog is taller than the screen, and a `DialogFooter` for the actions, below a divider. Leave the header out for centred content. `DialogTitle` and `DialogDescription` take Typography's props, such as `align`, and `DialogClose` closes it from any button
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
