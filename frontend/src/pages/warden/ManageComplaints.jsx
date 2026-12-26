import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { complaintApi } from "../../api/complaintApi";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const ManageComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const fetchComplaints = async () => {
    try {
      const res = await complaintApi.getAllComplaints();
      if (res.data.success) setComplaints(res.data.data || []);
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to load complaints.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleUpdate = async (id, status) => {
    setMsg("");
    setErr("");
    try {
      const res = await complaintApi.updateStatus(id, { status });
      if (res.data.success) {
        setMsg(`Complaint updated to ${status.replace("_", " ")}.`);
        setComplaints((prev) =>
          prev.map((c) => (c._id === id ? { ...c, status } : c)),
        );
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to update complaint.");
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-luxury flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
        <AlertCircle className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
        Manage Complaints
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
        <Loader text="Loading Complaints..." />
      ) : complaints.length === 0 ? (
        <div className="luxury-card rounded-3xl p-10 text-center text-sm text-slate-500">
          No complaints raised yet.
        </div>
      ) : (
        <div className="space-y-4">
          {complaints.map((c) => (
            <div
              key={c._id}
              className="luxury-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="text-xs font-bold text-[#b88e2f] dark:text-[#d4af37]">
                    {c.ticketId}
                  </span>
                  <StatusBadge status={c.status} />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {c.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  By: {c.studentId?.fullName || "Student"} • {c.roomOrArea} •{" "}
                  {c.category} • Priority: {c.priority}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {c.status === "pending" && (
                  <button
                    onClick={() => handleUpdate(c._id, "in_progress")}
                    className="rounded-xl bg-amber-500/90 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-amber-600 cursor-pointer"
                  >
                    Mark In Progress
                  </button>
                )}
                {c.status !== "resolved" && (
                  <button
                    onClick={() => handleUpdate(c._id, "resolved")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Resolve
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageComplaints;
