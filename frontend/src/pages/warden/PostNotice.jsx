import { useState } from "react";
import { Megaphone, Send } from "lucide-react";
import { hostelApi } from "../../api/hostelApi";

const PostNotice = () => {
  const [form, setForm] = useState({ title: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    setLoading(true);
    try {
      const res = await hostelApi.createNotice(form);
      if (res.data.success) {
        setMsg("Notice published successfully to the official board.");
        setForm({ title: "", message: "" });
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to publish notice.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="luxury-card mx-auto max-w-2xl space-y-5 rounded-3xl p-6 sm:p-8"
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
          Official Circular
        </p>
        <h2 className="font-luxury mt-1 flex items-center gap-2 text-3xl font-bold text-slate-900 dark:text-slate-100">
          <Megaphone className="h-6 w-6 text-[#b88e2f] dark:text-[#d4af37]" />
          Post a Notice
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

      <input
        type="text"
        required
        placeholder="Notice Headline"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
      />
      <textarea
        rows={5}
        required
        placeholder="Write the full circular announcement..."
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
      />
      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#a17b24] disabled:opacity-50 dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
      >
        <Send className="h-4 w-4" />
        {loading ? "Publishing..." : "Publish Notice"}
      </button>
    </form>
  );
};

export default PostNotice;
