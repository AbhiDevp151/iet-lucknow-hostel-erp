import { useEffect, useState } from "react";
import { ShieldCheck, Plus } from "lucide-react";
import { staffTaskApi } from "../../api/staffTaskApi";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const ManageStaff = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: "",
    description: "",
    area: "",
    priority: "medium",
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await staffTaskApi.getAllTasks();
      if (res.data.success) setTasks(res.data.data || []);
    } catch (error) {
      console.error("Failed to load tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAssign = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const res = await staffTaskApi.assignTask(form);
      if (res.data.success) {
        setMsg("Staff task assigned successfully.");
        setForm({ title: "", description: "", area: "", priority: "medium" });
        fetchTasks();
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Could not assign task.");
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <form
        onSubmit={handleAssign}
        className="luxury-card space-y-4 rounded-3xl p-6 lg:col-span-2"
      >
        <h2 className="font-luxury flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          <ShieldCheck className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
          Assign Staff Duty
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
        <input
          type="text"
          required
          placeholder="Task Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />
        <input
          type="text"
          placeholder="Area / Block"
          value={form.area}
          onChange={(e) => setForm({ ...form, area: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />
        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
        <textarea
          rows={3}
          placeholder="Task details..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#a17b24] dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Assign Task
        </button>
      </form>

      <div className="luxury-card rounded-3xl p-6 lg:col-span-3">
        <h3 className="font-luxury mb-4 text-xl font-semibold text-slate-900 dark:text-slate-100">
          Active Staff Duties
        </h3>
        {loading ? (
          <Loader text="Loading Duties..." />
        ) : tasks.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No tasks assigned yet.
          </p>
        ) : (
          <div className="space-y-3">
            {tasks.map((t) => (
              <div
                key={t._id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-slate-900/40"
              >
                <div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    {t.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {t.area || "General"}
                  </p>
                </div>
                <StatusBadge status={t.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageStaff;
