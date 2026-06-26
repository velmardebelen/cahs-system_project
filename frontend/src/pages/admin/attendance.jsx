import { useMemo, useState } from "react"
import { CalendarCheck, CalendarDays, Search, SlidersHorizontal } from "lucide-react"

import { getAttendanceRecords, formatDisplayDate, formatYearSection } from "@/data/mockAttendance"
import { cn } from "@/lib/utils"
import { PageShell } from "@/components/layout/PageShell"
import { TablePagination } from "@/components/ui/table-pagination"
import { usePagination } from "@/hooks/use-pagination"
import { Badge } from "@/components/ui/badge"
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

const fieldClassName =
  "h-10 border-0 bg-white/85 shadow-[0_2px_6px_-2px_rgba(76,29,149,0.34)] transition-shadow duration-200 hover:shadow-[0_3px_8px_-2px_rgba(76,29,149,0.44)] focus-visible:border-0 focus-visible:ring-2 focus-visible:ring-violet-400/50 focus-visible:shadow-[0_2px_6px_-2px_rgba(76,29,149,0.38)]"

const selectTriggerClassName = cn(
  fieldClassName,
  "h-10! w-full shrink-0 md:w-[7.25rem] lg:w-[8.5rem] xl:w-[9.25rem]"
)

const headBase =
  "h-11 bg-violet-50/50 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"

const subHeadBase =
  "h-9 bg-violet-50/30 px-3 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/80"

const cellBase = "px-3 py-3"

const statusStyles = {
  present: "border-emerald-200/80 bg-emerald-50 text-emerald-700",
  late: "border-amber-200/80 bg-amber-50 text-amber-700",
  partial: "border-sky-200/80 bg-sky-50 text-sky-700",
  absent: "border-red-200/80 bg-red-50 text-red-700",
}

const statusLabels = {
  present: "Present",
  late: "Late",
  partial: "Partial",
  absent: "Absent",
}

function filterRecords(records, { search, year, section, status, date }) {
  const query = search.trim().toLowerCase()

  return records.filter((record) => {
    const matchesSearch =
      !query ||
      record.name.toLowerCase().includes(query) ||
      record.studentId.toLowerCase().includes(query)

    const matchesYear = year === "all" || record.yearLevel === year
    const matchesSection = section === "all" || record.section === section
    const matchesStatus = status === "all" || record.status === status
    const matchesDate = !date || record.date === date

    return matchesSearch && matchesYear && matchesSection && matchesStatus && matchesDate
  })
}

function TimeCell({ value }) {
  const isEmpty = value === "—"
  return (
    <span
      className={cn(
        "text-sm tabular-nums",
        isEmpty ? "text-muted-foreground/50" : "text-foreground/90"
      )}
    >
      {value}
    </span>
  )
}

function AttendanceFilterBar({
  searchValue,
  onSearchChange,
  yearValue,
  onYearChange,
  sectionValue,
  onSectionChange,
  statusValue,
  onStatusChange,
  dateValue,
  onDateChange,
}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:flex-nowrap md:items-center md:gap-2 lg:gap-2.5">
      <Select value={yearValue} onValueChange={onYearChange}>
        <SelectTrigger className={selectTriggerClassName}>
          <SlidersHorizontal className="size-3.5 shrink-0 text-violet-500/80" />
          <SelectValue placeholder="Year Level" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Years</SelectItem>
          <SelectItem value="first">1st Year</SelectItem>
          <SelectItem value="second">2nd Year</SelectItem>
          <SelectItem value="third">3rd Year</SelectItem>
          <SelectItem value="fourth">4th Year</SelectItem>
        </SelectContent>
      </Select>

      <Select value={sectionValue} onValueChange={onSectionChange}>
        <SelectTrigger className={selectTriggerClassName}>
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
        <SelectTrigger className={selectTriggerClassName}>
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="present">Present</SelectItem>
          <SelectItem value="late">Late</SelectItem>
          <SelectItem value="partial">Partial</SelectItem>
          <SelectItem value="absent">Absent</SelectItem>
        </SelectContent>
      </Select>

      <div className="relative w-full shrink-0 md:w-[8.75rem] lg:w-[9.5rem] xl:w-[10rem]">
        <CalendarDays className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-violet-500/80" />
        <Input
          type="date"
          value={dateValue}
          onChange={(e) => onDateChange(e.target.value)}
          className={cn(fieldClassName, "h-10 w-full pl-9 scheme-light")}
        />
      </div>

      <div className="relative min-w-0 w-full md:min-w-[10rem] md:flex-1">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-violet-500/80" />
        <Input
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name or student ID..."
          className={cn(fieldClassName, "h-10 w-full pl-9")}
        />
      </div>
    </div>
  )
}

function AttendanceTable({ records, totalCount, pagination }) {
  if (totalCount === 0) {
    return (
      <Empty className="border border-dashed border-violet-200/60 bg-violet-50/20 py-12">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CalendarCheck />
          </EmptyMedia>
          <EmptyTitle>No attendance records found</EmptyTitle>
          <EmptyDescription>
            Try adjusting your search or filter criteria.
          </EmptyDescription>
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
              <col className="w-[11%]" />
              <col className="w-[18%]" />
              <col className="w-[10%]" />
              <col className="w-[12%]" />
              <col className="w-[8%]" />
              <col className="w-[8%]" />
              <col className="w-[8%]" />
              <col className="w-[8%]" />
              <col className="w-[9%]" />
              <col className="w-[6%]" />
            </colgroup>
            <TableHeader>
              <TableRow className="border-b border-violet-100/80 hover:bg-transparent">
                <TableHead rowSpan={2} className={cn(headBase, "pr-3 pl-4 align-middle text-left")}>
                  Student ID
                </TableHead>
                <TableHead rowSpan={2} className={cn(headBase, "align-middle text-left")}>
                  Name
                </TableHead>
                <TableHead rowSpan={2} className={cn(headBase, "pr-5 align-middle text-center")}>
                  Year/Section
                </TableHead>
                <TableHead rowSpan={2} className={cn(headBase, "pl-2 align-middle text-center")}>
                  Date
                </TableHead>
                <TableHead colSpan={2} className={cn(headBase, "border-x border-violet-100/60 text-center")}>
                  AM
                </TableHead>
                <TableHead colSpan={2} className={cn(headBase, "border-x border-violet-100/60 text-center")}>
                  PM
                </TableHead>
                <TableHead rowSpan={2} className={cn(headBase, "align-middle text-center")}>
                  Status
                </TableHead>
                <TableHead rowSpan={2} className={cn(headBase, "pr-4 pl-3 align-middle text-right")}>
                  Hours
                </TableHead>
              </TableRow>
              <TableRow className="border-b border-violet-100/80 hover:bg-transparent">
                <TableHead className={cn(subHeadBase, "border-x border-violet-100/60 text-center")}>
                  Time In
                </TableHead>
                <TableHead className={cn(subHeadBase, "text-center")}>Time Out</TableHead>
                <TableHead className={cn(subHeadBase, "border-x border-violet-100/60 text-center")}>
                  Time In
                </TableHead>
                <TableHead className={cn(subHeadBase, "text-center")}>Time Out</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {records.map((record) => (
                <TableRow
                  key={record.id}
                  className="group border-b border-border/40 transition-colors hover:bg-violet-50/30"
                >
                  <TableCell className={cn(cellBase, "pr-3 pl-4 font-mono text-sm text-muted-foreground")}>
                    {record.studentId}
                  </TableCell>
                  <TableCell className={cn(cellBase, "font-medium text-foreground")}>
                    <span className="block truncate">{record.name}</span>
                  </TableCell>
                  <TableCell className={cn(cellBase, "pr-5 text-center text-sm text-foreground/90")}>
                    {formatYearSection(record.yearLevel, record.section)}
                  </TableCell>
                  <TableCell className={cn(cellBase, "pl-2 text-center text-sm tabular-nums text-foreground/90")}>
                    {formatDisplayDate(record.date)}
                  </TableCell>
                  <TableCell className={cn(cellBase, "border-x border-violet-50/80 text-center")}>
                    <TimeCell value={record.amTimeIn} />
                  </TableCell>
                  <TableCell className={cn(cellBase, "text-center")}>
                    <TimeCell value={record.amTimeOut} />
                  </TableCell>
                  <TableCell className={cn(cellBase, "border-x border-violet-50/80 text-center")}>
                    <TimeCell value={record.pmTimeIn} />
                  </TableCell>
                  <TableCell className={cn(cellBase, "text-center")}>
                    <TimeCell value={record.pmTimeOut} />
                  </TableCell>
                  <TableCell className={cn(cellBase, "text-center")}>
                    <Badge
                      variant="outline"
                      className={cn(
                        "font-medium capitalize",
                        statusStyles[record.status] ?? statusStyles.present
                      )}
                    >
                      {statusLabels[record.status] ?? record.status}
                    </Badge>
                  </TableCell>
                  <TableCell className={cn(cellBase, "pr-4 pl-3 text-right")}>
                    <span className="text-sm font-semibold tabular-nums text-foreground">
                      {record.hours > 0 ? `${record.hours}h` : "—"}
                    </span>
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
        itemLabel="records"
      />
    </div>
  )
}

export default function Attendance() {
  const [search, setSearch] = useState("")
  const [year, setYear] = useState("all")
  const [section, setSection] = useState("all")
  const [status, setStatus] = useState("all")
  const [date, setDate] = useState("2026-06-21")

  const allRecords = useMemo(() => getAttendanceRecords(), [])

  const filteredRecords = useMemo(
    () => filterRecords(allRecords, { search, year, section, status, date }),
    [allRecords, search, year, section, status, date]
  )
  const pagination = usePagination(filteredRecords)

  return (
    <PageShell title="Attendance" description="Daily records by date and section.">
      <AttendanceFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        yearValue={year}
        onYearChange={setYear}
        sectionValue={section}
        onSectionChange={setSection}
        statusValue={status}
        onStatusChange={setStatus}
        dateValue={date}
        onDateChange={setDate}
      />
      <AttendanceTable
        records={pagination.paginatedItems}
        totalCount={filteredRecords.length}
        pagination={pagination}
      />
    </PageShell>
  )
}
