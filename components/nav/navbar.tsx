import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import Link from "next/link";
import { type ReactNode } from "react";

interface NavbarProps {
  activeItem?: "courses" | "my-learning";
  className?: string;
  rightSlot?: ReactNode;
}

export function Navbar({
  activeItem = "courses",
  className,
  rightSlot,
}: NavbarProps) {
  return (
    <nav
      className={cn(
        "flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-6",
        className
      )}
      aria-label="Main navigation"
    >
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center">
          <Logo size={28} />
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/courses"
            className={cn(
              "text-body font-medium transition-colors",
              activeItem === "courses"
                ? "text-primary-500"
                : "text-neutral-900 hover:text-neutral-700"
            )}
          >
            Courses
          </Link>
          <Link
            href="/my-learning"
            className={cn(
              "text-body font-medium transition-colors",
              activeItem === "my-learning"
                ? "text-primary-500"
                : "text-neutral-900 hover:text-neutral-700"
            )}
          >
            My Learning
          </Link>
        </div>
      </div>

      {rightSlot && (
        <div className="flex items-center gap-4">{rightSlot}</div>
      )}
    </nav>
  );
}
