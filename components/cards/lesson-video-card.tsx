import { cn } from "@/lib/utils";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";
import Link from "next/link";

interface LessonVideoCardProps {
  title: string;
  description: string;
  courseName: string;
  moduleLabel: string;
  lessonLabel: string;
  duration: string;
  startSeconds?: number;
  href: string;
  className?: string;
}

export function LessonVideoCard({
  title,
  description,
  courseName,
  moduleLabel,
  lessonLabel,
  duration,
  startSeconds = 0,
  href,
  className,
}: LessonVideoCardProps) {
  const startTime = formatTime(startSeconds);

  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader>
        <Badge variant="video" className="mb-2 w-fit">VIDEO</Badge>
        <h3 className="text-heading-3 text-neutral-900">{title}</h3>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-body text-neutral-500 line-clamp-2">{description}</p>
        <p className="mt-2 text-small text-neutral-500">
          {courseName} — {moduleLabel}
        </p>
      </CardContent>
      <CardFooter>
        <span className="text-small text-neutral-500">
          {lessonLabel} · {duration}
        </span>
        <Link
          href={`${href}?t=${startSeconds}`}
          className="inline-flex items-center gap-1.5 text-small font-medium text-primary-500 hover:text-primary-600"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" fill="currentColor" />
          Watch from {startTime}
        </Link>
      </CardFooter>
    </Card>
  );
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
