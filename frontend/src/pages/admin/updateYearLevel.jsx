import { useMemo } from "react"
import { Layers, Users } from "lucide-react"

import { getStudentsByYear } from "@/data/mockStudents"
import { cn } from "@/lib/utils"
import { PageShell } from "@/components/layout/PageShell"

const sectionLabels = {
  a: "Section A",
  b: "Section B",
  c: "Section C",
}

const yearLevels = [
  {
    id: "first",
    title: "First Year",
    accent:
      "shadow-[0_3px_14px_-6px_rgba(124,58,237,0.72)] hover:shadow-[0_4px_18px_-6px_rgba(124,58,237,0.85)]",
    icon: "bg-violet-500/10 text-violet-600",
    stat: "text-violet-600",
    section: "bg-violet-50/80 text-violet-900 ring-violet-100",
  },
  {
    id: "second",
    title: "Second Year",
    accent:
      "shadow-[0_3px_14px_-6px_rgba(14,165,233,0.72)] hover:shadow-[0_4px_18px_-6px_rgba(14,165,233,0.85)]",
    icon: "bg-sky-500/10 text-sky-600",
    stat: "text-sky-600",
    section: "bg-sky-50/80 text-sky-900 ring-sky-100",
  },
  {
    id: "third",
    title: "Third Year",
    accent:
      "shadow-[0_3px_14px_-6px_rgba(245,158,11,0.72)] hover:shadow-[0_4px_18px_-6px_rgba(245,158,11,0.85)]",
    icon: "bg-amber-500/10 text-amber-600",
    stat: "text-amber-600",
    section: "bg-amber-50/80 text-amber-900 ring-amber-100",
  },
  {
    id: "fourth",
    title: "Fourth Year",
    accent:
      "shadow-[0_3px_14px_-6px_rgba(16,185,129,0.72)] hover:shadow-[0_4px_18px_-6px_rgba(16,185,129,0.85)]",
    icon: "bg-emerald-500/10 text-emerald-600",
    stat: "text-emerald-600",
    section: "bg-emerald-50/80 text-emerald-900 ring-emerald-100",
  },
]

function getYearSummary(yearId) {
  const students = getStudentsByYear(yearId)
  const sectionCounts = {}

  for (const student of students) {
    sectionCounts[student.section] = (sectionCounts[student.section] ?? 0) + 1
  }

  const sections = Object.entries(sectionCounts)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, count]) => ({
      key,
      label: sectionLabels[key] ?? key,
      count,
    }))

  return {
    students: students.length,
    sections: sections.length,
    sectionBreakdown: sections,
  }
}

function YearLevelCard({ year, summary }) {
  return (
    <article
      className={cn(
        "rounded-2xl bg-card p-5 transition-shadow duration-300",
        year.accent
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl",
            year.icon
          )}
        >
          <Users className="size-4" strokeWidth={2} />
        </div>
        <h3 className="text-base font-semibold tracking-tight text-foreground">
          {year.title}
        </h3>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-border/60 bg-muted/30 px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Users className="size-3.5" />
            <span className="text-[11px] font-medium uppercase tracking-wider">
              Students
            </span>
          </div>
          <p className={cn("mt-1 text-2xl font-bold tabular-nums", year.stat)}>
            {summary.students}
          </p>
        </div>

        <div className="rounded-xl border border-border/60 bg-muted/30 px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Layers className="size-3.5" />
            <span className="text-[11px] font-medium uppercase tracking-wider">
              Sections
            </span>
          </div>
          <p className={cn("mt-1 text-2xl font-bold tabular-nums", year.stat)}>
            {summary.sections}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {summary.sectionBreakdown.map((section) => (
          <div
            key={section.key}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 py-2 text-sm ring-1 ring-inset",
              year.section
            )}
          >
            <span className="font-medium">{section.label}</span>
            <span className="tabular-nums text-muted-foreground">
              {section.count} {section.count === 1 ? "student" : "students"}
            </span>
          </div>
        ))}
      </div>
    </article>
  )
}

export default function UpdateYearLevel() {
  const summaries = useMemo(
    () =>
      Object.fromEntries(
        yearLevels.map(({ id }) => [id, getYearSummary(id)])
      ),
    []
  )

  return (
    <PageShell
      title="Update Year Level"
      description="Promote students to the next year level at the start of the school year."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {yearLevels.map((year) => (
          <YearLevelCard key={year.id} year={year} summary={summaries[year.id]} />
        ))}
      </div>
    </PageShell>
  )
}
