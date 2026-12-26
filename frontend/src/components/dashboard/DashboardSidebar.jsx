import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarCheck,
  FileText,
  Utensils,
  CreditCard,
  AlertCircle,
  User,
  Users,
  ShieldCheck,
  Building2,
  ClipboardList,
  Megaphone,
  UserCheck,
  LogOut,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

// Role ke mutabik sidebar navigation links
const MENU_BY_ROLE = {
  student: [
    { label: "Dashboard", to: "/student/dashboard", icon: LayoutDashboard },
    { label: "My Attendance", to: "/student/attendance", icon: CalendarCheck },
    { label: "Leaves & Gate Pass", to: "/student/leaves", icon: FileText },
    { label: "Mess Menu", to: "/student/mess", icon: Utensils },
    { label: "My Fees", to: "/student/fees", icon: CreditCard },
    {
      label: "Raise Complaint",
      to: "/student/raise-complaint",
      icon: AlertCircle,
    },
    { label: "My Complaints", to: "/student/complaints", icon: ClipboardList },
    { label: "Profile", to: "/student/profile", icon: User },
  ],
  staff: [
    { label: "Dashboard", to: "/staff/dashboard", icon: LayoutDashboard },
    { label: "Attendance", to: "/staff/attendance", icon: CalendarCheck },
    { label: "Gate Pass Verify", to: "/staff/gate-pass", icon: ShieldCheck },
    { label: "My Tasks", to: "/staff/tasks", icon: ClipboardList },
  ],
  warden: [
    { label: "Dashboard", to: "/warden/dashboard", icon: LayoutDashboard },
    { label: "Pending Students", to: "/warden/pending", icon: UserCheck },
    { label: "Manage Students", to: "/warden/students", icon: Users },
    { label: "Leave Requests", to: "/warden/leaves", icon: FileText },
    { label: "Manage Mess", to: "/warden/mess", icon: Utensils },
    { label: "Live Attendance", to: "/warden/attendance", icon: CalendarCheck },
    { label: "Manage Fees", to: "/warden/fees", icon: CreditCard },
    { label: "Manage Staff", to: "/warden/staff", icon: ShieldCheck },
    { label: "Complaints", to: "/warden/complaints", icon: AlertCircle },
    { label: "Post Notice", to: "/warden/notices", icon: Megaphone },
  ],
  matron: [
    { label: "Dashboard", to: "/warden/dashboard", icon: LayoutDashboard },
    { label: "Pending Students", to: "/warden/pending", icon: UserCheck },
    { label: "Live Attendance", to: "/warden/attendance", icon: CalendarCheck },
    { label: "Leave Requests", to: "/warden/leaves", icon: FileText },
    { label: "Complaints", to: "/warden/complaints", icon: AlertCircle },
  ],
  super_admin: [
    { label: "Overview", to: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Manage Hostels", to: "/admin/hostels", icon: Building2 },
    { label: "Manage Wardens", to: "/admin/wardens", icon: Users },
    { label: "Leadership", to: "/admin/leadership", icon: ShieldCheck },
    //{ label: "Live Attendance", to: "/warden/attendance", icon: CalendarCheck },
    //{ label: "Manage Fees", to: "/warden/fees", icon: CreditCard },
    { label: "Post Notice", to: "/warden/notices", icon: Megaphone },
  ],
};

const DashboardSidebar = ({ open, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const items = MENU_BY_ROLE[user?.role] || [];

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-900/10 bg-[#faf9f6] transition-transform duration-300 dark:border-[#d4af37]/15 dark:bg-[#070a12] lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top Brand */}
        <div className="flex items-center justify-between border-b border-slate-900/10 px-5 py-4 dark:border-[#d4af37]/15">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#c9a24b]/40 bg-[#c9a24b]/10 text-[#b88e2f] dark:text-[#d4af37]">
              <Building2 className="h-4 w-4" />
            </div>
            <span className="font-luxury text-lg font-semibold text-slate-900 dark:text-slate-100">
              IET ERP
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-900 dark:hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#b88e2f] text-white shadow-md shadow-[#b88e2f]/20 dark:bg-[#d4af37] dark:text-[#090d16]"
                      : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-100"
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Logout */}
        <div className="border-t border-slate-900/10 p-3 dark:border-[#d4af37]/15">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-500/10 dark:text-rose-400 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
