import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, FileText } from "lucide-react";
import { leaveApi } from "../../api/leaveApi";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const ManageLeaves = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const fetchLeaves = async () => {
    try {
      const res = await leaveApi.getAllLeaves();
      if (res.data.success) setLeaves(res.data.data || []);
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to load leave requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleDecision = async (id, status) => {
    setMsg("");
    setErr("");
    try {
      const res = await leaveApi.updateLeaveStatus(id, { status });
      if (res.data.success) {
        setMsg(res.data.message || `Leave marked as ${status}.`);
        fetchLeaves();
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Could not update leave status.");
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-luxury flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
        <FileText className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
        Manage Leave Requests
      </h2>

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
        <Loader text="Loading Leave Requests..." />
      ) : leaves.length === 0 ? (
        <div className="luxury-card rounded-3xl p-10 text-center text-sm text-slate-500">
          No leave requests submitted yet.
        </div>
      ) : (
        <div className="space-y-4">
          {leaves.map((l) => (
            <div
              key={l._id}
              className="luxury-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#b88e2f] dark:text-[#d4af37]">
                    {(l.leaveType || "leave").replace("_", " ")}
                  </span>
                  <StatusBadge status={l.status} />
                </div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {l.studentId?.fullName || "Student"} — Room{" "}
                  {l.studentId?.studentDetails?.roomNumber || "N/A"}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {l.reason}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {new Date(l.fromDate).toLocaleDateString()} →{" "}
                  {new Date(l.toDate).toLocaleDateString()}
                </p>
              </div>

              {l.status === "pending" && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDecision(l._id, "approved")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                  </button>
                  <button
                    onClick={() => handleDecision(l._id, "rejected")}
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

export default ManageLeaves;
