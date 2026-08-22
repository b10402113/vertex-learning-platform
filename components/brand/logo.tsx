import { cn } from "@/lib/utils";

interface LogoProps {
  size?: number;
  className?: string;
  showWordmark?: boolean;
}

export function Logo({ size = 32, className, showWordmark = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Downward triangle (orange) */}
        <path
          d="M16 4L28 28H4L16 4Z"
          fill="#F97316"
        />
        {/* Notched inner V (white cutout) */}
        <path
          d="M16 10L22 22H10L16 10Z"
          fill="white"
        />
      </svg>
      {showWordmark && (
        <span className="text-heading-2 font-semibold tracking-tight text-neutral-900">
          Vertex
        </span>
      )}
    </div>
  );
}
