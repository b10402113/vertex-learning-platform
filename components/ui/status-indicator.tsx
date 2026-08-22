import { cn } from "@/lib/utils";
import {
  CheckCircle,
  Play,
  Lock,
  Loader,
} from "lucide-react";

type Status = "in-progress" | "completed" | "now-playing" | "locked";

interface StatusIndicatorProps {
  status: Status;
  label?: string;
  className?: string;
}

const statusConfig: Record<
  Status,
  { icon: typeof CheckCircle; color: string; ringColor: string; label: string }
> = {
  "in-progress": {
    icon: Loader,
    color: "text-primary-500",
    ringColor: "border-primary-500",
    label: "In Progress",
  },
  completed: {
    icon: CheckCircle,
    color: "text-success",
    ringColor: "border-success",
    label: "Completed",
  },
  "now-playing": {
    icon: Play,
    color: "text-primary-500",
    ringColor: "border-primary-500",
    label: "Now Playing",
  },
  locked: {
    icon: Lock,
    color: "text-neutral-500",
    ringColor: "border-neutral-300",
    label: "Locked",
  },
};

export function StatusIndicator({
  status,
  label,
  className,
}: StatusIndicatorProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full border-2",
          config.ringColor
        )}
      >
        <Icon className={cn("h-4 w-4", config.color)} aria-hidden="true" />
      </div>
      <span className="text-body text-neutral-700">
        {label ?? config.label}
      </span>
    </div>
  );
}
