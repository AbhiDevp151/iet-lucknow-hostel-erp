import { useEffect, useState } from "react";
import { UserPlus } from "lucide-react";
import axiosClient from "../../api/axiosClient";
import { hostelApi } from "../../api/hostelApi";

const ManageWardens = () => {
  const [hostels, setHostels] = useState([]);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    hostelId: "",
    role: "warden",
  });
  const [creating, setCreating] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    const loadHostels = async () => {
      try {
        const res = await hostelApi.getAllHostels();
        if (res.data.success) setHostels(res.data.data || []);
      } catch (error) {
        console.error("Failed to load hostels:", error);
      }
    };
    loadHostels();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    setCreating(true);
    try {
      const res = await axiosClient.post("/users/wardens", form);
      if (res.data.success) {
        setMsg(res.data.message || "Warden account created successfully!");
        setForm({
          fullName: "",
          email: "",
          password: "",
          hostelId: "",
          role: "warden",
        });
      }
    } catch (error) {
      setErr(
        error.response?.data?.message || "Failed to create warden account.",
      );
    } finally {
      setCreating(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="luxury-card mx-auto max-w-xl space-y-5 rounded-3xl p-6 sm:p-8"
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
          Staff Provisioning
        </p>
        <h2 className="font-luxury mt-1 flex items-center gap-2 text-3xl font-bold text-slate-900 dark:text-slate-100">
          <UserPlus className="h-6 w-6 text-[#b88e2f] dark:text-[#d4af37]" />
          Create Warden / Matron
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
        placeholder="Full Name (e.g., Dr. Sunita Sharma)"
        value={form.fullName}
        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
      />
      <input
        type="email"
        required
        placeholder="Official Email (e.g., warden.gargi@ietlucknow.ac.in)"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
      />
      <input
        type="password"
        required
        minLength={6}
        placeholder="Initial Password (min 6 chars)"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
      />
      <div className="grid grid-cols-2 gap-4">
        <select
          required
          value={form.hostelId}
          onChange={(e) => setForm({ ...form, hostelId: e.target.value })}
          className="rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        >
          <option value="">Select Hostel</option>
          {hostels.map((h) => (
            <option key={h._id} value={h._id}>
              {h.name}
            </option>
          ))}
        </select>
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        >
          <option value="warden">Warden</option>
          <option value="matron">Matron</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={creating}
        className="w-full rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#a17b24] disabled:opacity-50 dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
      >
        {creating ? "Creating..." : "Create Account"}
      </button>
    </form>
  );
};

export default ManageWardens;
