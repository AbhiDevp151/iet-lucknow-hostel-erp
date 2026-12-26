import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertCircle, Send } from "lucide-react";
import { complaintApi } from "../../api/complaintApi";

const RaiseComplaint = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    category: "electrical",
    priority: "medium",
    roomOrArea: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await complaintApi.raiseComplaint(form);
      if (res.data.success) {
        navigate("/student/complaints");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit complaint.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="luxury-card mx-auto max-w-2xl space-y-5 rounded-3xl p-6 sm:p-8"
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
          Help Desk
        </p>
        <h2 className="font-luxury mt-1 flex items-center gap-2 text-3xl font-bold text-slate-900 dark:text-slate-100">
          <AlertCircle className="h-6 w-6 text-[#b88e2f] dark:text-[#d4af37]" />
          Raise a Complaint
        </h2>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300">
          {error}
        </div>
      )}

      <input
        type="text"
        required
        placeholder="Complaint Title (e.g., Ceiling fan not working)"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        >
          <option value="electrical">Electrical</option>
          <option value="plumbing">Plumbing</option>
          <option value="cleaning">Cleaning</option>
          <option value="mess">Mess / Food</option>
          <option value="wifi">Wi-Fi / Internet</option>
          <option value="other">Other</option>
        </select>

        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
          className="rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>

        <input
          type="text"
          required
          placeholder="Room / Area (e.g., Room 204)"
          value={form.roomOrArea}
          onChange={(e) => setForm({ ...form, roomOrArea: e.target.value })}
          className="rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />
      </div>

      <textarea
        rows={4}
        required
        placeholder="Describe the issue clearly..."
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
      />

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#a17b24] disabled:opacity-50 dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
      >
        <Send className="h-4 w-4" />
        {loading ? "Submitting..." : "Submit Complaint"}
      </button>
    </motion.form>
  );
};

export default RaiseComplaint;
