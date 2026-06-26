const archivedStudents = [
  {
    id: "2020-401",
    name: "Kristina Valdez",
    section: "a",
    batch: "2020-2024",
    status: "graduated",
    finalAttendanceRate: 94,
    archivedDate: "2024-05-15",
  },
  {
    id: "2020-402",
    name: "Patrick Ocampo",
    section: "a",
    batch: "2020-2024",
    status: "graduated",
    finalAttendanceRate: 91,
    archivedDate: "2024-05-15",
  },
  {
    id: "2020-403",
    name: "Michelle Tan",
    section: "b",
    batch: "2020-2024",
    status: "graduated",
    finalAttendanceRate: 88,
    archivedDate: "2024-05-15",
  },
  {
    id: "2020-404",
    name: "Roberto Cruz",
    section: "b",
    batch: "2020-2024",
    status: "transferred",
    finalAttendanceRate: 82,
    archivedDate: "2024-03-02",
  },
  {
    id: "2020-405",
    name: "Lorraine Sy",
    section: "c",
    batch: "2020-2024",
    status: "graduated",
    finalAttendanceRate: 96,
    archivedDate: "2024-05-15",
  },
  {
    id: "2020-406",
    name: "Anthony Go",
    section: "c",
    batch: "2020-2024",
    status: "dropped",
    finalAttendanceRate: 61,
    archivedDate: "2023-11-20",
  },
  {
    id: "2019-501",
    name: "Diana Ramos",
    section: "a",
    batch: "2019-2023",
    status: "graduated",
    finalAttendanceRate: 93,
    archivedDate: "2023-05-18",
  },
  {
    id: "2019-502",
    name: "Harold Mendoza",
    section: "a",
    batch: "2019-2023",
    status: "graduated",
    finalAttendanceRate: 87,
    archivedDate: "2023-05-18",
  },
  {
    id: "2019-503",
    name: "Grace Villanueva",
    section: "b",
    batch: "2019-2023",
    status: "transferred",
    finalAttendanceRate: 79,
    archivedDate: "2022-12-10",
  },
  {
    id: "2019-504",
    name: "Eric Bautista",
    section: "b",
    batch: "2019-2023",
    status: "graduated",
    finalAttendanceRate: 90,
    archivedDate: "2023-05-18",
  },
  {
    id: "2019-505",
    name: "Janine Flores",
    section: "c",
    batch: "2019-2023",
    status: "graduated",
    finalAttendanceRate: 95,
    archivedDate: "2023-05-18",
  },
  {
    id: "2019-506",
    name: "Marcus Lee",
    section: "c",
    batch: "2019-2023",
    status: "dropped",
    finalAttendanceRate: 58,
    archivedDate: "2022-08-05",
  },
]

export function getArchivedStudents() {
  return archivedStudents
}

export function getArchiveSummary(students = archivedStudents) {
  const graduated = students.filter((s) => s.status === "graduated").length
  const transferred = students.filter((s) => s.status === "transferred").length
  const dropped = students.filter((s) => s.status === "dropped").length

  return {
    total: students.length,
    graduated,
    transferred,
    dropped,
  }
}
