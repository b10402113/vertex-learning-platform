"use client";

import { cn } from "@/lib/utils";
import { Search } from "lucide-react";

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onValueChange?: (value: string) => void;
}

export function SearchInput({
  className,
  placeholder = "Search courses, lessons, topics...",
  onValueChange,
  ...props
}: SearchInputProps) {
  return (
    <div className="relative w-full">
      <label htmlFor="search-input" className="sr-only">
        Search
      </label>
      <Search
        className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500"
        aria-hidden="true"
      />
      <input
        id="search-input"
        type="text"
        placeholder={placeholder}
        onChange={(e) => onValueChange?.(e.target.value)}
        className={cn(
          "h-11 w-full rounded-md border border-neutral-200 bg-white pl-12 pr-20",
          "text-body text-neutral-900 placeholder:text-neutral-500",
          "transition-colors duration-150",
          "focus:border-primary-400 focus:outline-none",
          className
        )}
        {...props}
      />
      <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] text-neutral-500">
        ⌘K
      </kbd>
    </div>
  );
}
