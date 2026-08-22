import { cn } from "@/lib/utils";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

interface LessonCardProps {
  title: string;
  description: string;
  courseName: string;
  moduleLabel: string;
  lessonLabel: string;
  href: string;
  className?: string;
}

export function LessonCard({
  title,
  description,
  courseName,
  moduleLabel,
  lessonLabel,
  href,
  className,
}: LessonCardProps) {
  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader>
        <Badge variant="lesson" className="mb-2 w-fit">LESSON</Badge>
        <h3 className="text-heading-3 text-neutral-900">{title}</h3>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-body text-neutral-500 line-clamp-2">{description}</p>
        <p className="mt-2 text-small text-neutral-500">
          {courseName} — {moduleLabel}
        </p>
      </CardContent>
      <CardFooter>
        <span className="text-small text-neutral-500">{lessonLabel}</span>
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-small font-medium text-primary-500 hover:text-primary-600"
        >
          View lesson
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );
}
