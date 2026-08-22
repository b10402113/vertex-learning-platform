import { cn } from "@/lib/utils";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Layers } from "lucide-react";
import Link from "next/link";
import { type ReactNode } from "react";

interface CourseCardProps {
  title: string;
  description: string;
  level: string;
  duration: string;
  moduleCount: number;
  href: string;
  logoInitial?: string;
  logo?: ReactNode;
  className?: string;
}

export function CourseCard({
  title,
  description,
  level,
  duration,
  moduleCount,
  href,
  logoInitial = "V",
  logo,
  className,
}: CourseCardProps) {
  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader>
        <div className="mb-3 flex h-10 w-10 items-center justify-center overflow-hidden rounded-md">
          {logo ?? (
            <div className="flex h-full w-full items-center justify-center bg-neutral-900 text-white text-body font-semibold">
              {logoInitial}
            </div>
          )}
        </div>
        <h3 className="text-heading-3 text-neutral-900">{title}</h3>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-body text-neutral-500 line-clamp-2">{description}</p>
      </CardContent>
      <CardFooter>
        <div className="flex items-center gap-3 text-small text-neutral-500">
          <Badge variant="lesson">{level}</Badge>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {duration}
          </span>
          <span className="flex items-center gap-1">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            {moduleCount} modules
          </span>
        </div>
        <Link
          href={href}
          className="text-small font-medium text-primary-500 hover:text-primary-600"
        >
          View Course →
        </Link>
      </CardFooter>
    </Card>
  );
}
