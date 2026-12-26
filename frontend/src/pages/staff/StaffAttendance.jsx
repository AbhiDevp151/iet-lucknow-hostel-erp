import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  CalendarCheck,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { attendanceApi } from "../../api/attendanceApi";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const StaffAttendance = () => {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [marking, setMarking] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const fetchCalendar = async () => {
    setLoading(true);
    try {
      const res = await attendanceApi.getMyCalendar(month, year);
      if (res.data.success) setRecords(res.data.data || []);
    } catch (error) {
      setErr(
        error.response?.data?.message || "Failed to load attendance history.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCalendar();
  }, [month, year]);

  // GPS Coordinates ke saath staff self check-in
  const handleCheckIn = () => {
    setMsg("");
    setErr("");
    setMarking(true);

    const submitCoords = async (coords = {}) => {
      try {
        const res = await attendanceApi.markAttendance(coords);
        if (res.data.success) {
          setMsg(res.data.message || "Shift attendance marked successfully!");
          fetchCalendar();
        }
      } catch (error) {
        setErr(
          error.response?.data?.message ||
            "Unable to mark attendance. Please check your location.",
        );
      } finally {
        setMarking(false);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          submitCoords({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          }),
        () => submitCoords({}),
      );
    } else {
      submitCoords({});
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="luxury-card flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center"
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
            Duty Check-In
          </p>
          <h2 className="font-luxury mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">
            Staff Attendance
          </h2>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-[#b88e2f] dark:text-[#d4af37]" />
            Verified via campus GPS coordinates.
          </p>
        </div>

        <button
          onClick={handleCheckIn}
          disabled={marking}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#b88e2f] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-lg shadow-[#b88e2f]/20 transition hover:bg-[#a17b24] disabled:opacity-50 dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
        >
          <CalendarCheck className="h-4 w-4" />
          {marking ? "Verifying..." : "Mark Duty Present"}
        </button>
      </motion.div>

      {msg && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {msg}
        </div>
      )}
      {err && (
        <div className="flex items-center gap-2 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-600 dark:text-rose-300">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          {err}
        </div>
      )}

      <div className="luxury-card rounded-3xl p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-luxury text-xl font-semibold text-slate-900 dark:text-slate-100">
            Attendance Log
          </h3>
          <div className="flex gap-2">
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="rounded-xl border border-slate-900/15 bg-white/70 px-3 py-1.5 text-xs font-medium dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {new Date(2026, i).toLocaleString("en-US", { month: "long" })}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-24 rounded-xl border border-slate-900/15 bg-white/70 px-3 py-1.5 text-xs font-medium dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
          </div>
        </div>

        {loading ? (
          <Loader text="Loading Log..." />
        ) : records.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No attendance records found for this month.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {records.map((rec) => (
              <div
                key={rec._id || rec.date}
                className="flex items-center justify-between rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-slate-900/40"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {rec.date}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {rec.checkInTime
                      ? new Date(rec.checkInTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "Checked In"}
                  </p>
                </div>
                <StatusBadge status={rec.status || "present"} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffAttendance;
