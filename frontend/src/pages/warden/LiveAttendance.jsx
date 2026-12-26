import { useEffect, useState } from "react";
import { Building2, CalendarCheck } from "lucide-react";
import { attendanceApi } from "../../api/attendanceApi";
import { useAuth } from "../../context/AuthContext";
import ExportButton from "../../components/common/ExportButton";
import StatsCard from "../../components/dashboard/StatsCard";
import Loader from "../../components/common/Loader";

const LiveAttendance = () => {
  const { user } = useAuth();
  const [selectedHostel, setSelectedHostel] = useState("ALL");
  const [summary, setSummary] = useState({
    date: "",
    totalStudents: 0,
    presentCount: 0,
    absentCount: 0,
    hostelBreakdown: [],
    presentStudents: [],
    absentStudents: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const res = await attendanceApi.getLiveSummary();
        if (res.data.success) {
          setSummary({
            date: res.data.date || "",
            totalStudents: res.data.totalStudents || 0,
            presentCount: res.data.presentCount || 0,
            absentCount: res.data.absentCount || 0,
            hostelBreakdown: res.data.hostelBreakdown || [],
            presentStudents: res.data.presentStudents || [],
            absentStudents: res.data.absentStudents || [],
          });
        }
      } catch (err) {
        console.error("Attendance summary error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadSummary();
  }, []);

  if (loading) return <Loader text="Loading Live Attendance..." />;

  const filteredPresent = summary.presentStudents.filter(
    (s) => selectedHostel === "ALL" || s.hostelId?.name === selectedHostel,
  );
  const filteredAbsent = summary.absentStudents.filter(
    (s) => selectedHostel === "ALL" || s.hostelId?.name === selectedHostel,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-luxury flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          <CalendarCheck className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
          Live Attendance ({summary.date})
        </h2>
        <ExportButton
          endpoint="/analytics/export/attendance"
          filename={`attendance-${summary.date || "report"}.csv`}
          label="Export CSV"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <StatsCard
          title="Total Residents"
          value={summary.totalStudents}
          accent="gold"
        />
        <StatsCard
          title="Present Today"
          value={summary.presentCount}
          accent="emerald"
        />
        <StatsCard
          title="Absent Today"
          value={summary.absentCount}
          accent="rose"
        />
      </div>

      {user?.role === "super_admin" && summary.hostelBreakdown.length > 0 && (
        <div className="luxury-card rounded-3xl p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              <Building2 className="h-4 w-4 text-[#b88e2f] dark:text-[#d4af37]" />
              Hostel Breakdown
            </h3>
            {selectedHostel !== "ALL" && (
              <button
                onClick={() => setSelectedHostel("ALL")}
                className="text-xs font-semibold text-[#b88e2f] hover:underline dark:text-[#d4af37] cursor-pointer"
              >
                Show All Hostels
              </button>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {summary.hostelBreakdown.map((h) => (
              <div
                key={h.hostelName}
                onClick={() =>
                  setSelectedHostel(
                    selectedHostel === h.hostelName ? "ALL" : h.hostelName,
                  )
                }
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  selectedHostel === h.hostelName
                    ? "border-[#c9a24b] bg-[#c9a24b]/15"
                    : "border-slate-900/10 bg-white/40 hover:border-[#c9a24b]/50 dark:border-white/10 dark:bg-slate-900/40"
                }`}
              >
                <h4 className="font-luxury text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {h.hostelName}
                </h4>
                <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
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

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="luxury-card rounded-3xl p-6">
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Present ({filteredPresent.length})
          </h3>
          <div className="max-h-80 space-y-2 overflow-y-auto">
            {filteredPresent.map((s) => (
              <div
                key={s._id}
                className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-2.5 text-sm"
              >
                <span>{s.fullName}</span>
                <span className="text-xs text-slate-500">
                  {s.hostelId?.name} • Rm{" "}
                  {s.studentDetails?.roomNumber || "N/A"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="luxury-card rounded-3xl p-6">
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            Absent ({filteredAbsent.length})
          </h3>
          <div className="max-h-80 space-y-2 overflow-y-auto">
            {filteredAbsent.map((s) => (
              <div
                key={s._id}
                className="flex items-center justify-between rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-2.5 text-sm"
              >
                <span>{s.fullName}</span>
                <span className="text-xs text-slate-500">
                  {s.hostelId?.name} • Rm{" "}
                  {s.studentDetails?.roomNumber || "N/A"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveAttendance;
