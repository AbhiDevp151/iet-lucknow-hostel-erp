import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Search, AlertTriangle } from "lucide-react";
import { leaveApi } from "../../api/leaveApi";
import StatusBadge from "../../components/common/StatusBadge";

const GatePassVerify = () => {
  const [gatePassId, setGatePassId] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Guard dwara student ka Gate Pass ID verify karna
  const handleVerify = async (e) => {
    e.preventDefault();
    if (!gatePassId.trim()) return;
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const res = await leaveApi.verifyGatePass(gatePassId.trim());
      if (res.data.success) {
        setResult(res.data.data);
      } else {
        setError(res.data.message || "Gate pass not found.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid or expired Gate Pass ID.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="luxury-card rounded-3xl p-6 sm:p-8"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-[#c9a24b]/30 bg-[#c9a24b]/10 p-2.5 text-[#b88e2f] dark:text-[#d4af37]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
              Security Checkpoint
            </p>
            <h2 className="font-luxury text-2xl font-bold text-slate-900 dark:text-slate-100">
              Verify Digital Gate Pass
            </h2>
          </div>
        </div>

        <form
          onSubmit={handleVerify}
          className="mt-6 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              required
              placeholder="Enter Gate Pass ID (e.g., GP-GARGI-2026-045)"
              value={gatePassId}
              onChange={(e) => setGatePassId(e.target.value.toUpperCase())}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 py-2.5 pl-10 pr-4 text-sm uppercase tracking-wider outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-[#b88e2f] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#a17b24] disabled:opacity-50 dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
          >
            {loading ? "Checking..." : "Verify"}
          </button>
        </form>
      </motion.div>

      {error && (
        <div className="flex items-center gap-2 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-600 dark:text-rose-300">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="luxury-card rounded-3xl p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/10 pb-4 dark:border-white/10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#b88e2f] dark:text-[#d4af37]">
                {result.gatePassId}
              </p>
              <h3 className="font-luxury mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                {result.studentId?.fullName || "Resident"}
              </h3>
            </div>
            <StatusBadge status={result.status} />
          </div>

          <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-500">Hostel / Room</p>
              <p className="font-medium text-slate-900 dark:text-slate-100">
                {result.hostelId?.name || "N/A"} • Room{" "}
                {result.studentId?.studentDetails?.roomNumber || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Leave Type</p>
              <p className="font-medium capitalize text-slate-900 dark:text-slate-100">
                {(result.leaveType || "leave").replace("_", " ")}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Valid From</p>
              <p className="font-medium text-slate-900 dark:text-slate-100">
                {new Date(result.fromDate).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Valid Until</p>
              <p className="font-medium text-slate-900 dark:text-slate-100">
                {new Date(result.toDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GatePassVerify;
