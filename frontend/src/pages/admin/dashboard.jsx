import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpCircle,
  ArrowUpRight,
  BarChart3,
  CalendarCheck,
  ChevronRight,
  Fingerprint,
  Settings,
  Upload,
  UserCheck,
  Users,
} from "lucide-react"
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from "recharts"

import { getAttendanceRecords, formatDisplayDate, formatYearSection } from "@/data/mockAttendance"
import { getStudentsByYear } from "@/data/mockStudents"
import { PageShell } from "@/components/layout/PageShell"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

const YEAR_LEVELS = ["first", "second", "third", "fourth"]

const yearLevelLabels = {
  first: "1st Year",
  second: "2nd Year",
  third: "3rd Year",
  fourth: "4th Year",
}

const PRESENT_STROKE = "#081F5C"
const ABSENT_STROKE = "#dc2626"

const TREND_YEAR_ALL = "all"
const TREND_SECTION_ALL = "all"

const TREND_RANGE = {
  THIS_WEEK: "this_week",
  THIS_MONTH: "this_month",
  LAST_MONTH: "last_month",
  THIS_YEAR: "this_year",
  LAST_YEAR: "last_year",
}

const YEAR_LEVEL_DONUT_STYLES = [
  { colorFrom: "#7c3aed", colorTo: "#a78bfa", color: "#8b5cf6" },
  { colorFrom: "#04133d", colorTo: "#0b2a6a", color: "#081F5C" },
  { colorFrom: "#1d4ed8", colorTo: "#3b82f6", color: "#2563eb" },
  { colorFrom: "#047857", colorTo: "#34d399", color: "#10b981" },
]

const trendFilterRowClass =
  "flex min-w-0 flex-wrap items-center justify-start gap-2 sm:justify-end"

const containerShadowClassName =
  "border-0 bg-white/85 shadow-[0_2px_6px_-2px_rgba(76,29,149,0.44)] transition-shadow duration-200 hover:shadow-[0_4px_10px_-4px_rgba(76,29,149,0.54)]"

const innerShadowClassName =
  "border-0 bg-white/85 shadow-[0_2px_6px_-2px_rgba(76,29,149,0.34)] transition-shadow duration-200 hover:shadow-[0_3px_8px_-2px_rgba(76,29,149,0.44)]"

const fieldClassName =
  "h-10 border-0 bg-white/85 shadow-[0_2px_6px_-2px_rgba(76,29,149,0.34)] transition-shadow duration-200 hover:shadow-[0_3px_8px_-2px_rgba(76,29,149,0.44)] focus-visible:border-0 focus-visible:ring-2 focus-visible:ring-violet-400/50 focus-visible:shadow-[0_2px_6px_-2px_rgba(76,29,149,0.38)]"

const containerClassName = cn("rounded-2xl p-4", containerShadowClassName)

const containerClassNameLg = cn("rounded-2xl p-5", containerShadowClassName)

const innerCardClassName = cn("rounded-xl", innerShadowClassName)

const trendFilterTriggerClass = cn(fieldClassName, "h-7! min-w-0 gap-1.5 px-2 text-xs")

const trendFilterYearTriggerClass = cn(trendFilterTriggerClass, "w-full sm:w-[9.5rem]")

const accentStyles = {
  default: { card: "from-violet-500 to-violet-600" },
  success: { card: "from-emerald-500 to-emerald-600" },
  info: { card: "from-sky-500 to-sky-600" },
  warning: { card: "from-amber-500 to-amber-600" },
}

const statusLabels = {
  present: "Present",
  late: "Late",
  partial: "Partial",
  absent: "Absent",
}

const statusStyles = {
  present: "border-emerald-200/80 bg-emerald-50 text-emerald-700",
  late: "border-amber-200/80 bg-amber-50 text-amber-700",
  partial: "border-sky-200/80 bg-sky-50 text-sky-700",
  absent: "border-red-200/80 bg-red-50 text-red-700",
}

function getAllStudents() {
  return YEAR_LEVELS.flatMap((year) => getStudentsByYear(year))
}

function getLatestDate(records) {
  return records.reduce(
    (latest, record) => (record.date > latest ? record.date : latest),
    records[0]?.date ?? ""
  )
}

function enrichYearLevelDonut(donut) {
  return donut.map((entry, i) => {
    const style = YEAR_LEVEL_DONUT_STYLES[i % YEAR_LEVEL_DONUT_STYLES.length]
    return { ...entry, ...style }
  })
}

function buildYearLevelDonut() {
  return YEAR_LEVELS.map((year) => ({
    name: yearLevelLabels[year],
    value: getStudentsByYear(year).length,
    year,
  })).filter((entry) => entry.value > 0)
}

function filterRecordsForTrend(records, yearFilter, sectionFilter) {
  return records.filter((record) => {
    if (yearFilter !== TREND_YEAR_ALL && record.yearLevel !== yearFilter) return false
    if (sectionFilter !== TREND_SECTION_ALL && record.section !== sectionFilter) return false
    return true
  })
}

function startOfWeek(date) {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  d.setDate(diff)
  d.setHours(0, 0, 0, 0)
  return d
}

function attendanceTrendForRange(records, range, referenceDate) {
  const ref = new Date(`${referenceDate}T12:00:00`)
  let start
  let end
  let groupByMonth = false

  switch (range) {
    case TREND_RANGE.THIS_WEEK:
      start = startOfWeek(ref)
      end = new Date(start)
      end.setDate(end.getDate() + 6)
      break
    case TREND_RANGE.THIS_MONTH:
      start = new Date(ref.getFullYear(), ref.getMonth(), 1)
      end = new Date(ref.getFullYear(), ref.getMonth() + 1, 0)
      break
    case TREND_RANGE.LAST_MONTH:
      start = new Date(ref.getFullYear(), ref.getMonth() - 1, 1)
      end = new Date(ref.getFullYear(), ref.getMonth(), 0)
      break
    case TREND_RANGE.LAST_YEAR:
      start = new Date(ref.getFullYear() - 1, 0, 1)
      end = new Date(ref.getFullYear() - 1, 11, 31)
      groupByMonth = true
      break
    case TREND_RANGE.THIS_YEAR:
    default:
      start = new Date(ref.getFullYear(), 0, 1)
      end = new Date(ref.getFullYear(), 11, 31)
      groupByMonth = true
      break
  }

  const buckets = {}

  records.forEach((record) => {
    const date = new Date(`${record.date}T12:00:00`)
    if (date < start || date > end) return

    const key = groupByMonth
      ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      : record.date

    if (!buckets[key]) {
      buckets[key] = {
        key,
        month: groupByMonth
          ? date.toLocaleDateString("en-PH", { month: "short" })
          : date.toLocaleDateString("en-PH", { month: "short", day: "numeric" }),
        present: 0,
        absent: 0,
      }
    }

    if (record.status === "present") {
      buckets[key].present++
    } else {
      buckets[key].absent++
    }
  })

  return Object.values(buckets).sort((a, b) => a.key.localeCompare(b.key))
}

function buildYearLevelBars() {
  const max = Math.max(...YEAR_LEVELS.map((year) => getStudentsByYear(year).length), 1)

  return YEAR_LEVELS.map((year, index) => {
    const count = getStudentsByYear(year).length
    const style = YEAR_LEVEL_DONUT_STYLES[index % YEAR_LEVEL_DONUT_STYLES.length]
    const avgRate =
      count > 0
        ? Math.round(
            getStudentsByYear(year).reduce((sum, s) => sum + s.attendanceRate, 0) / count
          )
        : 0

    return {
      key: year,
      label: yearLevelLabels[year],
      count,
      avgRate,
      widthPct: Math.round((count / max) * 100),
      gradient: `linear-gradient(90deg, ${style.colorFrom} 0%, ${style.colorTo} 100%)`,
    }
  })
}

function buildSectionCompletion(records, referenceDate) {
  const todayRecords = records.filter((record) => record.date === referenceDate)
  const sections = ["a", "b", "c"]
  const sectionNames = { a: "Section A", b: "Section B", c: "Section C" }

  return sections.map((section, index) => {
    const sectionRecords = todayRecords.filter((record) => record.section === section)
    const present = sectionRecords.filter((record) => record.status === "present").length
    const total = sectionRecords.length
    const rate = total > 0 ? Math.round((present / total) * 100) : 0
    const style = YEAR_LEVEL_DONUT_STYLES[index % YEAR_LEVEL_DONUT_STYLES.length]

    return {
      key: section,
      label: sectionNames[section],
      present,
      total,
      rate,
      gradient: `linear-gradient(90deg, ${style.colorFrom} 0%, ${style.colorTo} 100%)`,
    }
  })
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

function YearLevelScale({ rows }) {
  if (rows.every((row) => row.count === 0)) {
    return (
      <div className={cn("flex min-h-[180px] items-center justify-center p-4 text-sm text-muted-foreground", innerCardClassName, "bg-violet-50/20")}>
        No student records on file yet.
      </div>
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-center gap-4">
      {rows.map((row) => (
        <div key={row.key} className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-800 dark:text-slate-100">{row.label}</span>
            <span className="shrink-0 tabular-nums text-slate-500 dark:text-slate-300">
              {row.count} students · {row.avgRate}% avg
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${row.widthPct}%`, backgroundImage: row.gradient }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function SectionCompletionCard({ rows, referenceDate }) {
  return (
    <div className={cn("flex h-full w-full flex-col", containerClassNameLg)}>
      <div className="mb-3 shrink-0">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Section completion today
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-300">
          Present check-ins by section · {formatDisplayDate(referenceDate)}
        </p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-center gap-4">
        {rows.map((row) => (
          <div key={row.key} className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-100">{row.label}</span>
              <span className="shrink-0 tabular-nums text-slate-500 dark:text-slate-300">
                {row.present}/{row.total} present · {row.rate}%
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${row.rate}%`, backgroundImage: row.gradient }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [trendYearFilter, setTrendYearFilter] = useState(TREND_YEAR_ALL)
  const [trendSectionFilter, setTrendSectionFilter] = useState(TREND_SECTION_ALL)
  const [trendRange, setTrendRange] = useState(TREND_RANGE.THIS_MONTH)

  const allStudents = useMemo(() => getAllStudents(), [])
  const allRecords = useMemo(() => getAttendanceRecords(), [])
  const today = useMemo(() => getLatestDate(allRecords), [allRecords])

  const todayRecords = useMemo(
    () => allRecords.filter((record) => record.date === today),
    [allRecords, today]
  )

  const overview = useMemo(() => {
    const present = todayRecords.filter((record) => record.status === "present").length
    const notPresent = todayRecords.length - present
    const atRisk = allStudents.filter((student) => student.attendanceRate < 75).length
    const semesterAvg =
      allStudents.length > 0
        ? Math.round(
            allStudents.reduce((sum, student) => sum + student.attendanceRate, 0) /
              allStudents.length
          )
        : 0

    return {
      totalStudents: allStudents.length,
      present,
      notPresent,
      semesterAvg,
      atRisk,
    }
  }, [allStudents, todayRecords])

  const trendRows = useMemo(
    () => filterRecordsForTrend(allRecords, trendYearFilter, trendSectionFilter),
    [allRecords, trendYearFilter, trendSectionFilter]
  )

  const attendanceTrend = useMemo(
    () => attendanceTrendForRange(trendRows, trendRange, today),
    [trendRows, trendRange, today]
  )

  const yearLevelDonut = useMemo(
    () => enrichYearLevelDonut(buildYearLevelDonut()),
    []
  )

  const yearLevelTotal = useMemo(
    () => yearLevelDonut.reduce((sum, entry) => sum + entry.value, 0),
    [yearLevelDonut]
  )

  const donutChartConfig = useMemo(
    () => Object.fromEntries(yearLevelDonut.map((entry) => [entry.name, { label: entry.name, color: entry.color }])),
    [yearLevelDonut]
  )

  const yearLevelBars = useMemo(() => buildYearLevelBars(), [])
  const sectionCompletion = useMemo(
    () => buildSectionCompletion(allRecords, today),
    [allRecords, today]
  )

  const recentCheckIns = useMemo(
    () =>
      [...todayRecords]
        .sort((a, b) => {
          const order = { present: 0, late: 1, partial: 2, absent: 3 }
          return order[a.status] - order[b.status]
        })
        .slice(0, 4),
    [todayRecords]
  )

  const stats = useMemo(() => {
    const dates = [...new Set(allRecords.map((record) => record.date))].sort()
    const todayIndex = dates.indexOf(today)
    const yesterday = todayIndex > 0 ? dates[todayIndex - 1] : null
    const yesterdayRecords = yesterday
      ? allRecords.filter((record) => record.date === yesterday)
      : []
    const presentYesterday = yesterdayRecords.filter((record) => record.status === "present").length
    const presentTrend = yesterday !== null ? overview.present - presentYesterday : null

    const todayRate =
      todayRecords.length > 0
        ? Math.round((overview.present / todayRecords.length) * 100)
        : 0
    const rateDiff = todayRate - overview.semesterAvg

    return [
      {
        title: "Total Students",
        value: String(overview.totalStudents),
        description: "Enrolled across all years",
        icon: Users,
        accent: "default",
      },
      {
        title: "Present Today",
        value: String(overview.present),
        description: "Biometric check-ins today",
        icon: UserCheck,
        accent: "success",
        trend:
          presentTrend !== null
            ? `${presentTrend >= 0 ? "+" : ""}${presentTrend} vs yesterday`
            : undefined,
        trendDirection: presentTrend !== null && presentTrend < 0 ? "down" : "up",
      },
      {
        title: "Attendance Rate",
        value: `${overview.semesterAvg}%`,
        description: "Semester average",
        icon: BarChart3,
        accent: "info",
        trend:
          rateDiff !== 0
            ? `${rateDiff >= 0 ? "+" : ""}${rateDiff}% today`
            : "On track today",
        trendDirection: rateDiff >= 0 ? "up" : "down",
      },
      {
        title: "At-Risk",
        value: String(overview.atRisk),
        description: "Below 75% threshold",
        icon: AlertTriangle,
        accent: "warning",
        trend: "Needs follow-up",
        trendDirection: "down",
      },
    ]
  }, [allRecords, today, todayRecords, overview])

  const quickActions = useMemo(
    () => [
      {
        key: "upload",
        label: "Upload logs",
        desc: "Import biometric attendance data",
        Icon: Upload,
        tone: "linear-gradient(145deg, rgba(4,120,87,0.95) 0%, rgba(16,185,129,0.88) 55%, rgba(52,211,153,0.72) 100%)",
        onClick: () => navigate("/admin/upload"),
      },
      {
        key: "attendance",
        label: "Attendance",
        desc: "Search and review check-in records",
        Icon: CalendarCheck,
        tone: "linear-gradient(145deg, rgba(8,31,92,0.95) 0%, rgba(20,71,166,0.82) 55%, rgba(59,130,246,0.72) 100%)",
        onClick: () => navigate("/admin/attendance"),
      },
      {
        key: "year-level",
        label: "Update year level",
        desc: "Promote students to the next year",
        Icon: ArrowUpCircle,
        tone: "linear-gradient(145deg, rgba(124,58,237,0.95) 0%, rgba(139,92,246,0.82) 55%, rgba(167,139,250,0.72) 100%)",
        onClick: () => navigate("/admin/update-year-level"),
      },
      {
        key: "settings",
        label: "Settings",
        desc: "Manage admin and attendance rules",
        Icon: Settings,
        tone: "linear-gradient(145deg, rgba(71,85,105,0.95) 0%, rgba(100,116,139,0.82) 55%, rgba(148,163,184,0.72) 100%)",
        onClick: () => navigate("/admin/settings"),
      },
    ],
    [navigate]
  )

  return (
    <PageShell
      title="Dashboard"
      description="Overview of student attendance and daily monitoring."
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <div className={cn(containerClassName, "lg:col-span-2")}>
          <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Present vs absent trend
              </p>
            </div>
            <div className={trendFilterRowClass}>
              <Select value={trendYearFilter} onValueChange={setTrendYearFilter}>
                <SelectTrigger size="sm" className={trendFilterYearTriggerClass} aria-label="Trend year filter">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Year:</span>
                  <SelectValue placeholder="All years" />
                </SelectTrigger>
                <SelectContent align="end" className="rounded-xl">
                  <SelectItem value={TREND_YEAR_ALL}>All years</SelectItem>
                  {YEAR_LEVELS.map((year) => (
                    <SelectItem key={year} value={year}>
                      {yearLevelLabels[year]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={trendSectionFilter} onValueChange={setTrendSectionFilter}>
                <SelectTrigger size="sm" className={trendFilterTriggerClass} aria-label="Trend section filter">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Section:</span>
                  <SelectValue placeholder="All sections" />
                </SelectTrigger>
                <SelectContent align="end" className="rounded-xl">
                  <SelectItem value={TREND_SECTION_ALL}>All sections</SelectItem>
                  <SelectItem value="a">Section A</SelectItem>
                  <SelectItem value="b">Section B</SelectItem>
                  <SelectItem value="c">Section C</SelectItem>
                </SelectContent>
              </Select>
              <Select value={trendRange} onValueChange={setTrendRange}>
                <SelectTrigger size="sm" className={trendFilterTriggerClass} aria-label="Trend period">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Range:</span>
                  <SelectValue placeholder="Period" />
                </SelectTrigger>
                <SelectContent align="end" className="rounded-xl">
                  <SelectItem value={TREND_RANGE.THIS_WEEK}>This week</SelectItem>
                  <SelectItem value={TREND_RANGE.THIS_MONTH}>This month</SelectItem>
                  <SelectItem value={TREND_RANGE.LAST_MONTH}>Last month</SelectItem>
                  <SelectItem value={TREND_RANGE.THIS_YEAR}>This year</SelectItem>
                  <SelectItem value={TREND_RANGE.LAST_YEAR}>Last year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="rounded-xl bg-violet-50/20 p-1">
            {attendanceTrend.length === 0 ? (
              <div className="flex h-[280px] items-center justify-center px-4 text-center text-sm text-slate-500">
                No attendance records for the selected filters.
              </div>
            ) : (
              <ChartContainer
                id="dashboard-attendance-trend"
                config={{
                  present: { label: "Present", color: PRESENT_STROKE },
                  absent: { label: "Absent / Late", color: ABSENT_STROKE },
                }}
                className="aspect-auto h-[280px] w-full"
              >
                <AreaChart data={attendanceTrend} margin={{ top: 1, right: 8, left: 2, bottom: -2 }}>
                  <defs>
                    <linearGradient id="dashboardTrendPresent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={PRESENT_STROKE} stopOpacity={0.35} />
                      <stop offset="100%" stopColor={PRESENT_STROKE} stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="dashboardTrendAbsent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={ABSENT_STROKE} stopOpacity={0.32} />
                      <stop offset="100%" stopColor={ABSENT_STROKE} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgb(148 163 184 / 0.35)" />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={10}
                    tick={{ fontSize: 11, fontWeight: 500 }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fontSize: 11 }}
                    allowDecimals={false}
                    width={34}
                  />
                  <ChartTooltip
                    cursor={{ stroke: "rgb(148 163 184 / 0.55)", strokeWidth: 1 }}
                    content={<ChartTooltipContent />}
                  />
                  <Area
                    type="natural"
                    dataKey="absent"
                    stroke={ABSENT_STROKE}
                    strokeWidth={1.5}
                    fill="url(#dashboardTrendAbsent)"
                    fillOpacity={1}
                    activeDot={{ r: 4, strokeWidth: 1.5, stroke: "#fff" }}
                  />
                  <Area
                    type="natural"
                    dataKey="present"
                    stroke={PRESENT_STROKE}
                    strokeWidth={2}
                    fill="url(#dashboardTrendPresent)"
                    fillOpacity={1}
                    activeDot={{ r: 4, strokeWidth: 1.5, stroke: "#fff" }}
                  />
                </AreaChart>
              </ChartContainer>
            )}
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-start gap-x-6 gap-y-2 text-xs">
            <span className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
              <span
                className="size-2.5 shrink-0 rounded-full shadow-sm ring-2 ring-white dark:ring-slate-800"
                style={{ backgroundColor: PRESENT_STROKE }}
              />
              Present
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
              <span
                className="size-2.5 shrink-0 rounded-full shadow-sm ring-2 ring-white dark:ring-slate-800"
                style={{ backgroundColor: ABSENT_STROKE }}
              />
              Absent / Late
            </span>
          </div>
        </div>

        <div className={containerClassName}>
          <div className="mb-2">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Year level distribution</p>
          </div>
          {yearLevelDonut.length === 0 ? (
            <div className="flex min-h-[220px] items-center justify-center text-sm text-slate-500">
              No student year levels on record yet.
            </div>
          ) : (
            <>
              <div className="relative mx-auto min-h-[220px] w-full max-w-[300px]">
                <ChartContainer
                  id="dashboard-year-donut"
                  config={donutChartConfig}
                  className="aspect-auto h-[220px] w-full"
                >
                  <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                    <defs>
                      {yearLevelDonut.map((entry, i) => (
                        <linearGradient key={entry.name} id={`dashboardDonutGrad-${i}`} x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor={entry.colorFrom} stopOpacity={0.98} />
                          <stop offset="100%" stopColor={entry.colorTo} stopOpacity={0.72} />
                        </linearGradient>
                      ))}
                    </defs>
                    <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                    <Pie
                      data={yearLevelDonut}
                      cx="50%"
                      cy="50%"
                      innerRadius="55%"
                      outerRadius="92%"
                      paddingAngle={3.5}
                      cornerRadius={7}
                      dataKey="value"
                      nameKey="name"
                      stroke="rgb(255 255 255 / 0.9)"
                      strokeWidth={2}
                    >
                      {yearLevelDonut.map((entry, index) => (
                        <Cell key={entry.name} fill={`url(#dashboardDonutGrad-${index})`} />
                      ))}
                    </Pie>
                  </PieChart>
                </ChartContainer>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-3xl font-bold tabular-nums tracking-tight text-slate-900 dark:text-white">
                      {yearLevelTotal}
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      Total
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                {yearLevelDonut.map((row) => (
                  <div
                    key={row.name}
                    className={cn("flex min-w-0 items-center gap-2 rounded-md px-2 py-1.5", innerShadowClassName)}
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: row.color }} />
                    <span className="min-w-0 truncate text-slate-700 dark:text-slate-200">{row.name}</span>
                    <span className="ml-auto shrink-0 font-semibold tabular-nums text-slate-900 dark:text-white">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:items-stretch">
        <div className={cn("flex h-full w-full flex-col", containerClassNameLg)}>
          <div className="mb-3 shrink-0">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Year level scale</p>
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Enrolled students and semester average per cohort
            </p>
          </div>
          <YearLevelScale rows={yearLevelBars} />
        </div>

        <SectionCompletionCard rows={sectionCompletion} referenceDate={today} />
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-5">
        <div className={cn("overflow-hidden lg:col-span-3", containerClassNameLg)}>
          <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-3">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Recent check-ins</p>
              <p className="text-xs text-slate-500 dark:text-slate-300">
                Latest biometric logs for today.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/admin/attendance")}
              className={cn("inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-700", innerShadowClassName)}
            >
              View all
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="px-5 pb-5">
            {recentCheckIns.length === 0 ? (
              <div className={cn("p-4 text-sm text-muted-foreground", innerCardClassName, "bg-violet-50/20")}>
                No check-ins recorded for today yet.
              </div>
            ) : (
              <div className="grid gap-2">
                {recentCheckIns.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate("/admin/attendance")}
                    className={cn("group relative overflow-hidden p-4 text-left transition hover:-translate-y-0.5", innerCardClassName)}
                  >
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/40 to-transparent opacity-70 dark:from-white/10" />
                    <div className="relative flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                          style={{
                            backgroundImage:
                              "linear-gradient(145deg, rgba(8,31,92,0.95) 0%, rgba(20,71,166,0.82) 55%, rgba(59,130,246,0.72) 100%)",
                          }}
                          aria-hidden
                        >
                          <Fingerprint className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                              {item.name}
                            </p>
                            <span
                              className={cn(
                                "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wide",
                                statusStyles[item.status]
                              )}
                            >
                              {statusLabels[item.status]}
                            </span>
                          </div>
                          <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-300">
                            ID:{" "}
                            <span className="font-semibold text-slate-700 dark:text-slate-200">
                              {item.studentId}
                            </span>
                            · {formatYearSection(item.yearLevel, item.section)}
                          </p>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className="block text-xs font-medium tabular-nums text-slate-500 dark:text-slate-300">
                          AM {item.amTimeIn}
                        </span>
                        <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 transition group-hover:text-slate-900 dark:text-slate-300 dark:group-hover:text-white">
                          Details
                          <ChevronRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className={cn("lg:col-span-2", containerClassNameLg)}>
          <div className="mb-3">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Quick actions</p>
            <p className="text-xs text-slate-500 dark:text-slate-300">Shortcuts to common admin tasks.</p>
          </div>
          <div className="space-y-2">
            {quickActions.map(({ key, label, desc, Icon, tone, onClick }) => (
              <button
                key={key}
                type="button"
                onClick={onClick}
                className={cn("group flex w-full items-center gap-3 p-3 text-left", innerCardClassName, "bg-violet-50/30")}
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                  style={{ backgroundImage: tone }}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {label}
                  </span>
                  <span className="block truncate text-xs text-slate-500 dark:text-slate-300">{desc}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-200" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  )
}
