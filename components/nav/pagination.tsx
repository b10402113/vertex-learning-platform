import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  current: number;
  total: number;
  className?: string;
}

function generatePages(current: number, total: number): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "...")[] = [];

  pages.push(1);

  if (current > 3) {
    pages.push("...");
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) {
    pages.push("...");
  }

  pages.push(total);

  return pages;
}

export function Pagination({ current, total, className }: PaginationProps) {
  const pages = generatePages(current, total);

  return (
    <nav aria-label="Pagination" className={cn(className)}>
      <ul className="flex items-center gap-1">
        <li>
          <button
            disabled={current === 1}
            className="flex h-9 w-9 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        </li>

        {pages.map((page, index) => (
          <li key={`${page}-${index}`}>
            {page === "..." ? (
              <span className="flex h-9 w-9 items-center justify-center text-small text-neutral-500">
                ...
              </span>
            ) : (
              <button
                aria-current={page === current ? "page" : undefined}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-md text-small font-medium transition-colors",
                  page === current
                    ? "border border-primary-500 text-primary-500"
                    : "text-neutral-700 hover:bg-neutral-100"
                )}
              >
                {page}
              </button>
            )}
          </li>
        ))}

        <li>
          <button
            disabled={current === total}
            className="flex h-9 w-9 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
