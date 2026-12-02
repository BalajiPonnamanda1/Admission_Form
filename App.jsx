import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import StudentLayout from "./student/StudentLayout";
import StudentDashboard from "./student/StudentDashboard";
import ApplyAdmission from "./student/ApplyAdmission";
import MyAdmission from "./student/MyAdmission";
import MyProfile from "./student/StudentProfile";

import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import AllAdmissions from "./admin/AllAdmissions";
import AdmissionDetails from "./admin/AdmissionDetails";
import ManageStudents from "./admin/ManageStudents";
import OfflineAdmission from "./admin/OfflineAdmission";
import ClassWiseStudents from "./admin/ClassWiseStudents";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student routes */}
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRole="STUDENT">
              <StudentLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="apply" element={<ApplyAdmission />} />
          <Route path="admission" element={<MyAdmission />} />
          <Route path="profile" element={<MyProfile />} />
        </Route>

        {/* Admin routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="admissions" element={<AllAdmissions />} />
          <Route path="admission/:id" element={<AdmissionDetails />} />
          <Route path="students" element={<ManageStudents />} />
          <Route
            path="offline-admission"
            element={<OfflineAdmission />}
          />
          <Route
            path="class-wise-students"
            element={<ClassWiseStudents />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;