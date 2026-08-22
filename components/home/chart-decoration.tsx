import { cn } from "@/lib/utils";

interface ChartDecorationProps {
  className?: string;
}

export function ChartDecoration({ className }: ChartDecorationProps) {
  return (
    <div className={cn("w-full overflow-hidden", className)}>
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FB923C" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {[
          { x: 0, width: 80, height: 80 },
          { x: 96, width: 64, height: 110 },
          { x: 176, width: 80, height: 70 },
          { x: 272, width: 72, height: 95 },
          { x: 360, width: 88, height: 60 },
          { x: 464, width: 64, height: 85 },
          { x: 544, width: 80, height: 55 },
          { x: 640, width: 72, height: 100 },
          { x: 728, width: 88, height: 75 },
          { x: 832, width: 64, height: 115 },
          { x: 912, width: 80, height: 65 },
          { x: 1008, width: 72, height: 90 },
          { x: 1096, width: 88, height: 50 },
          { x: 1200, width: 64, height: 80 },
          { x: 1280, width: 80, height: 100 },
          { x: 1376, width: 64, height: 70 },
        ].map((bar) => (
          <rect
            key={bar.x}
            x={bar.x}
            y={120 - bar.height}
            width={bar.width}
            height={bar.height}
            rx={bar.width / 2}
            fill="url(#chart-gradient)"
          />
        ))}
      </svg>
    </div>
  );
}
