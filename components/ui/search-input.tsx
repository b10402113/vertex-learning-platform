"use client";

import { cn } from "@/lib/utils";
import { Search } from "lucide-react";

interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  onValueChange?: (value: string) => void;
  size?: "md" | "lg";
}

export function SearchInput({
  className,
  placeholder = "Search courses, lessons, topics...",
  onValueChange,
  size = "md",
  ...props
}: SearchInputProps) {
  const isLarge = size === "lg";

  return (
    <div className="relative w-full">
      <label htmlFor="search-input" className="sr-only">
        Search
      </label>
      <Search
        className={cn(
          "absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500",
          isLarge ? "h-6 w-6" : "h-5 w-5"
        )}
        aria-hidden="true"
      />
      <input
        id="search-input"
        type="text"
        placeholder={placeholder}
        onChange={(e) => onValueChange?.(e.target.value)}
        className={cn(
          "w-full border border-neutral-200 bg-white pl-12 text-neutral-900 placeholder:text-neutral-500",
          "transition-colors duration-150",
          "focus:border-primary-400 focus:outline-none",
          isLarge
            ? "h-14 rounded-lg pr-24 text-body-lg"
            : "h-11 rounded-md pr-20 text-body",
          className
        )}
        {...props}
      />
      <kbd
        className={cn(
          "absolute right-3 top-1/2 -translate-y-1/2 rounded border border-neutral-200 bg-neutral-50 text-neutral-500",
          isLarge ? "px-2.5 py-1 text-xs" : "px-2 py-0.5 text-[11px]"
        )}
      >
        ⌘K
      </kbd>
    </div>
  );
}
