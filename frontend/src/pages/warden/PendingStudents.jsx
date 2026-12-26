import { useEffect, useState } from "react";
import { UserCheck, UserX, Send } from "lucide-react";
import axiosClient from "../../api/axiosClient";
import { authApi } from "../../api/authApi";
import Loader from "../../components/common/Loader";

const PendingStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const fetchPending = async () => {
    try {
      const res = await axiosClient.get("/users/pending-students");
      if (res.data.success) setStudents(res.data.data || []);
    } catch (error) {
      setErr(
        error.response?.data?.message || "Failed to load pending students.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleAction = async (studentId, action) => {
    setMsg("");
    setErr("");
    try {
      const res = await axiosClient.patch(`/users/${studentId}/approval`, {
        action,
      });
      if (res.data.success) {
        setMsg(res.data.message);
        setStudents((prev) => prev.filter((s) => s._id !== studentId));
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Action failed.");
    }
  };

  const handleResendLink = async (studentId) => {
    setMsg("");
    setErr("");
    try {
      const res = await authApi.resendVerificationLink(studentId);
      setMsg(res.data.message || "Verification link resent successfully.");
    } catch (error) {
      setErr(
        error.response?.data?.message || "Could not resend verification link.",
      );
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-luxury text-2xl font-bold text-slate-900 dark:text-slate-100">
        Pending Student Approvals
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
        <Loader text="Loading Pending Queue..." />
      ) : students.length === 0 ? (
        <div className="luxury-card rounded-3xl p-10 text-center text-sm text-slate-500">
          No pending student registrations at the moment.
        </div>
      ) : (
        <div className="space-y-4">
          {students.map((s) => (
            <div
              key={s._id}
              className="luxury-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {s.fullName}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {s.email}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Hostel: {s.hostelId?.name || "N/A"} • Room:{" "}
                  {s.studentDetails?.roomNumber || "N/A"} • Roll:{" "}
                  {s.studentDetails?.rollNumber || "N/A"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handleAction(s._id, "approve")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-700 cursor-pointer"
                >
                  <UserCheck className="h-3.5 w-3.5" /> Approve
                </button>
                <button
                  onClick={() => handleResendLink(s._id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#9c7822] dark:text-[#e3c375] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" /> Resend Link
                </button>
                <button
                  onClick={() => handleAction(s._id, "reject")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-rose-700 cursor-pointer"
                >
                  <UserX className="h-3.5 w-3.5" /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PendingStudents;
