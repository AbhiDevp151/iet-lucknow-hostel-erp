import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ClipboardList,
  CheckCircle2,
  Clock,
  ShieldCheck,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { staffTaskApi } from "../../api/staffTaskApi";
import StatsCard from "../../components/dashboard/StatsCard";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const StaffDashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Logged-in staff ke assigned tasks fetch kar rahe hain
    const loadOverview = async () => {
      try {
        const res = await staffTaskApi.getMyTasks();
        if (res.data.success) setTasks(res.data.data || []);
      } catch (err) {
        console.error("Failed to load staff tasks:", err);
      } finally {
        setLoading(false);
      }
    };
    loadOverview();
  }, []);

  if (loading) return <Loader text="Loading Staff Portal..." />;

  const pendingCount = tasks.filter((t) => t.status === "pending").length;
  const inProgressCount = tasks.filter(
    (t) => t.status === "in_progress",
  ).length;
  const completedCount = tasks.filter((t) => t.status === "completed").length;

  const quickLinks = [
    { label: "Mark Attendance", to: "/staff/attendance", icon: CalendarCheck },
    { label: "Verify Gate Pass", to: "/staff/gate-pass", icon: ShieldCheck },
    { label: "View My Tasks", to: "/staff/tasks", icon: ClipboardList },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="luxury-card rounded-3xl p-6 sm:p-8"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
          Staff Operations
        </p>
        <h2 className="font-luxury mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
          Welcome, {user?.fullName || "Staff Member"}
        </h2>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          {user?.hostelId?.name || "Campus Hostel"} • Role:{" "}
          {user?.role?.replace("_", " ")}
        </p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid gap-5 sm:grid-cols-3">
        <StatsCard
          title="Pending Duties"
          value={pendingCount}
          subtitle="Awaiting start"
          icon={Clock}
          accent="gold"
          delay={0.05}
        />
        <StatsCard
          title="In Progress"
          value={inProgressCount}
          subtitle="Currently active"
          icon={ClipboardList}
          accent="sky"
          delay={0.1}
        />
        <StatsCard
          title="Completed"
          value={completedCount}
          subtitle="Finished tasks"
          icon={CheckCircle2}
          accent="emerald"
          delay={0.15}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        {quickLinks.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className="luxury-card group flex items-center justify-between rounded-2xl p-4 transition hover:border-[#c9a24b]/60"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-[#c9a24b]/30 bg-[#c9a24b]/10 p-2 text-[#b88e2f] dark:text-[#d4af37]">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {item.label}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#b88e2f] dark:group-hover:text-[#d4af37]" />
            </Link>
          );
        })}
      </div>

      {/* Recent Assigned Duties */}
      <div className="luxury-card rounded-3xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-luxury text-xl font-semibold text-slate-900 dark:text-slate-100">
            Recent Assigned Tasks
          </h3>
          <Link
            to="/staff/tasks"
            className="text-xs font-semibold uppercase tracking-wider text-[#b88e2f] hover:underline dark:text-[#d4af37]"
          >
            View All
          </Link>
        </div>
        {tasks.length === 0 ? (
          <p className="text-sm text-slate-500">No tasks assigned right now.</p>
        ) : (
          <div className="space-y-3">
            {tasks.slice(0, 4).map((task) => (
              <div
                key={task._id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-slate-900/40"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {task.location || task.area || "Campus Area"}
                  </p>
                </div>
                <StatusBadge status={task.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffDashboard;
