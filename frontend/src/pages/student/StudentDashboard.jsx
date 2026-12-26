import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  FileText,
  CreditCard,
  AlertCircle,
  ArrowRight,
  Utensils,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { attendanceApi } from "../../api/attendanceApi";
import { leaveApi } from "../../api/leaveApi";
import { feeApi } from "../../api/feeApi";
import { complaintApi } from "../../api/complaintApi";
import StatsCard from "../../components/dashboard/StatsCard";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const StudentDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    presentDays: 0,
    pendingLeaves: 0,
    verifiedFees: 0,
    openComplaints: 0,
  });
  const [recentComplaints, setRecentComplaints] = useState([]);

  useEffect(() => {
    const loadOverview = async () => {
      try {
        const now = new Date();
        // Saare student overview metrics parallel fetch kar rahe hain
        const [attRes, leaveRes, feeRes, compRes] = await Promise.allSettled([
          attendanceApi.getMyCalendar(now.getMonth() + 1, now.getFullYear()),
          leaveApi.getMyLeaves(),
          feeApi.getMyFees(),
          complaintApi.getMyComplaints(),
        ]);

        const presentDays =
          attRes.status === "fulfilled" && attRes.value.data.success
            ? (attRes.value.data.data || []).filter(
                (d) => d.status === "present",
              ).length
            : 0;

        const leaves =
          leaveRes.status === "fulfilled" && leaveRes.value.data.success
            ? leaveRes.value.data.data || []
            : [];

        const fees =
          feeRes.status === "fulfilled" && feeRes.value.data.success
            ? feeRes.value.data.data || []
            : [];

        const complaints =
          compRes.status === "fulfilled" && compRes.value.data.success
            ? compRes.value.data.data || []
            : [];

        setStats({
          presentDays,
          pendingLeaves: leaves.filter((l) => l.status === "pending").length,
          verifiedFees: fees.filter((f) => f.status === "verified").length,
          openComplaints: complaints.filter((c) => c.status !== "resolved")
            .length,
        });
        setRecentComplaints(complaints.slice(0, 3));
      } catch (err) {
        console.error("Dashboard load error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadOverview();
  }, []);

  if (loading) return <Loader text="Loading Resident Portal..." />;

  const quickActions = [
    {
      label: "Mark Attendance",
      to: "/student/attendance",
      icon: CalendarCheck,
    },
    { label: "Apply Leave / Pass", to: "/student/leaves", icon: FileText },
    { label: "View Mess Menu", to: "/student/mess", icon: Utensils },
    {
      label: "Raise Complaint",
      to: "/student/raise-complaint",
      icon: AlertCircle,
    },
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
          Resident Overview
        </p>
        <h2 className="font-luxury mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
          Welcome back, {user?.fullName?.split(" ")[0] || "Resident"}
        </h2>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          {user?.hostelId?.name || "Campus Hostel"} • Room{" "}
          {user?.studentDetails?.roomNumber || "N/A"} • Roll{" "}
          {user?.studentDetails?.rollNumber || "N/A"}
        </p>
      </motion.div>

      {/* KPI Stats */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Present This Month"
          value={stats.presentDays}
          subtitle="Verified check-ins"
          icon={CalendarCheck}
          accent="emerald"
          delay={0.05}
        />
        <StatsCard
          title="Pending Leaves"
          value={stats.pendingLeaves}
          subtitle="Awaiting approval"
          icon={FileText}
          accent="gold"
          delay={0.1}
        />
        <StatsCard
          title="Verified Fees"
          value={stats.verifiedFees}
          subtitle="Approved receipts"
          icon={CreditCard}
          accent="sky"
          delay={0.15}
        />
        <StatsCard
          title="Open Complaints"
          value={stats.openComplaints}
          subtitle="In progress / pending"
          icon={AlertCircle}
          accent="rose"
          delay={0.2}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.to}
              to={action.to}
              className="luxury-card group flex items-center justify-between rounded-2xl p-4 transition hover:border-[#c9a24b]/60"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-[#c9a24b]/30 bg-[#c9a24b]/10 p-2 text-[#b88e2f] dark:text-[#d4af37]">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {action.label}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#b88e2f] dark:group-hover:text-[#d4af37]" />
            </Link>
          );
        })}
      </div>

      {/* Recent Complaints */}
      <div className="luxury-card rounded-3xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-luxury text-xl font-semibold text-slate-900 dark:text-slate-100">
            Recent Complaints
          </h3>
          <Link
            to="/student/complaints"
            className="text-xs font-semibold uppercase tracking-wider text-[#b88e2f] hover:underline dark:text-[#d4af37]"
          >
            View All
          </Link>
        </div>
        {recentComplaints.length === 0 ? (
          <p className="text-sm text-slate-500">No complaints raised yet.</p>
        ) : (
          <div className="space-y-3">
            {recentComplaints.map((c) => (
              <div
                key={c._id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-slate-900/40"
              >
                <div>
                  <p className="text-xs font-bold text-[#b88e2f] dark:text-[#d4af37]">
                    {c.ticketId}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {c.title}
                  </p>
                </div>
                <StatusBadge status={c.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
