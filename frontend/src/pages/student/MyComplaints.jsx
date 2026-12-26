import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { complaintApi } from "../../api/complaintApi";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const MyComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadComplaints = async () => {
      try {
        const res = await complaintApi.getMyComplaints();
        if (res.data.success) setComplaints(res.data.data || []);
      } catch (err) {
        console.error("Failed to load complaints:", err);
      } finally {
        setLoading(false);
      }
    };
    loadComplaints();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-luxury text-2xl font-bold text-slate-900 dark:text-slate-100">
          My Complaints
        </h2>
        <Link
          to="/student/raise-complaint"
          className="inline-flex items-center gap-2 rounded-xl bg-[#b88e2f] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white dark:bg-[#d4af37] dark:text-[#090d16]"
        >
          <Plus className="h-4 w-4" /> New Complaint
        </Link>
      </div>

      {loading ? (
        <Loader text="Loading Complaints..." />
      ) : complaints.length === 0 ? (
        <div className="luxury-card rounded-3xl p-10 text-center text-sm text-slate-500">
          You have not raised any complaints yet.
        </div>
      ) : (
        <div className="space-y-4">
          {complaints.map((c) => (
            <div key={c._id} className="luxury-card rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#b88e2f] dark:text-[#d4af37]">
                  {c.ticketId}
                </span>
                <StatusBadge status={c.status} />
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                {c.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {c.description}
              </p>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                {c.roomOrArea} • {c.category} • Priority: {c.priority}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyComplaints;
