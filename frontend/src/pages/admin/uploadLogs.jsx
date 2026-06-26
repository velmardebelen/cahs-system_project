import { useRef, useState } from "react"
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  CloudUpload,
  FolderOpen,
  TableProperties,
  X,
} from "lucide-react"

import { getMockUploadPreview } from "@/data/mockUploadPreview"
import { formatDisplayDate, formatYearSection } from "@/data/mockAttendance"
import { cn } from "@/lib/utils"
import { PageShell } from "@/components/layout/PageShell"
import { TablePagination } from "@/components/ui/table-pagination"
import { usePagination } from "@/hooks/use-pagination"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const ACCEPTED_EXTENSIONS = [".txt", ".csv", ".dat"]
const ACCEPTED_MIME = "text/plain,.csv,.dat"
const FILE_TYPES = [".txt", ".csv", ".dat"]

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

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function getFileExtension(name) {
  const dot = name.lastIndexOf(".")
  return dot >= 0 ? name.slice(dot).toLowerCase() : ""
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

function UploadLogsFileDropzone({ file, isProcessing, onFileSelect, onClear }) {
  const inputRef = useRef(null)
  const dragCounterRef = useRef(0)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState(null)

  function handleFiles(files) {
    const selected = files?.[0]
    if (!selected) return

    const extension = getFileExtension(selected.name)
    if (!ACCEPTED_EXTENSIONS.includes(extension)) {
      setError("Only .txt, .csv, and .dat files are supported.")
      return
    }

    setError(null)
    onFileSelect(selected)
  }

  function handleDragEnter(event) {
    event.preventDefault()
    event.stopPropagation()
    dragCounterRef.current += 1
    setIsDragging(true)
    setError(null)
  }

  function handleDragOver(event) {
    event.preventDefault()
    event.stopPropagation()
    event.dataTransfer.dropEffect = "copy"
    setIsDragging(true)
  }

  function handleDragLeave(event) {
    event.preventDefault()
    event.stopPropagation()
    dragCounterRef.current -= 1
    if (dragCounterRef.current <= 0) {
      dragCounterRef.current = 0
      setIsDragging(false)
    }
  }

  function handleDrop(event) {
    event.preventDefault()
    event.stopPropagation()
    dragCounterRef.current = 0
    setIsDragging(false)
    handleFiles(event.dataTransfer.files)
  }

  function openFilePicker() {
    inputRef.current?.click()
  }

  if (file) {
    const extension = getFileExtension(file.name)

    return (
      <div className="relative overflow-hidden rounded-2xl border border-violet-200/70 bg-gradient-to-br from-violet-50/80 via-background to-background p-4 shadow-sm ring-1 ring-violet-100/60">
        <div className="pointer-events-none absolute -top-14 -right-14 size-32 rounded-full bg-violet-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 size-24 rounded-full bg-primary/10 blur-2xl" />

        <div className="relative flex items-start gap-3.5">
          <div
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-xl shadow-sm ring-1 transition-colors",
              isProcessing
                ? "bg-violet-100 text-violet-700 ring-violet-200/60"
                : "bg-emerald-50 text-emerald-600 ring-emerald-200/60"
            )}
          >
            {isProcessing ? <Spinner className="size-5" /> : <CheckCircle2 className="size-5" />}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate font-medium text-foreground">{file.name}</p>
                  <Badge
                    variant="outline"
                    className="border-violet-200/80 bg-violet-50/80 font-mono text-[10px] uppercase text-violet-700"
                  >
                    {extension.replace(".", "")}
                  </Badge>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {formatFileSize(file.size)}
                  {isProcessing ? " · Parsing log entries…" : " · File ready for preview"}
                </p>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={onClear}
                disabled={isProcessing}
                aria-label="Remove file"
                className="shrink-0 text-muted-foreground hover:text-foreground"
              >
                <X />
              </Button>
            </div>

            {isProcessing && (
              <div className="mt-3 space-y-1.5">
                <Progress value={65} className="h-1.5 bg-violet-100/80" />
                <p className="text-xs text-muted-foreground">
                  Extracting attendance records from biometric export…
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "group relative overflow-hidden rounded-2xl border-2 border-dashed transition-all duration-200",
          isDragging
            ? "scale-[1.005] border-primary bg-primary/5 shadow-lg shadow-primary/10"
            : "border-violet-200/70 bg-gradient-to-b from-violet-50/40 via-background to-background hover:border-violet-300/80 hover:shadow-md"
        )}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,oklch(0.55_0.14_250/0.08),transparent_55%)]" />

        {isDragging && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-primary/5 backdrop-blur-[1px]">
            <div className="flex flex-col items-center gap-1.5 rounded-xl border border-primary/30 bg-background/90 px-5 py-3 shadow-lg">
              <CloudUpload className="size-7 text-primary animate-bounce" />
              <p className="text-sm font-medium text-primary">Drop file to upload</p>
            </div>
          </div>
        )}

        <div className="relative flex flex-col items-center px-6 py-8 text-center">
          <div
            className={cn(
              "mb-3.5 flex size-14 items-center justify-center rounded-2xl ring-1 transition-all duration-200",
              isDragging
                ? "scale-110 bg-primary/15 text-primary ring-primary/30"
                : "bg-violet-100/80 text-violet-700 ring-violet-200/60 group-hover:scale-105 group-hover:bg-violet-100"
            )}
          >
            <CloudUpload className="size-6" />
          </div>

          <div className="max-w-md space-y-1">
            <p className="font-heading text-base font-medium text-foreground">
              Drag & drop your extracted file here
            </p>
            <p className="text-sm text-muted-foreground">
              Upload biometric USB export files to preview attendance logs before import.
            </p>
          </div>

          <div className="my-3.5 flex items-center gap-3">
            <div className="h-px w-10 bg-border" />
            <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">or</span>
            <div className="h-px w-10 bg-border" />
          </div>

          <Button type="button" size="sm" className="gap-2 shadow-sm" onClick={openFilePicker}>
            <FolderOpen />
            Browse Files
          </Button>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            {FILE_TYPES.map((type) => (
              <Badge
                key={type}
                variant="outline"
                className="border-violet-200/60 bg-violet-50/50 font-mono text-[10px] text-violet-700"
              >
                {type}
              </Badge>
            ))}
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_MIME}
          className="hidden"
          onChange={(event) => {
            handleFiles(event.target.files)
            event.target.value = ""
          }}
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive">
          <AlertCircle className="size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  )
}

function UploadLogsPreviewTable({ records, isSample = false }) {
  const pagination = usePagination(records)

  if (records.length === 0) {
    return (
      <Empty className="border border-dashed border-violet-200/60 bg-violet-50/20 py-12">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <TableProperties />
          </EmptyMedia>
          <EmptyTitle>No records found in file</EmptyTitle>
          <EmptyDescription>
            The uploaded file did not contain any readable attendance log entries.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-sm font-medium text-foreground">Preview</h3>
            {isSample && (
              <Badge
                variant="outline"
                className="border-violet-200/60 bg-violet-50/50 text-[10px] font-normal text-violet-700"
              >
                Sample data
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            {isSample
              ? "Sample preview of parsed attendance records from a biometric export file."
              : "Review parsed attendance records before saving to the system."}
          </p>
        </div>
      </div>

      <AttendanceTable
        records={pagination.paginatedItems}
        totalCount={records.length}
        pagination={pagination}
      />
    </div>
  )
}

export default function UploadLogs() {
  const [file, setFile] = useState(null)
  const [previewRecords, setPreviewRecords] = useState(() => getMockUploadPreview())
  const [isProcessing, setIsProcessing] = useState(false)

  function handleFileSelect(selectedFile) {
    setFile(selectedFile)
    setIsProcessing(true)

    window.setTimeout(() => {
      setPreviewRecords(getMockUploadPreview())
      setIsProcessing(false)
    }, 600)
  }

  function handleClear() {
    setFile(null)
    setPreviewRecords(getMockUploadPreview())
    setIsProcessing(false)
  }

  return (
    <PageShell
      title="Upload Logs"
      description="Import attendance from biometric USB export file."
    >
      <UploadLogsFileDropzone
        file={file}
        isProcessing={isProcessing}
        onFileSelect={handleFileSelect}
        onClear={handleClear}
      />
      <UploadLogsPreviewTable records={previewRecords} isSample={!file} />
    </PageShell>
  )
}
