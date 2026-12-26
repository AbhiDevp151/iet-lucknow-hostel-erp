import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Building2,
  Users,
  CalendarCheck,
  CreditCard,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { hostelApi } from "../../api/hostelApi";
import { attendanceApi } from "../../api/attendanceApi";
import { feeApi } from "../../api/feeApi";
import StatsCard from "../../components/dashboard/StatsCard";
import ExportButton from "../../components/common/ExportButton";
import Loader from "../../components/common/Loader";

const SuperAdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    hostels: 0,
    totalStudents: 0,
    presentToday: 0,
    pendingFees: 0,
    hostelBreakdown: [],
  });

  useEffect(() => {
    const loadCombined = async () => {
      try {
        const [hostelRes, attRes, feeRes] = await Promise.allSettled([
          hostelApi.getAllHostels(),
          attendanceApi.getLiveSummary(),
          feeApi.getAllFees(),
        ]);

        const hostels =
          hostelRes.status === "fulfilled" && hostelRes.value.data.success
            ? hostelRes.value.data.data || []
            : [];

        const att =
          attRes.status === "fulfilled" && attRes.value.data.success
            ? attRes.value.data
            : { totalStudents: 0, presentCount: 0, hostelBreakdown: [] };

        const fees =
          feeRes.status === "fulfilled" && feeRes.value.data.success
            ? feeRes.value.data.data || []
            : [];

        setStats({
          hostels: hostels.length,
          totalStudents: att.totalStudents || 0,
          presentToday: att.presentCount || 0,
          pendingFees: fees.filter((f) => f.status === "pending").length,
          hostelBreakdown: att.hostelBreakdown || [],
        });
      } catch (err) {
        console.error("Super admin overview error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadCombined();
  }, []);

  if (loading) return <Loader text="Loading Executive Overview..." />;

  const quickLinks = [
    { label: "Manage Hostels", to: "/admin/hostels", icon: Building2 },
    { label: "Manage Wardens", to: "/admin/wardens", icon: Users },
    {
      label: "Leadership Profiles",
      to: "/admin/leadership",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="luxury-card flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8"
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
            Chief Warden Portal
          </p>
          <h2 className="font-luxury mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
            Campus-Wide Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Combined analytics across Gargi, Apala, and all affiliated
            residences.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ExportButton
            endpoint="/analytics/export/attendance"
            filename="campus-attendance.csv"
            label="Attendance CSV"
          />
          <ExportButton
            endpoint="/analytics/export/fees"
            filename="campus-fees.csv"
            label="Fees CSV"
          />
        </div>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Hostels"
          value={stats.hostels}
          subtitle="Active residences"
          icon={Building2}
          accent="gold"
          delay={0.05}
        />
        <StatsCard
          title="Total Residents"
          value={stats.totalStudents}
          subtitle="Across campus"
          icon={Users}
          accent="sky"
          delay={0.1}
        />
        <StatsCard
          title="Present Today"
          value={stats.presentToday}
          subtitle="Live check-ins"
          icon={CalendarCheck}
          accent="emerald"
          delay={0.15}
        />
        <StatsCard
          title="Pending Fees"
          value={stats.pendingFees}
          subtitle="Awaiting verification"
          icon={CreditCard}
          accent="rose"
          delay={0.2}
        />
      </div>

      {stats.hostelBreakdown.length > 0 && (
        <div className="luxury-card rounded-3xl p-6">
          <h3 className="font-luxury mb-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
            Hostel-wise Live Snapshot
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stats.hostelBreakdown.map((h) => (
              <div
                key={h.hostelName}
                className="rounded-2xl border border-slate-900/10 bg-white/40 p-5 dark:border-white/10 dark:bg-slate-900/40"
              >
                <h4 className="font-luxury text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {h.hostelName}
                </h4>
                <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">
                  Present: {h.present} / {h.total}
                </p>
                <p className="text-xs text-rose-600 dark:text-rose-400">
                  Absent: {h.absent}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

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
    </div>
  );
};

export default SuperAdminDashboard;
