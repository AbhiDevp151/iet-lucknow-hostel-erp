import { useEffect, useState } from "react";
import { CreditCard, CheckCircle2, XCircle } from "lucide-react";
import { feeApi } from "../../api/feeApi";
import StatusBadge from "../../components/common/StatusBadge";
import ExportButton from "../../components/common/ExportButton";
import Loader from "../../components/common/Loader";

const ManageFees = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const fetchFees = async () => {
    try {
      const res = await feeApi.getAllFees();
      if (res.data.success) setFees(res.data.data || []);
    } catch (error) {
      setErr(
        error.response?.data?.message || "Failed to load fee submissions.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  const handleStatus = async (id, status) => {
    setMsg("");
    setErr("");
    try {
      const res = await feeApi.updateFeeStatus(id, { status });
      if (res.data.success) {
        setMsg(`Fee record marked as ${status}.`);
        setFees((prev) =>
          prev.map((f) => (f._id === id ? { ...f, status } : f)),
        );
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Could not update fee status.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-luxury flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          <CreditCard className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
          Manage Fee Verifications
        </h2>
        <ExportButton
          endpoint="/analytics/export/fees"
          filename="hostel-fees-report.csv"
          label="Export CSV"
        />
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

      {loading ? (
        <Loader text="Loading Fee Records..." />
      ) : fees.length === 0 ? (
        <div className="luxury-card rounded-3xl p-10 text-center text-sm text-slate-500">
          No fee receipts submitted yet.
        </div>
      ) : (
        <div className="space-y-4">
          {fees.map((f) => (
            <div
              key={f._id}
              className="luxury-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    ₹{f.amount} — {f.semester}
                  </span>
                  <StatusBadge status={f.status} />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {f.studentId?.fullName || "Student"} • UTR: {f.transactionId}
                </p>
              </div>
              {f.status === "pending" && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleStatus(f._id, "verified")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Verify
                  </button>
                  <button
                    onClick={() => handleStatus(f._id, "rejected")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-rose-700 cursor-pointer"
                  >
                    <XCircle className="h-3.5 w-3.5" /> Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageFees;
