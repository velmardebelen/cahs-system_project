import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import LandingPage from "@/pages/landingpage"
import LoginPage from "@/pages/auth/login"
import AdminLayout from "@/layout/adminLayout"
import Dashboard from "@/pages/admin/dashboard"
import FirstYear from "@/pages/admin/firstYear"
import SecondYear from "@/pages/admin/secondYear"
import ThirdYear from "@/pages/admin/thirdYear"
import FourthYear from "@/pages/admin/fourthYear"
import UploadLogs from "@/pages/admin/uploadLogs"
import Attendance from "@/pages/admin/attendance"
import UpdateYearLevel from "@/pages/admin/updateYearLevel"
import Settings from "@/pages/admin/setting"
import Archive from "@/pages/admin/archive"
import Notifications from "@/pages/admin/notification"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="students/first-year" element={<FirstYear />} />
          <Route path="students/second-year" element={<SecondYear />} />
          <Route path="students/third-year" element={<ThirdYear />} />
          <Route path="students/fourth-year" element={<FourthYear />} />
          <Route path="upload" element={<UploadLogs />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="update-year-level" element={<UpdateYearLevel />} />
          <Route path="archive" element={<Archive />} />
          <Route path="settings" element={<Settings />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
