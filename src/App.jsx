import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import HomePage from './pages/Home/HomePage';
import LoginPage from './pages/Login/LoginPage';
import DashboardLayout from './pages/Dashboard/DashboardLayout';

// Admin Pages - Phase 4-5 (Existing)
import AdminOverview from './pages/Dashboard/Admin/AdminOverview';
import AdminStudents from './pages/Dashboard/Admin/AdminStudents';
import AdminTeachers from './pages/Dashboard/Admin/AdminTeachers';
import AdminClasses from './pages/Dashboard/Admin/AdminClasses';
import AdminSettings from './pages/Dashboard/Admin/AdminSettings';

// Admin Pages - Phase 6-11 (Enterprise)
import InstitutionManagement from './pages/Dashboard/Admin/InstitutionManagement';
import InstitutionDetail from './pages/Dashboard/Admin/InstitutionDetail';
import StudentManagement from './pages/Dashboard/Admin/StudentManagement';
import TeacherManagement from './pages/Dashboard/Admin/TeacherManagement';
import Academics from './pages/Dashboard/Admin/Academics';
import AttendanceManagement from './pages/Dashboard/Admin/AttendanceManagement';
import ExamManagement from './pages/Dashboard/Admin/ExamManagement';
import AssignmentManagement from './pages/Dashboard/Admin/AssignmentManagement';
import ReportsManagement from './pages/Dashboard/Admin/ReportsManagement';
import AnalyticsDashboard from './pages/Dashboard/Admin/AnalyticsDashboard';
import AnnouncementsManagement from './pages/Dashboard/Admin/AnnouncementsManagement';
import NotificationsPage from './pages/Dashboard/Admin/NotificationsPage';
import CalendarPage from './pages/Dashboard/Admin/CalendarPage';
import MessagesPage from './pages/Dashboard/Admin/MessagesPage';
import AdminProfile from './pages/Dashboard/Admin/AdminProfile';
import GlobalSearch from './pages/Dashboard/Admin/GlobalSearch';
import EnterpriseSettings from './pages/Dashboard/Admin/EnterpriseSettings';

// Student Pages
import StudentOverview from './pages/Dashboard/Student/StudentOverview';
import StudentInstitutions from './pages/Dashboard/Student/StudentInstitutions';
import InstitutionDashboard from './pages/Dashboard/Student/InstitutionDashboard';
import StudentProfile from './pages/Dashboard/Student/StudentProfile';
import StudentResults from './pages/Dashboard/Student/StudentResults';
import StudentAttendance from './pages/Dashboard/Student/StudentAttendance';
import StudentAssignments from './pages/Dashboard/Student/StudentAssignments';

import ProtectedRoute from './routes/ProtectedRoute';

function DashboardRedirect() {
  const { user } = useAuth();
  if (user?.role === 'admin') {
    return <Navigate to="/dashboard/admin" replace />;
  }
  return <Navigate to="/dashboard/student" replace />;
}

function AppRoutes() {
  const { isAuthenticated, isReady } = useAuth();

  if (!isReady) {
    return null;
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardRedirect />} />

        {/* Admin Routes */}
        <Route path="admin" element={<AdminOverview />} />
        <Route path="admin/students" element={<AdminStudents />} />
        <Route path="admin/teachers" element={<AdminTeachers />} />
        <Route path="admin/classes" element={<AdminClasses />} />
        <Route path="admin/institutions" element={<InstitutionManagement />} />
        <Route path="admin/institutions/:instId" element={<InstitutionDetail />} />
        <Route path="admin/student-management" element={<StudentManagement />} />
        <Route path="admin/teacher-management" element={<TeacherManagement />} />
        <Route path="admin/academics" element={<Academics />} />
        <Route path="admin/attendance" element={<AttendanceManagement />} />
        <Route path="admin/exams" element={<ExamManagement />} />
        <Route path="admin/assignments" element={<AssignmentManagement />} />
        <Route path="admin/reports" element={<ReportsManagement />} />
        <Route path="admin/analytics" element={<AnalyticsDashboard />} />
        <Route path="admin/announcements" element={<AnnouncementsManagement />} />
        <Route path="admin/notifications" element={<NotificationsPage />} />
        <Route path="admin/calendar" element={<CalendarPage />} />
        <Route path="admin/messages" element={<MessagesPage />} />
        <Route path="admin/profile" element={<AdminProfile />} />
        <Route path="admin/search" element={<GlobalSearch />} />
        <Route path="admin/settings" element={<EnterpriseSettings />} />

        {/* Student Routes */}
        <Route path="student" element={<StudentOverview />} />
        <Route path="student/institutions" element={<StudentInstitutions />} />
        <Route path="student/institutions/:instId" element={<InstitutionDashboard />} />
        <Route path="student/profile" element={<StudentProfile />} />
        <Route path="student/results" element={<StudentResults />} />
        <Route path="student/attendance" element={<StudentAttendance />} />
        <Route path="student/assignments" element={<StudentAssignments />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
