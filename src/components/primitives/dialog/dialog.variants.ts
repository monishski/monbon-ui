import type { VariantProps } from "tailwind-variants";

import { tv } from "../../../utils/tv";

export const dialogVariants = tv({
  slots: {
    overlay: [
      "bg-overlay fixed inset-0 z-50",
      "data-open:animate-in data-closed:animate-out",
      "data-closed:fade-out-0 data-open:fade-in-0",
    ],
    viewport: "fixed inset-0 z-50 flex items-center justify-center p-4",
    popup: [
      "group/dialog relative flex max-h-full w-full max-w-100 flex-col overflow-hidden",
      "bg-panel border-default-line rounded-container border shadow-xl outline-hidden",
      "data-open:animate-in data-closed:animate-out",
      "data-closed:fade-out-0 data-open:fade-in-0",
      "data-closed:zoom-out-95 data-open:zoom-in-95",
    ],
    closeButton: "absolute top-4 right-4",
    header: "px-6 py-4 group-data-close-button/dialog:pr-14",
    // As tall as the close button, so the two line up
    title: "min-h-element-md content-center",
    body: "group/body flex min-h-0 flex-col",
    // Without a header, the body has its own top padding, which clears the
    // close button when there is one
    bodyContent: [
      "px-6 pb-6 group-first/body:pt-6",
      "group-data-close-button/dialog:group-first/body:pt-14",
    ],
    footer: "bg-app p-3",
  },
});

export type DialogVariantsProps = VariantProps<typeof dialogVariants>;
