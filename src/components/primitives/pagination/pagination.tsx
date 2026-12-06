import type { ComponentProps } from "react";
import { ChevronLeft, ChevronRight, Ellipsis } from "lucide-react";

import { Button, IconButton } from "../button";
import { paginationVariants } from "./pagination.variants";

function getPaginationRange({ page, pageCount }: { page: number; pageCount: number }) {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, "end-ellipsis", pageCount] as const;
  if (page >= pageCount - 3)
    return [
      1,
      "start-ellipsis",
      pageCount - 4,
      pageCount - 3,
      pageCount - 2,
      pageCount - 1,
      pageCount,
    ] as const;

  return [
    1,
    "start-ellipsis",
    page - 1,
    page,
    page + 1,
    "end-ellipsis",
    pageCount,
  ] as const;
}

export type PaginationProps = Omit<ComponentProps<"nav">, "children"> & {
  // From 1
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
};

export function Pagination({ page, pageCount, onPageChange, ...props }: PaginationProps) {
  const { content, button, ellipsis } = paginationVariants();

  return (
    <nav aria-label="Pagination" data-slot="pagination" {...props}>
      <ul data-slot="pagination-content" className={content()}>
        <li>
          <IconButton
            variant="ghost"
            size="sm"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
            data-slot="pagination-previous"
          >
            <ChevronLeft />
          </IconButton>
        </li>
        {getPaginationRange({ page, pageCount }).map((item) => (
          <li key={item}>
            {typeof item === "number" ? (
              <Button
                variant="ghost"
                size="sm"
                active={item === page}
                onClick={() => onPageChange(item)}
                aria-current={item === page ? "page" : undefined}
                data-slot="pagination-button"
                className={button()}
              >
                {item}
              </Button>
            ) : (
              // NOTE: Hidden from screen readers, which hear the page numbers either side
              <span aria-hidden data-slot="pagination-ellipsis" className={ellipsis()}>
                <Ellipsis />
              </span>
            )}
          </li>
        ))}
        <li>
          <IconButton
            variant="ghost"
            size="sm"
            disabled={page >= pageCount}
            onClick={() => onPageChange(page + 1)}
            aria-label="Next page"
            data-slot="pagination-next"
          >
            <ChevronRight />
          </IconButton>
        </li>
      </ul>
    </nav>
  );
}
