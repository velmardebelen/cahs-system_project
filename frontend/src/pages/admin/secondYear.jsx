import { useMemo, useState } from "react"
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Search,
  SlidersHorizontal,
  UserCheck,
  Users,
} from "lucide-react"

import { getStudentsByYear } from "@/data/mockStudents"
import { cn } from "@/lib/utils"
import { PageShell } from "@/components/layout/PageShell"
import { TablePagination } from "@/components/ui/table-pagination"
import { usePagination } from "@/hooks/use-pagination"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const stats = [
  { title: "Total Students", value: "48", description: "Enrolled students", icon: Users, accent: "default" },
  { title: "Present Today", value: "42", description: "Biometric check-ins today", icon: UserCheck, accent: "success", trend: "+3 vs yesterday", trendDirection: "up" },
  { title: "Attendance Rate", value: "87%", description: "Semester average", icon: BarChart3, accent: "info", trend: "+2% this week", trendDirection: "up" },
  { title: "At-Risk", value: "5", description: "Below 75% threshold", icon: AlertTriangle, accent: "warning", trend: "2 new this week", trendDirection: "down" },
]

const accentStyles = {
  default: { card: "from-violet-500 to-violet-600" },
  success: { card: "from-emerald-500 to-emerald-600" },
  info: { card: "from-sky-500 to-sky-600" },
  warning: { card: "from-amber-500 to-amber-600" },
}

const fieldClassName =
  "h-10 border-0 bg-white/85 shadow-[0_2px_6px_-2px_rgba(76,29,149,0.34)] transition-shadow duration-200 hover:shadow-[0_3px_8px_-2px_rgba(76,29,149,0.44)] focus-visible:border-0 focus-visible:ring-2 focus-visible:ring-violet-400/50 focus-visible:shadow-[0_2px_6px_-2px_rgba(76,29,149,0.38)]"

const sectionLabels = { a: "Section A", b: "Section B", c: "Section C" }
const headBase = "h-11 bg-violet-50/50 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
const cellBase = "px-3 py-3"

function filterStudents(students, { search, section, status }) {
  const query = search.trim().toLowerCase()
  return students.filter((student) => {
    const matchesSearch =
      !query ||
      student.name.toLowerCase().includes(query) ||
      student.id.toLowerCase().includes(query)
    const matchesSection = section === "all" || student.section === section
    const matchesStatus = status === "all" || student.status === status
    return matchesSearch && matchesSection && matchesStatus
  })
}

function getAttendanceColor(rate) {
  if (rate >= 85) return "bg-emerald-500"
  if (rate >= 75) return "bg-sky-500"
  return "bg-amber-500"
}

function StatCard({ title, value, description, icon: Icon, trend, trendDirection = "up", accent = "default", className }) {
  const styles = accentStyles[accent] ?? accentStyles.default
  return (
    <div className={cn("min-h-[92px] rounded-xl bg-gradient-to-br p-4 shadow-md", styles.card, className)}>
      <div className="flex h-full items-center gap-3">
        {Icon && (
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/20">
            <Icon className="size-4 text-white" strokeWidth={2} />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-white/80">{title}</p>
            {trend && (
              <span className="inline-flex shrink-0 items-center gap-0.5 text-[10px] font-medium text-white/90">
                {trendDirection === "down" ? <ArrowDownRight className="size-2.5" /> : <ArrowUpRight className="size-2.5" />}
                {trend}
              </span>
            )}
          </div>
          <p className="mt-1 text-2xl font-bold leading-none tracking-tight text-white tabular-nums">{value}</p>
          {description && <p className="mt-1.5 truncate text-[11px] text-white/70">{description}</p>}
        </div>
      </div>
    </div>
  )
}

function StudentFilterBar({ searchValue, onSearchChange, sectionValue, onSectionChange, statusValue, onStatusChange }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Select value={sectionValue} onValueChange={onSectionChange}>
          <SelectTrigger className={cn(fieldClassName, "!h-10 w-full sm:w-[160px]")}>
            <SlidersHorizontal className="size-3.5 text-violet-500/80" />
            <SelectValue placeholder="Section" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sections</SelectItem>
            <SelectItem value="a">Section A</SelectItem>
            <SelectItem value="b">Section B</SelectItem>
            <SelectItem value="c">Section C</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusValue} onValueChange={onStatusChange}>
          <SelectTrigger className={cn(fieldClassName, "!h-10 w-full sm:w-[160px]")}>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="present">Present</SelectItem>
            <SelectItem value="absent">Absent</SelectItem>
            <SelectItem value="at-risk">At-Risk</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="relative min-w-0 w-full sm:max-w-sm sm:flex-1 sm:ml-4 lg:max-w-md lg:flex-none">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-violet-500/80" />
        <Input
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name or student ID..."
          className={cn(fieldClassName, "h-10 pl-9")}
        />
      </div>
    </div>
  )
}

function StudentTable({ students, totalCount, pagination }) {
  if (totalCount === 0) {
    return (
      <Empty className="border border-dashed border-violet-200/60 bg-violet-50/20 py-12">
        <EmptyHeader>
          <EmptyMedia variant="icon"><Users /></EmptyMedia>
          <EmptyTitle>No students found</EmptyTitle>
          <EmptyDescription>Try adjusting your search or filter criteria.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <div className="flex w-full min-w-0 flex-col">
      <div className="-mx-4 min-w-0 overflow-x-auto md:-mx-5">
        <div className="px-4 md:px-5">
          <Table className="table-fixed w-full min-w-0">
            <colgroup>
              <col className="w-[13%]" /><col className="w-[24%]" /><col className="w-[14%]" />
              <col className="w-[11%]" /><col className="w-[11%]" /><col className="w-[11%]" /><col className="w-[16%]" />
            </colgroup>
            <TableHeader>
              <TableRow className="border-b border-violet-100/80 hover:bg-transparent">
                <TableHead className={cn(headBase, "pr-3 pl-4 text-left")}>Student ID</TableHead>
                <TableHead className={cn(headBase, "text-left")}>Student Name</TableHead>
                <TableHead className={cn(headBase, "text-center")}>Section</TableHead>
                <TableHead className={cn(headBase, "text-center")}>Present</TableHead>
                <TableHead className={cn(headBase, "text-center")}>Absent</TableHead>
                <TableHead className={cn(headBase, "text-center")}>Late</TableHead>
                <TableHead className={cn(headBase, "pr-4 pl-3 text-right")}>Attendance Rate</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id} className="group border-b border-border/40 transition-colors hover:bg-violet-50/30">
                  <TableCell className={cn(cellBase, "pr-3 pl-4 font-mono text-sm text-muted-foreground")}>{student.id}</TableCell>
                  <TableCell className={cn(cellBase, "font-medium text-foreground")}>
                    <span className="block truncate">{student.name}</span>
                  </TableCell>
                  <TableCell className={cn(cellBase, "text-center text-sm text-foreground/90")}>
                    {sectionLabels[student.section] ?? student.section}
                  </TableCell>
                  <TableCell className={cn(cellBase, "text-center")}>
                    <span className="inline-flex min-w-8 justify-center text-sm font-semibold tabular-nums text-emerald-600">{student.present}</span>
                  </TableCell>
                  <TableCell className={cn(cellBase, "text-center")}>
                    <span className="inline-flex min-w-8 justify-center text-sm font-semibold tabular-nums text-red-600">{student.absent}</span>
                  </TableCell>
                  <TableCell className={cn(cellBase, "text-center")}>
                    <span className="inline-flex min-w-8 justify-center text-sm font-semibold tabular-nums text-amber-600">{student.late}</span>
                  </TableCell>
                  <TableCell className={cn(cellBase, "pr-4 pl-3")}>
                    <div className="ml-auto flex w-full max-w-36 flex-col items-stretch gap-1.5">
                      <span className="text-right text-sm font-semibold tabular-nums">{student.attendanceRate}%</span>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-violet-100/80">
                        <div
                          className={cn("h-full rounded-full transition-all", getAttendanceColor(student.attendanceRate))}
                          style={{ width: `${student.attendanceRate}%` }}
                        />
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
      <TablePagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        onPageChange={pagination.setPage}
        rangeStart={pagination.rangeStart}
        rangeEnd={pagination.rangeEnd}
        totalItems={pagination.totalItems}
        itemLabel="students"
      />
    </div>
  )
}

export default function SecondYear() {
  const [search, setSearch] = useState("")
  const [section, setSection] = useState("all")
  const [status, setStatus] = useState("all")

  const allStudents = useMemo(() => getStudentsByYear("second"), [])
  const filteredStudents = useMemo(
    () => filterStudents(allStudents, { search, section, status }),
    [allStudents, search, section, status]
  )
  const pagination = usePagination(filteredStudents)

  return (
    <PageShell title="Second Year" description="Student directory and attendance for second year nursing students.">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => <StatCard key={stat.title} {...stat} />)}
      </div>
      <StudentFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        sectionValue={section}
        onSectionChange={setSection}
        statusValue={status}
        onStatusChange={setStatus}
      />
      <StudentTable
        students={pagination.paginatedItems}
        totalCount={filteredStudents.length}
        pagination={pagination}
      />
    </PageShell>
  )
}
