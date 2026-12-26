import { useEffect, useState } from "react";
import { CalendarCheck, MapPin } from "lucide-react";
import { attendanceApi } from "../../api/attendanceApi";
import Loader from "../../components/common/Loader";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const MyAttendance = () => {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1); // 1 - 12
  const [year, setYear] = useState(now.getFullYear());
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [marking, setMarking] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const fetchCalendar = async () => {
    setLoading(true);
    try {
      const res = await attendanceApi.getMyAttendance(month, year);
      console.log("CALENDAR RESPONSE:", res.data);

      // Har common backend format ko handle karega
      const list =
        res.data?.data ||
        res.data?.records ||
        res.data?.attendance ||
        res.data?.calendar ||
        (Array.isArray(res.data) ? res.data : []);
      setRecords(Array.isArray(list) ? list : []);
    } catch (error) {
      console.error("Failed to fetch attendance:", error);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCalendar();
  }, [month, year]);

  const handleMarkPresent = () => {
    setMsg("");
    setErr("");
    if (!navigator.geolocation) {
      setErr("Geolocation aapke browser mein supported nahi hai.");
      return;
    }
    setMarking(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await attendanceApi.markAttendance({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
          setMsg(res.data?.message || "Aaj ki attendance mark ho gayi!");
          fetchCalendar();
        } catch (error) {
          setErr(
            error.response?.data?.message ||
              "Attendance mark karne mein error aaya.",
          );
        } finally {
          setMarking(false);
        }
      },
      () => {
        setErr(
          "Location permission allow karein attendance mark karne ke liye.",
        );
        setMarking(false);
      },
    );
  };

  // Date-wise status map banayein (e.g. "2026-12-26" => "present" / "absent")
  const statusMap = {};
  records.forEach((rec) => {
    const rawDate = rec.date || rec.checkInTime || rec.createdAt;
    if (!rawDate) return;
    const d = new Date(rawDate);
    if (isNaN(d)) return;
    const key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    statusMap[key] = (rec.status || "present").toLowerCase();
  });

  // Calendar grid calculations
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDayOfWeek = new Date(year, month - 1, 1).getDay(); // 0 = Sun
  const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  const isTodayMarked = statusMap[todayKey] === "present";

  return (
    <div className="space-y-6">
      {/* Top Card: Mark Today's Attendance */}
      <div className="luxury-card flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
            Daily Check-In
          </p>
          <h2 className="font-luxury mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">
            Mark Today&apos;s Attendance
          </h2>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-[#b88e2f] dark:text-[#d4af37]" />
            Verified via campus GPS geo-fence and evening time window.
          </p>
        </div>

        <button
          onClick={handleMarkPresent}
          disabled={marking || isTodayMarked}
          className={`flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold uppercase tracking-widest transition cursor-pointer ${
            isTodayMarked
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 cursor-not-allowed"
              : "bg-[#d4af37] text-[#090d16] hover:bg-[#c39d2c] disabled:opacity-60"
          }`}
        >
          <CalendarCheck className="h-4 w-4" />
          {isTodayMarked
            ? "Present Today"
            : marking
              ? "Marking..."
              : "Mark Present"}
        </button>
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-400">
          {msg}
        </div>
      )}
      {err && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-400">
          {err}
        </div>
      )}

      {/* Attendance Calendar Grid */}
      <div className="luxury-card rounded-3xl p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-luxury text-xl font-semibold text-slate-900 dark:text-slate-100">
            Attendance History
          </h3>
          <div className="flex items-center gap-3">
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="rounded-xl border border-slate-900/15 bg-white/70 px-3 py-1.5 text-sm dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-100"
            >
              {months.map((m, i) => (
                <option key={m} value={i + 1}>
                  {m}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-24 rounded-xl border border-slate-900/15 bg-white/70 px-3 py-1.5 text-sm dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Legend */}
        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-emerald-500/80" /> Present
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-rose-500/80" /> Absent
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm border border-[#d4af37]" />{" "}
            Today
          </span>
        </div>

        {loading ? (
          <Loader text="Loading Calendar..." />
        ) : (
          <div className="grid grid-cols-7 gap-2 text-center">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div
                key={day}
                className="py-2 text-xs font-semibold uppercase text-slate-500"
              >
                {day}
              </div>
            ))}

            {/* Blank slots before 1st day of month */}
            {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
              <div key={`empty-${idx}`} />
            ))}

            {/* Dates */}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const dateKey = `${year}-${month}-${dayNum}`;
              const status = statusMap[dateKey];
              const isToday = dateKey === todayKey;

              let cellStyle =
                "border-slate-900/10 bg-white/5 text-slate-400 dark:border-white/10";
              if (status === "present") {
                cellStyle =
                  "border-emerald-500/50 bg-emerald-500/20 text-emerald-400 font-semibold";
              } else if (status === "absent") {
                cellStyle =
                  "border-rose-500/50 bg-rose-500/20 text-rose-400 font-semibold";
              }

              return (
                <div
                  key={dayNum}
                  className={`flex h-12 flex-col items-center justify-center rounded-xl border text-sm transition ${cellStyle} ${
                    isToday ? "ring-2 ring-[#d4af37]" : ""
                  }`}
                >
                  <span>{dayNum}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAttendance;
