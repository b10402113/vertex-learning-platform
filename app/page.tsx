import { Navbar } from "@/components/nav/navbar";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { CourseCard } from "@/components/cards/course-card";
import { ChartDecoration } from "@/components/home/chart-decoration";
import { ArrowRight, Bell, Star } from "lucide-react";
import Link from "next/link";

function NextJsLogo() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="6" fill="#0F172A" />
      <path
        d="M21.78 13L14 27H16.36L18.82 22.18L24.04 27H27.04L19.74 13H21.78ZM22.54 15.4L25.42 21.58L20.14 16.78L22.54 15.4Z"
        fill="white"
      />
    </svg>
  );
}

function DockerLogo() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="6" fill="#F1F5F9" />
      <path
        d="M31.5 17.5H29.5V15.5H27.5V17.5H25.5V15.5H23.5V17.5H21.5V15.5H19.5V17.5H17.5V15.5H15.5V17.5H13.5V15.5H11.5V17.5H9.5V19.5H11.5V21.5H13.5V19.5H15.5V21.5H17.5V19.5H19.5V21.5H21.5V19.5H23.5V21.5H25.5V19.5H27.5V21.5H29.5V19.5H31.5V17.5ZM14.5 23.5H12.5V25.5H14.5V23.5ZM18.5 23.5H16.5V25.5H18.5V23.5ZM22.5 23.5H20.5V25.5H22.5V23.5ZM26.5 23.5H24.5V25.5H26.5V23.5ZM30.5 23.5H28.5V25.5H30.5V23.5Z"
        fill="#2496ED"
      />
      <path
        d="M28.5 28.5C29.88 28.5 31 27.38 31 26V24H28.5V28.5Z"
        fill="#2496ED"
      />
    </svg>
  );
}

function TypeScriptLogo() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="6" fill="#3178C6" />
      <text
        x="20"
        y="26"
        textAnchor="middle"
        fill="white"
        fontFamily="var(--font-inter), sans-serif"
        fontSize="16"
        fontWeight="600"
      >
        TS
      </text>
    </svg>
  );
}

const featuredCourses = [
  {
    title: "Next.js for Production",
    description: "Build scalable, high-performance web applications with Next.js.",
    level: "Intermediate",
    duration: "18h 24m",
    moduleCount: 12,
    href: "/courses/nextjs-for-production",
    logo: <NextJsLogo />,
  },
  {
    title: "Docker Essentials",
    description: "Containerize applications and streamline your development workflow.",
    level: "Beginner",
    duration: "10h 12m",
    moduleCount: 8,
    href: "/courses/docker-essentials",
    logo: <DockerLogo />,
  },
  {
    title: "TypeScript Deep Dive",
    description: "Go beyond the basics and write safer, more expressive code.",
    level: "Intermediate",
    duration: "14h 36m",
    moduleCount: 10,
    href: "/courses/typescript-deep-dive",
    logo: <TypeScriptLogo />,
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header>
        <Navbar
          activeItem="courses"
          rightSlot={
            <>
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" aria-hidden="true" />
              </button>
              <div
                className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 text-small font-medium text-neutral-700"
                aria-hidden="true"
              >
                JD
              </div>
            </>
          }
        />
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="flex flex-col items-center px-6 pt-16 pb-12 text-center">
          <span className="mb-6 text-small font-semibold uppercase tracking-[0.15em] text-primary-500">
            Intelligent Learning
          </span>
          <h1 className="max-w-2xl text-display-1 text-neutral-900">
            Search your learning in plain English.
          </h1>
          <p className="mt-5 max-w-xl text-body-lg text-neutral-700">
            Vertex understands what you want to learn and finds the exact
            lessons across all your courses.
          </p>
          <Button
            variant="primary"
            size="lg"
            className="mt-8 gap-2 px-6"
            asChild
          >
            <Link href="/courses">
              Explore Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>

          <div className="mt-10 w-full max-w-2xl">
            <SearchInput
              size="lg"
              placeholder="Ask anything about your learning..."
            />
          </div>
        </section>

        {/* All Courses */}
        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-display-2 text-neutral-900">All Courses</h2>
            <Link
              href="/courses"
              className="text-body font-medium text-primary-500 transition-colors hover:text-primary-600"
            >
              View all courses →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.href}
                title={course.title}
                description={course.description}
                level={course.level}
                duration={course.duration}
                moduleCount={course.moduleCount}
                href={course.href}
                logo={course.logo}
              />
            ))}
          </div>
        </section>

        {/* Footer banner + decoration */}
        <section className="pt-16">
          <div className="flex items-center justify-center gap-2 pb-8">
            <Star
              className="h-4 w-4 text-primary-500"
              fill="currentColor"
              aria-hidden="true"
            />
            <span className="text-body text-neutral-700">
              New courses and lessons added every week.
            </span>
          </div>
          <ChartDecoration />
        </section>
      </main>
    </div>
  );
}
