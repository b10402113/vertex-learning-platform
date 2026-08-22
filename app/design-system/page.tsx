import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SearchInput } from "@/components/ui/search-input";
import { Select } from "@/components/ui/select";
import { CourseCard } from "@/components/cards/course-card";
import { LessonVideoCard } from "@/components/cards/lesson-video-card";
import { LessonCard } from "@/components/cards/lesson-card";
import { ResourceCard } from "@/components/cards/resource-card";
import { Navbar } from "@/components/nav/navbar";
import { Breadcrumbs } from "@/components/nav/breadcrumbs";
import { Pagination } from "@/components/nav/pagination";
import { Logo } from "@/components/brand/logo";
import {
  Bell,
  Search,
  Play,
  FileText,
  Bookmark,
  BarChart3,
  Clock,
  User,
  ChevronRight,
  ChevronDown,
  CheckCircle,
  Lock,
  ExternalLink,
  Folder,
  Target,
  Eye,
  Grid3x3,
  Accessibility,
} from "lucide-react";

const colors = [
  { name: "Primary 500", hex: "#F97316", class: "bg-primary-500" },
  { name: "Primary 400", hex: "#FB923C", class: "bg-primary-400" },
  { name: "Primary 300", hex: "#FDBA74", class: "bg-primary-300" },
  { name: "Primary 200", hex: "#FED7AA", class: "bg-primary-200" },
  { name: "Primary 100", hex: "#FFEEE5", class: "bg-primary-100" },
  { name: "Neutral 900", hex: "#0F172A", class: "bg-neutral-900" },
  { name: "Neutral 700", hex: "#334155", class: "bg-neutral-700" },
  { name: "Neutral 500", hex: "#64748B", class: "bg-neutral-500" },
  { name: "Neutral 300", hex: "#CBD5E1", class: "bg-neutral-300" },
  { name: "Neutral 200", hex: "#E2E8F0", class: "bg-neutral-200" },
  { name: "Neutral 100", hex: "#F1F5F9", class: "bg-neutral-100" },
  { name: "Neutral 50", hex: "#FAFAFC", class: "bg-neutral-50" },
];

const typeScale = [
  { name: "Display 1", font: "Playfair Display", size: "48/56", weight: "Bold", use: "Hero titles" },
  { name: "Display 2", font: "Playfair Display", size: "36/44", weight: "Bold", use: "Section titles" },
  { name: "Heading 1", font: "Inter", size: "28/36", weight: "Semibold", use: "Page headings" },
  { name: "Heading 2", font: "Inter", size: "22/30", weight: "Semibold", use: "Section headings" },
  { name: "Heading 3", font: "Inter", size: "18/26", weight: "Medium", use: "Card titles" },
  { name: "Body Large", font: "Inter", size: "16/24", weight: "Regular", use: "Lead paragraphs" },
  { name: "Body", font: "Inter", size: "14/20", weight: "Regular", use: "Default text" },
  { name: "Small", font: "Inter", size: "12/16", weight: "Regular", use: "Captions, labels" },
];

const spacingValues = [
  { name: "4px", value: "0.25rem", size: 4 },
  { name: "8px", value: "0.5rem", size: 8 },
  { name: "12px", value: "0.75rem", size: 12 },
  { name: "16px", value: "1rem", size: 16 },
  { name: "24px", value: "1.5rem", size: 24 },
  { name: "32px", value: "2rem", size: 32 },
  { name: "40px", value: "2.5rem", size: 40 },
  { name: "48px", value: "3rem", size: 48 },
  { name: "64px", value: "4rem", size: 64 },
];

const radii = [
  { name: "xs", value: "4px" },
  { name: "sm", value: "8px" },
  { name: "md", value: "12px" },
  { name: "lg", value: "16px" },
  { name: "xl", value: "24px" },
  { name: "full", value: "9999px" },
];

const shadows = [
  { name: "sm", value: "0 1px 2px 0 rgba(15,23,42,0.05)" },
  { name: "md", value: "0 4px 12px -2px rgba(15,23,42,0.08)" },
  { name: "lg", value: "0 12px 24px -4px rgba(15,23,42,0.10)" },
  { name: "xl", value: "0 20px 40px -8px rgba(15,23,42,0.12)" },
];

const outlineIcons = [
  Bell, Search, Play, FileText, Bookmark, BarChart3, Clock, User,
  ChevronRight, ChevronDown, CheckCircle, Lock, ExternalLink,
  Folder, Target, Eye, Grid3x3, Accessibility,
];

const filledIcons = [
  { Icon: Play, props: { fill: "currentColor" } },
  { Icon: Bookmark, props: { fill: "currentColor" } },
  { Icon: CheckCircle, props: { fill: "currentColor" } },
  { Icon: Bell, props: { fill: "currentColor" } },
  { Icon: Lock, props: { fill: "currentColor" } },
];

const principles = [
  {
    icon: Target,
    title: "Grounded in Data",
    description: "Search returns only what the content store returns. Never invent a course, lesson, price, duration, or timestamp.",
  },
  {
    icon: Grid3x3,
    title: "Structured Results",
    description: "Results are ranked cards, not chat. Video moments and lessons are surfaced as distinct, scannable types.",
  },
  {
    icon: Eye,
    title: "Visual Clarity",
    description: "Consistent spacing, typography, and color create a calm, focused learning environment.",
  },
  {
    icon: Accessibility,
    title: "Accessible by Default",
    description: "Every interactive element has a focus ring, proper ARIA labels, and semantic HTML.",
  },
];

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="border-b border-neutral-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Logo size={28} />
          <span className="text-small text-neutral-500">Design System</span>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* ── 01 Colors ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">01 — Colors</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {colors.map((c) => (
              <div key={c.name} className="flex flex-col gap-2">
                <div
                  className={`h-16 w-full rounded-md border border-neutral-200 ${c.class}`}
                />
                <div>
                  <p className="text-small font-medium text-neutral-900">{c.name}</p>
                  <p className="text-[11px] text-neutral-500">{c.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 02 Typography Scale ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">02 — Typography Scale</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="pb-3 text-left text-small font-medium text-neutral-500">Style</th>
                  <th className="pb-3 text-left text-small font-medium text-neutral-500">Font</th>
                  <th className="pb-3 text-left text-small font-medium text-neutral-500">Size / Line Height</th>
                  <th className="pb-3 text-left text-small font-medium text-neutral-500">Weight</th>
                  <th className="pb-3 text-left text-small font-medium text-neutral-500">Use</th>
                </tr>
              </thead>
              <tbody>
                {typeScale.map((row) => (
                  <tr key={row.name} className="border-b border-neutral-100">
                    <td className="py-3 text-body font-medium text-neutral-900">{row.name}</td>
                    <td className="py-3 text-body text-neutral-700">{row.font}</td>
                    <td className="py-3 text-body text-neutral-700">{row.size}</td>
                    <td className="py-3 text-body text-neutral-700">{row.weight}</td>
                    <td className="py-3 text-body text-neutral-500">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── 03 Typography Examples ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">03 — Typography Examples</h2>
          <div className="space-y-4">
            <p className="text-display-1 text-neutral-900">Display 1 — Playfair Display</p>
            <p className="text-display-2 text-neutral-900">Display 2 — Playfair Display</p>
            <p className="text-heading-1 text-neutral-900">Heading 1 — Inter</p>
            <p className="text-heading-2 text-neutral-900">Heading 2 — Inter</p>
            <p className="text-heading-3 text-neutral-900">Heading 3 — Inter</p>
            <p className="text-body-lg text-neutral-700">Body Large — Inter 16/24</p>
            <p className="text-body text-neutral-700">Body — Inter 14/20</p>
            <p className="text-small text-neutral-500">Small — Inter 12/16</p>
          </div>
        </section>

        {/* ── 04 Spacing ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">04 — Spacing</h2>
          <div className="grid grid-cols-3 gap-6 sm:grid-cols-5 md:grid-cols-9">
            {spacingValues.map((s) => (
              <div key={s.name} className="flex flex-col items-center gap-2">
                <div
                  className="bg-primary-500"
                  style={{ width: s.size, height: s.size }}
                />
                <div className="text-center">
                  <p className="text-small font-medium text-neutral-900">{s.name}</p>
                  <p className="text-[11px] text-neutral-500">{s.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 05 Radius & Shadows ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">05 — Radius & Shadows</h2>

          <h3 className="text-heading-3 mb-4 text-neutral-700">Border Radius</h3>
          <div className="mb-8 flex flex-wrap gap-4">
            {radii.map((r) => (
              <div key={r.name} className="flex flex-col items-center gap-2">
                <div
                  className="h-12 w-12 border-2 border-primary-500"
                  style={{ borderRadius: r.value }}
                />
                <div className="text-center">
                  <p className="text-small font-medium text-neutral-900">{r.name}</p>
                  <p className="text-[11px] text-neutral-500">{r.value}</p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-heading-3 mb-4 text-neutral-700">Shadows</h3>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {shadows.map((s) => (
              <div key={s.name} className="flex flex-col gap-2">
                <div
                  className="h-24 rounded-[var(--radius-md)] bg-white"
                  style={{ boxShadow: s.value }}
                />
                <div>
                  <p className="text-small font-medium text-neutral-900">{s.name}</p>
                  <p className="text-[11px] text-neutral-500 break-all">{s.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 06 Icons ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">06 — Icons</h2>

          <h3 className="text-heading-3 mb-4 text-neutral-700">Outline (24×24, 2px stroke)</h3>
          <div className="mb-6 flex flex-wrap gap-4">
            {outlineIcons.map((Icon, i) => (
              <div
                key={i}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-200 bg-white"
              >
                <Icon className="h-6 w-6 text-neutral-700" aria-hidden="true" />
              </div>
            ))}
          </div>

          <h3 className="text-heading-3 mb-4 text-neutral-700">Filled (24×24)</h3>
          <div className="mb-6 flex flex-wrap gap-4">
            {filledIcons.map(({ Icon, props }, i) => (
              <div
                key={i}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-200 bg-white"
              >
                <Icon className="h-6 w-6 text-primary-500" {...props} aria-hidden="true" />
              </div>
            ))}
          </div>

          <div className="rounded-md bg-neutral-50 p-4 text-body text-neutral-700">
            <ul className="list-disc space-y-1 pl-4">
              <li>24×24 pixel grid</li>
              <li>2px stroke weight</li>
              <li>Rounded caps and joins</li>
              <li>Use <code className="rounded bg-neutral-200 px-1">fill=&quot;currentColor&quot;</code> for filled style</li>
            </ul>
          </div>
        </section>

        {/* ── 07 Buttons ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">07 — Buttons</h2>

          <div className="space-y-8">
            {/* Primary */}
            <div>
              <h3 className="text-heading-3 mb-4 text-neutral-700">Primary</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="lg">Get Started</Button>
                <Button variant="primary" size="md">Get Started</Button>
                <Button variant="primary" disabled>Disabled</Button>
              </div>
            </div>

            {/* Secondary */}
            <div>
              <h3 className="text-heading-3 mb-4 text-neutral-700">Secondary</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="secondary" size="lg">Learn More</Button>
                <Button variant="secondary" size="md">Learn More</Button>
                <Button variant="secondary" disabled>Disabled</Button>
              </div>
            </div>

            {/* Tertiary */}
            <div>
              <h3 className="text-heading-3 mb-4 text-neutral-700">Tertiary</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="tertiary" size="lg">
                  Visit Site
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="tertiary" size="md">
                  Visit Site
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="tertiary" disabled>Disabled</Button>
              </div>
            </div>

            {/* Text */}
            <div>
              <h3 className="text-heading-3 mb-4 text-neutral-700">Text</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="text" size="lg">
                  <Play className="h-4 w-4" aria-hidden="true" fill="currentColor" />
                  Watch Intro
                </Button>
                <Button variant="text" size="md">
                  <Play className="h-4 w-4" aria-hidden="true" fill="currentColor" />
                  Watch Intro
                </Button>
                <Button variant="text" disabled>Disabled</Button>
              </div>
            </div>
          </div>
        </section>

        {/* ── 08 Inputs ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">08 — Inputs</h2>
          <div className="max-w-md space-y-6">
            <SearchInput placeholder="Search courses, lessons, topics..." />
            <Select
              label="Category"
              options={[
                { value: "all", label: "All Categories" },
                { value: "web", label: "Web Development" },
                { value: "data", label: "Data Science" },
                { value: "design", label: "Design" },
              ]}
            />
          </div>
        </section>

        {/* ── 09 Badges ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">09 — Badges</h2>
          <div className="flex flex-wrap items-center gap-4">
            <Badge variant="video">VIDEO</Badge>
            <Badge variant="lesson">LESSON</Badge>
            <Badge variant="popular">POPULAR</Badge>
          </div>
        </section>

        {/* ── 10 Status ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">10 — Status Indicators</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
            <StatusIndicator status="in-progress" />
            <StatusIndicator status="completed" />
            <StatusIndicator status="now-playing" />
            <StatusIndicator status="locked" />
          </div>
        </section>

        {/* ── 11 Progress Bar ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">11 — Progress Bar</h2>
          <div className="max-w-md space-y-6">
            <ProgressBar value={65} label="Course Progress" />
            <ProgressBar value={100} label="Completed" />
            <ProgressBar value={30} label="In Progress" />
          </div>
        </section>

        {/* ── 12 Cards ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">12 — Cards</h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Course Card */}
            <CourseCard
              title="Advanced React Patterns"
              description="Master advanced React patterns including compound components, render props, and custom hooks for scalable applications."
              level="Advanced"
              duration="12h 30m"
              moduleCount={8}
              href="/courses/advanced-react"
              logoInitial="R"
            />

            {/* Lesson Video Card */}
            <LessonVideoCard
              title="Introduction to Server Components"
              description="Learn how React Server Components work and why they represent a fundamental shift in how we think about rendering."
              courseName="Advanced React Patterns"
              moduleLabel="Module 3 — Server Rendering"
              lessonLabel="Lesson 3.1"
              duration="12:45"
              startSeconds={765}
              href="/courses/advanced-react/lessons/server-components"
            />

            {/* Lesson Card */}
            <LessonCard
              title="Understanding the Virtual DOM"
              description="A deep dive into how React's virtual DOM works, reconciliation, and the fiber architecture."
              courseName="Advanced React Patterns"
              moduleLabel="Module 1 — Foundations"
              lessonLabel="Lesson 1.2"
              href="/courses/advanced-react/lessons/virtual-dom"
            />

            {/* Resource Card */}
            <ResourceCard
              title="React Patterns Cheatsheet"
              description="A quick reference guide covering the most common React design patterns and when to use them."
              fileType="PDF"
              fileSize="1.2 MB"
              href="/resources/react-patterns.pdf"
            />
          </div>
        </section>

        {/* ── 13 Navigation ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">13 — Navigation</h2>

          <div className="space-y-8">
            {/* Navbar */}
            <div>
              <h3 className="text-heading-3 mb-4 text-neutral-700">Navbar</h3>
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-neutral-200">
                <Navbar activeItem="courses" />
              </div>
            </div>

            {/* Breadcrumbs */}
            <div>
              <h3 className="text-heading-3 mb-4 text-neutral-700">Breadcrumbs</h3>
              <Breadcrumbs
                items={[
                  { label: "Courses", href: "/courses" },
                  { label: "Advanced React", href: "/courses/advanced-react" },
                  { label: "Lesson 3.1" },
                ]}
              />
            </div>

            {/* Pagination */}
            <div>
              <h3 className="text-heading-3 mb-4 text-neutral-700">Pagination</h3>
              <Pagination current={3} total={10} />
            </div>
          </div>
        </section>

        {/* ── 14 Principles ── */}
        <section className="mb-16">
          <h2 className="text-heading-1 mb-8 text-neutral-900">14 — Principles</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
            {principles.map((p) => (
              <div key={p.title} className="flex flex-col gap-3">
                <p.icon className="h-8 w-8 text-primary-500" aria-hidden="true" />
                <h3 className="text-heading-3 text-neutral-900">{p.title}</h3>
                <p className="text-body text-neutral-500">{p.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
