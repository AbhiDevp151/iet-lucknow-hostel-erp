import { useEffect, useState } from "react";
import { ClipboardList, CheckCircle2, Play } from "lucide-react";
import { staffTaskApi } from "../../api/staffTaskApi";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await staffTaskApi.getMyTasks();
      if (res.data.success) setTasks(res.data.data || []);
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleStatusUpdate = async (taskId, status) => {
    setMsg("");
    setErr("");
    try {
      const res = await staffTaskApi.updateTaskStatus(taskId, status);
      if (res.data.success) {
        setMsg(`Task marked as ${status.replace("_", " ")}.`);
        setTasks((prev) =>
          prev.map((t) => (t._id === taskId ? { ...t, status } : t)),
        );
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Could not update task status.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2.5">
        <ClipboardList className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
        <h2 className="font-luxury text-2xl font-bold text-slate-900 dark:text-slate-100">
          My Assigned Duties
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

      {loading ? (
        <Loader text="Loading Duties..." />
      ) : tasks.length === 0 ? (
        <div className="luxury-card rounded-3xl p-10 text-center text-sm text-slate-500">
          You have no assigned tasks at the moment.
        </div>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="luxury-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <StatusBadge status={task.status} />
                  {task.priority && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Priority: {task.priority}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {task.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {task.description || "Routine hostel duty."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {task.status === "pending" && (
                  <button
                    onClick={() => handleStatusUpdate(task._id, "in_progress")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/90 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-amber-600 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" /> Start
                  </button>
                )}
                {task.status !== "completed" && (
                  <button
                    onClick={() => handleStatusUpdate(task._id, "completed")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-emerald-700 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Mark Done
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

export default MyTasks;
