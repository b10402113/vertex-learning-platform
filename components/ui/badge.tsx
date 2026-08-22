import { cn } from "@/lib/utils";

type BadgeVariant = "video" | "lesson" | "popular";

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  video: "bg-primary-100 text-primary-500",
  lesson: "bg-[#EEF0FE] text-[#4F46E5]",
  popular: "bg-primary-100 text-primary-500 font-semibold",
};

export function Badge({
  variant = "video",
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-sm)] px-2 py-0.5",
        "text-[11px] font-medium uppercase tracking-wider",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
