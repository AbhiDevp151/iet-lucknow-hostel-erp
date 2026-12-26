import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/common/ProtectedRoute";
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";

// Public Pages
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import HostelDetail from "./pages/public/HostelDetail";
import Notices from "./pages/public/Notices";

// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import VerifyLink from "./pages/auth/VerifyLink";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

// Student Pages
import StudentDashboard from "./pages/student/StudentDashboard";
import MyAttendance from "./pages/student/MyAttendance";
import MyLeaves from "./pages/student/MyLeaves";
import MessMenu from "./pages/student/MessMenu";
import MyFees from "./pages/student/MyFees";
import RaiseComplaint from "./pages/student/RaiseComplaint";
import MyComplaints from "./pages/student/MyComplaints";
import MyProfile from "./pages/student/MyProfile";

// Staff Pages
import StaffDashboard from "./pages/staff/StaffDashboard";
import StaffAttendance from "./pages/staff/StaffAttendance";
import GatePassVerify from "./pages/staff/GatePassVerify";
import MyTasks from "./pages/staff/MyTasks";

// Warden Pages
import WardenDashboard from "./pages/warden/WardenDashboard";
import PendingStudents from "./pages/warden/PendingStudents";
import ManageStudents from "./pages/warden/ManageStudents";
import ManageLeaves from "./pages/warden/ManageLeaves";
import ManageMess from "./pages/warden/ManageMess";
import LiveAttendance from "./pages/warden/LiveAttendance";
import ManageFees from "./pages/warden/ManageFees";
import ManageStaff from "./pages/warden/ManageStaff";
import ManageComplaints from "./pages/warden/ManageComplaints";
import PostNotice from "./pages/warden/PostNotice";

// Admin Pages
import SuperAdminLogin from "./pages/admin/SuperAdminLogin";
import SuperAdminDashboard from "./pages/admin/SuperAdminDashboard";
import ManageHostels from "./pages/admin/ManageHostels";
import ManageLeadership from "./pages/admin/ManageLeadership";
import ManageWardens from "./pages/admin/ManageWardens";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* === PUBLIC ROUTES === */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/hostels/:slug" element={<HostelDetail />} />
          <Route path="/notices" element={<Notices />} />

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-link/:token" element={<VerifyLink />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
        </Route>

        {/* Dedicated Super Admin Login */}
        <Route path="/admin/login" element={<SuperAdminLogin />} />

        {/* === STUDENT PORTAL === */}
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <DashboardLayout
                title="Student Portal"
                subtitle="Resident Services"
              />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="attendance" element={<MyAttendance />} />
          <Route path="leaves" element={<MyLeaves />} />
          <Route path="mess" element={<MessMenu />} />
          <Route path="fees" element={<MyFees />} />
          <Route path="raise-complaint" element={<RaiseComplaint />} />
          <Route path="complaints" element={<MyComplaints />} />
          <Route path="profile" element={<MyProfile />} />
        </Route>

        {/* === STAFF PORTAL === */}
        <Route
          path="/staff"
          element={
            <ProtectedRoute allowedRoles={["staff"]}>
              <DashboardLayout
                title="Staff Portal"
                subtitle="Operations & Security"
              />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<StaffDashboard />} />
          <Route path="attendance" element={<StaffAttendance />} />
          <Route path="gate-pass" element={<GatePassVerify />} />
          <Route path="tasks" element={<MyTasks />} />
        </Route>

        {/* === WARDEN / MATRON PORTAL === */}
        <Route
          path="/warden"
          element={
            <ProtectedRoute allowedRoles={["warden", "matron", "super_admin"]}>
              <DashboardLayout
                title="Warden Portal"
                subtitle="Hostel Management"
              />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<WardenDashboard />} />
          <Route path="pending" element={<PendingStudents />} />
          <Route path="students" element={<ManageStudents />} />
          <Route path="leaves" element={<ManageLeaves />} />
          <Route path="mess" element={<ManageMess />} />
          <Route path="attendance" element={<LiveAttendance />} />
          <Route path="fees" element={<ManageFees />} />
          <Route path="staff" element={<ManageStaff />} />
          <Route path="complaints" element={<ManageComplaints />} />
          <Route path="notices" element={<PostNotice />} />
        </Route>

        {/* === SUPER ADMIN PORTAL === */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["super_admin"]}>
              <DashboardLayout
                title="Chief Warden Portal"
                subtitle="Executive Control"
              />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<SuperAdminDashboard />} />
          <Route path="hostels" element={<ManageHostels />} />
          <Route path="wardens" element={<ManageWardens />} />
          <Route path="leadership" element={<ManageLeadership />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
