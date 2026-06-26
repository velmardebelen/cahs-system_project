const studentsByYear = {
  first: [
    { id: "2024-001", name: "Maria Santos", section: "a", status: "present", present: 43, absent: 2, late: 1, attendanceRate: 92 },
    { id: "2024-002", name: "Juan Dela Cruz", section: "a", status: "present", present: 41, absent: 3, late: 2, attendanceRate: 88 },
    { id: "2024-003", name: "Ana Reyes", section: "b", status: "absent", present: 33, absent: 8, late: 5, attendanceRate: 71 },
    { id: "2024-004", name: "Carlo Mendoza", section: "b", status: "at-risk", present: 31, absent: 10, late: 5, attendanceRate: 68 },
    { id: "2024-005", name: "Patricia Lim", section: "c", status: "present", present: 44, absent: 1, late: 1, attendanceRate: 95 },
    { id: "2024-006", name: "Mark Villanueva", section: "c", status: "present", present: 39, absent: 4, late: 3, attendanceRate: 84 },
    { id: "2024-007", name: "Sophia Garcia", section: "a", status: "at-risk", present: 33, absent: 7, late: 6, attendanceRate: 72 },
    { id: "2024-008", name: "Daniel Torres", section: "b", status: "present", present: 42, absent: 2, late: 2, attendanceRate: 90 },
  ],
  second: [
    { id: "2023-101", name: "Isabella Cruz", section: "a", status: "present", present: 42, absent: 2, late: 2, attendanceRate: 91 },
    { id: "2023-102", name: "Gabriel Ramos", section: "a", status: "present", present: 40, absent: 4, late: 2, attendanceRate: 86 },
    { id: "2023-103", name: "Elena Navarro", section: "b", status: "at-risk", present: 30, absent: 11, late: 5, attendanceRate: 69 },
    { id: "2023-104", name: "Miguel Fernandez", section: "b", status: "absent", present: 32, absent: 9, late: 5, attendanceRate: 74 },
    { id: "2023-105", name: "Camille Aquino", section: "c", status: "present", present: 43, absent: 1, late: 2, attendanceRate: 93 },
    { id: "2023-106", name: "Rafael Santos", section: "c", status: "present", present: 41, absent: 3, late: 2, attendanceRate: 89 },
    { id: "2023-107", name: "Nicole Bautista", section: "a", status: "present", present: 40, absent: 3, late: 3, attendanceRate: 87 },
    { id: "2023-108", name: "James Morales", section: "b", status: "at-risk", present: 31, absent: 10, late: 5, attendanceRate: 70 },
  ],
  third: [
    { id: "2022-201", name: "Andrea Castillo", section: "a", status: "present", present: 44, absent: 1, late: 1, attendanceRate: 94 },
    { id: "2022-202", name: "Christian Lopez", section: "a", status: "present", present: 39, absent: 4, late: 3, attendanceRate: 85 },
    { id: "2022-203", name: "Hannah Rivera", section: "b", status: "absent", present: 32, absent: 9, late: 5, attendanceRate: 73 },
    { id: "2022-204", name: "Vincent Tan", section: "b", status: "present", present: 41, absent: 3, late: 2, attendanceRate: 88 },
    { id: "2022-205", name: "Bianca Flores", section: "c", status: "at-risk", present: 30, absent: 11, late: 5, attendanceRate: 67 },
    { id: "2022-206", name: "Kevin Ong", section: "c", status: "present", present: 42, absent: 2, late: 2, attendanceRate: 90 },
    { id: "2022-207", name: "Jasmine Yu", section: "a", status: "present", present: 43, absent: 2, late: 1, attendanceRate: 92 },
    { id: "2022-208", name: "Adrian Chua", section: "b", status: "at-risk", present: 33, absent: 8, late: 5, attendanceRate: 71 },
  ],
  fourth: [
    { id: "2021-301", name: "Louise Hernandez", section: "a", status: "present", present: 45, absent: 1, late: 0, attendanceRate: 96 },
    { id: "2021-302", name: "Francis Domingo", section: "a", status: "present", present: 42, absent: 2, late: 2, attendanceRate: 91 },
    { id: "2021-303", name: "Angela Sy", section: "b", status: "present", present: 41, absent: 3, late: 2, attendanceRate: 89 },
    { id: "2021-304", name: "Ryan Padilla", section: "b", status: "at-risk", present: 31, absent: 10, late: 5, attendanceRate: 68 },
    { id: "2021-305", name: "Claire Tan", section: "c", status: "absent", present: 33, absent: 8, late: 5, attendanceRate: 72 },
    { id: "2021-306", name: "Nathan Go", section: "c", status: "present", present: 40, absent: 4, late: 2, attendanceRate: 87 },
    { id: "2021-307", name: "Stephanie Wu", section: "a", status: "present", present: 43, absent: 2, late: 1, attendanceRate: 93 },
    { id: "2021-308", name: "Jerome Lee", section: "b", status: "present", present: 39, absent: 4, late: 3, attendanceRate: 86 },
  ],
}

export function getStudentsByYear(yearLevel) {
  return studentsByYear[yearLevel] ?? []
}
