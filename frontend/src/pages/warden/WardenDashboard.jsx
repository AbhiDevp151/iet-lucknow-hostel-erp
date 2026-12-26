import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  UserCheck,
  AlertCircle,
  CalendarCheck,
  FileText,
  CreditCard,
  ArrowRight,
} from "lucide-react";
import axiosClient from "../../api/axiosClient";
import { attendanceApi } from "../../api/attendanceApi";
import { complaintApi } from "../../api/complaintApi";
import { leaveApi } from "../../api/leaveApi";
import { feeApi } from "../../api/feeApi";
import { useAuth } from "../../context/AuthContext";
import StatsCard from "../../components/dashboard/StatsCard";
import Loader from "../../components/common/Loader";

const WardenDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    pendingStudents: 0,
    presentToday: 0,
    totalStudents: 0,
    openComplaints: 0,
    pendingLeaves: 0,
    pendingFees: 0,
  });

  useEffect(() => {
    const loadOverview = async () => {
      try {
        const [pendRes, attRes, compRes, leaveRes, feeRes] =
          await Promise.allSettled([
            axiosClient.get("/users/pending-students"),
            attendanceApi.getLiveSummary(),
            complaintApi.getAllComplaints(),
            leaveApi.getAllLeaves(),
            feeApi.getAllFees(),
          ]);

        const pendingStudents =
          pendRes.status === "fulfilled" && pendRes.value.data.success
            ? (pendRes.value.data.data || []).length
            : 0;

        const attData =
          attRes.status === "fulfilled" && attRes.value.data.success
            ? attRes.value.data
            : { presentCount: 0, totalStudents: 0 };

        const complaints =
          compRes.status === "fulfilled" && compRes.value.data.success
            ? compRes.value.data.data || []
            : [];

        const leaves =
          leaveRes.status === "fulfilled" && leaveRes.value.data.success
            ? leaveRes.value.data.data || []
            : [];

        const fees =
          feeRes.status === "fulfilled" && feeRes.value.data.success
            ? feeRes.value.data.data || []
            : [];

        setStats({
          pendingStudents,
          presentToday: attData.presentCount || 0,
          totalStudents: attData.totalStudents || 0,
          openComplaints: complaints.filter((c) => c.status !== "resolved")
            .length,
          pendingLeaves: leaves.filter((l) => l.status === "pending").length,
          pendingFees: fees.filter((f) => f.status === "pending").length,
        });
      } catch (err) {
        console.error("Warden dashboard error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadOverview();
  }, []);

  if (loading) return <Loader text="Loading Warden Command Center..." />;

  const quickActions = [
    {
      label: "Review Pending Students",
      to: "/warden/pending",
      icon: UserCheck,
    },
    {
      label: "Live Attendance View",
      to: "/warden/attendance",
      icon: CalendarCheck,
    },
    { label: "Approve Leave Requests", to: "/warden/leaves", icon: FileText },
    { label: "Verify Fee Receipts", to: "/warden/fees", icon: CreditCard },
  ];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="luxury-card rounded-3xl p-6 sm:p-8"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
          Hostel Administration
        </p>
        <h2 className="font-luxury mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
          {user?.hostelId?.name || "Hostel"} Command Center
        </h2>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          Logged in as {user?.fullName} ({user?.role?.replace("_", " ")})
        </p>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Pending Approvals"
          value={stats.pendingStudents}
          subtitle="Awaiting verification"
          icon={Users}
          accent="gold"
          delay={0.05}
        />
        <StatsCard
          title="Present Today"
          value={`${stats.presentToday} / ${stats.totalStudents}`}
          subtitle="Live check-ins"
          icon={CalendarCheck}
          accent="emerald"
          delay={0.1}
        />
        <StatsCard
          title="Pending Leaves"
          value={stats.pendingLeaves}
          subtitle="Gate pass queue"
          icon={FileText}
          accent="sky"
          delay={0.15}
        />
        <StatsCard
          title="Open Complaints"
          value={stats.openComplaints}
          subtitle={`${stats.pendingFees} pending fees`}
          icon={AlertCircle}
          accent="rose"
          delay={0.2}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((item) => {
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
    </div>
  );
};

export default WardenDashboard;
