---
"@monbon-ui/react": patch
---

`cn` and the components' className merging know the library's radius (`rounded-container`, `rounded-element-*`, …) and `typography-*` classes, so a className that sets one replaces the component's own instead of both applying
