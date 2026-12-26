import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileText, ShieldCheck, Send } from "lucide-react";
import { leaveApi } from "../../api/leaveApi";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const MyLeaves = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    leaveType: "night_out",
    fromDate: "",
    toDate: "",
    reason: "",
    destination: "",
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const fetchLeaves = async () => {
    try {
      const res = await leaveApi.getMyLeaves();
      if (res.data.success) setLeaves(res.data.data || []);
    } catch (error) {
      console.error("Failed to load leaves:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    setSubmitting(true);
    try {
      const res = await leaveApi.applyLeave(form);
      if (res.data.success) {
        setMsg(res.data.message || "Leave request submitted successfully!");
        setForm({
          leaveType: "night_out",
          fromDate: "",
          toDate: "",
          reason: "",
          destination: "",
        });
        fetchLeaves();
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to apply for leave.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      {/* Apply Form */}
      <motion.form
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="luxury-card space-y-4 rounded-3xl p-6 lg:col-span-2"
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
            New Request
          </p>
          <h2 className="font-luxury mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">
            Apply for Leave
          </h2>
        </div>

        {msg && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
            {msg}
          </div>
        )}
        {err && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300">
            {err}
          </div>
        )}

        <select
          value={form.leaveType}
          onChange={(e) => setForm({ ...form, leaveType: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        >
          <option value="night_out">Night Out</option>
          <option value="home_visit">Home Visit</option>
          <option value="medical">Medical Leave</option>
          <option value="day_out">Day Out</option>
        </select>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              From Date
            </label>
            <input
              type="date"
              required
              value={form.fromDate}
              onChange={(e) => setForm({ ...form, fromDate: e.target.value })}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              To Date
            </label>
            <input
              type="date"
              required
              value={form.toDate}
              onChange={(e) => setForm({ ...form, toDate: e.target.value })}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
          </div>
        </div>

        <input
          type="text"
          placeholder="Destination (optional)"
          value={form.destination}
          onChange={(e) => setForm({ ...form, destination: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />

        <textarea
          rows={3}
          required
          placeholder="Reason for leave..."
          value={form.reason}
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#a17b24] disabled:opacity-50 dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
        >
          <Send className="h-4 w-4" />
          {submitting ? "Submitting..." : "Submit Request"}
        </button>
      </motion.form>

      {/* Leave History & Gate Passes */}
      <div className="luxury-card rounded-3xl p-6 lg:col-span-3">
        <h3 className="font-luxury mb-4 flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
          <FileText className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
          My Leave Requests
        </h3>

        {loading ? (
          <Loader text="Loading Leaves..." />
        ) : leaves.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No leave requests found.
          </p>
        ) : (
          <div className="space-y-3">
            {leaves.map((l) => (
              <div
                key={l._id}
                className="rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-slate-900/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#b88e2f] dark:text-[#d4af37]">
                    {(l.leaveType || "leave").replace("_", " ")}
                  </span>
                  <StatusBadge status={l.status} />
                </div>
                <p className="mt-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                  {l.reason}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {new Date(l.fromDate).toLocaleDateString()} →{" "}
                  {new Date(l.toDate).toLocaleDateString()}
                </p>

                {l.status === "approved" && l.gatePassId && (
                  <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="h-4 w-4" />
                    Digital Gate Pass: {l.gatePassId}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyLeaves;
