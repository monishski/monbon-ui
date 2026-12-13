# monbon (`@monbon-ui/react`)

A React component library built on headless libraries and styled with Tailwind CSS v4 and tailwind-variants, published to npm as `@monbon-ui/react`.

Apps that use it should ideally not create primitives of their own. When an app needs a component, prop or variant that's missing, it's added here and released.

- Storybook (Chromatic): https://main--6af065bc0758bab4249d54f3.chromatic.com
- npm: https://www.npmjs.com/package/@monbon-ui/react

## Stack

- React 19 (peer), TypeScript (strict, `verbatimModuleSyntax`)
- Headless libraries, picked per component for what fits it best:
  - Base UI (`@base-ui/react`) for most components
  - React Aria Components for dates and calendars (with `@internationalized/date`'s `CalendarDate` end to end) and for the drag-and-drop `SortableCheckList`
  - TanStack Table for `DataTable`, TanStack Virtual for long lists

  Another library can join when it fits a component better than these.

- Tailwind CSS v4 (peer) and tailwind-variants, through our own `tv` and `cn` (`src/utils`)
- lucide-react for icons
- tsdown for the build, Storybook 10 + Vitest (browser mode, Playwright) for the stories and their tests, Changesets for releases

## Commands

pnpm only (the version is pinned in `packageManager`).

```sh
pnpm storybook        # http://localhost:6006
pnpm test             # runs every story as a test in headless Chromium
pnpm typecheck
pnpm lint
pnpm exec prettier . --check
pnpm build            # dist/
pnpm changeset        # describe a change for the next release
```

Run `npx playwright install chromium` once, before the first `pnpm test`. CI (`.github/workflows/ci.yml`) runs typecheck, lint, the Prettier check, build, the story tests and Chromatic on every PR. Run the same before saying something is done.

## Layout

```
src/
  index.ts                     the package's only entry: cn, date helpers, useDebouncedValue,
                               then everything from primitives/ and composites/
  components/
    primitives/<name>/         one folder per component
    primitives/index.ts        export * from each folder, alphabetical
    composites/<name>/         built from several primitives plus a library (DataTable on TanStack Table)
    composites/index.ts
  hooks/                       shared hooks (useDebouncedValue)
  utils/                       tv.ts, cn.ts, tailwind-variants.ts (getVariantProps), date.ts, object.ts, validity.ts
  types/utils.ts               PolymorphicProps, PropsToVariants
  styles/                      the tokens, shipped as CSS source
stories/
  primitives/<name>.stories.tsx
  composites/<name>.stories.tsx
  docs/                        Introduction and the Foundations pages (colours, typography, layout)
  utils/                       getVariantArgTypes, sample images
.storybook/                    Tailwind via Vite, dark/light theme toggle, sidebar order
.changeset/                    pending changesets
```

## Conventions

The conventions are agent skills, installed with `npx skills add monishski/skills` ([monishski/skills](https://github.com/monishski/skills)). Load the matching skill before writing code:

| Skill                                                                       | Use when                                                                    |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `component-library`                                                         | Creating or changing a component, a `.variants.ts` file, a token or a story |
| `react-components`                                                          | Component structure, state and props                                        |
| `typescript-style`                                                          | Any TS/TSX: helper naming, constants, types, control flow, comments         |
| `tailwind-styling`                                                          | Choosing classes and tokens                                                 |
| `git-commit-messages`, `branching-nomenclature`, `pull-request-conventions` | Commits, branches and PRs                                                   |

What follows is what the skills can't know about this repo.

### Components

- A component's folder holds `<name>.tsx`, `<name>.variants.ts` and an `index.ts` that exports the component, its props type, its variants and its variant props type. Add the folder to `primitives/index.ts` (or `composites/index.ts`). Anything not exported from `src/index.ts` isn't public.
- Split variant props from the rest with `getVariantProps` (`src/utils/tailwind-variants.ts`). It and `getObjectKeys` hold the casts that the library types need, so components don't cast.
- Import `tv` from `src/utils/tv`, not from `tailwind-variants`: ours teaches tailwind-merge that `ring-focus` is a ring width.
- Newer components are plain functions that take `ref` as a prop (React 19).
- tsdown builds one output file per source file and keeps each file's `"use client"` directive, so add it to a file that needs it.

### Tokens

`src/styles` is the source of truth:

- `colors.primitives.css`: the colour scales, named after the colour (`coral`, `gray`, …).
- `colors.semantics.css`: the role scales `accent`, `default`, `neutral`, `error`, `negative`, `positive`, `success`, `warning` and `info`, the chart colours, and the app background, panel, overlay and shadow.
- `typography.*.css`: the `typography-*` utilities (`heading-1…6`, `display-1…6`, `body-xs…lg`, `label`, `supporting`, `code`, `large`).
- `layout.*.css`: element sizes (`h-element-md`), radii by role (`element-*`, `menu-*`, `container`), and the padding they nest in.
- `utilities.css`: custom utilities (`font-number`, `scrollbar-hide`, `scroll-area-overflow-mask`).
- `styles.css` imports them all, and its `@source "../components"` lets the app's Tailwind build find the classes used in `dist`. The CSS ships as source, so the app compiles it.
- Dark mode follows a `dark` class on a parent.

### Stories

- Stories import from `../../src/components/...`, not the package entry.
- Groups are Action, Content, Feedback, Form, Layout, Overlay, Table and Typography (`Components/<Group>/<Name>`). A new group also goes in the `storySort` order in `.storybook/preview.tsx`.
- Build variant argTypes with `getVariantArgTypes` (`stories/utils/storybook.ts`). Sample images are the inline SVGs in `stories/utils/images.ts`, so tests don't depend on outside URLs.
- Every story is also a test (`pnpm test`; accessibility issues show as warnings, not failures), and Chromatic snapshots the stories a change can affect. Visual changes are reviewed in Chromatic and don't fail CI.

## Releasing

- A PR that changes the package adds a changeset (`pnpm changeset`, `minor` while on 0.x), written for the library's users like the entries in `CHANGELOG.md`. Docs, stories or CI changes alone don't need one.
- Merging to `main` makes `release.yml` open or update a `build/release` PR. Merging that PR publishes to npm through trusted publishing (OIDC, no stored token).
- If publishing fails with `E404 … PUT`, the trusted publisher entry on npmjs.com has expired. With `E403 OIDC permission denied`, the entry only allows staging and needs "npm publish" ticked. After fixing either, rerun the failed job.

## Known gaps

Some code predates the skills. Don't copy it into new code, and don't refactor it as a side effect of other work:

- Classes that several components share are repeated in each one. The right abstraction is a shared class name (a utility in `utilities.css`), not importing another component's variants. That's still to do.
- Button, IconButton, Flex, Input, SelectItem and Typography still use `forwardRef`.
- Some stories are named `With…`.
- The helpers in `src/utils` are function declarations rather than arrow functions.

## Git

Follow the git skills above. The pre-commit hook runs lint-staged (ESLint + Prettier) and commit-msg runs commitlint; don't skip them. Line endings are LF (`.gitattributes`).
