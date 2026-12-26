import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { UserPlus, CheckCircle2 } from "lucide-react";
import { authApi } from "../../api/authApi";
import { hostelApi } from "../../api/hostelApi";

const Register = () => {
  const [hostels, setHostels] = useState([]);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    hostelId: "",
    roomNumber: "",
    rollNumber: "",
    course: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHostels = async () => {
      try {
        const res = await hostelApi.getAllHostels();
        if (res.data.success) setHostels(res.data.data || []);
      } catch (err) {
        console.error("Failed to load hostels:", err);
      }
    };
    fetchHostels();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setLoading(true);
    try {
      const payload = {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        hostelId: form.hostelId,
        studentDetails: {
          roomNumber: form.roomNumber,
          rollNumber: form.rollNumber,
          course: form.course,
        },
      };
      const res = await authApi.register(payload);
      if (res.data.success) {
        setSuccessMsg(
          "Registration submitted! Once your Warden approves your account, you will receive a verification link via email to set your password.",
        );
        setForm({
          fullName: "",
          email: "",
          phone: "",
          hostelId: "",
          roomNumber: "",
          rollNumber: "",
          course: "",
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="luxury-card rounded-3xl p-8 shadow-2xl"
      >
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
            New Resident
          </p>
          <h1 className="font-luxury mt-2 text-3xl font-bold text-slate-900 dark:text-slate-100">
            Student Registration
          </h1>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            Submit your details for Warden verification and activation
          </p>
        </div>

        {successMsg && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {error && (
          <div className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder="Full Name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
            <input
              type="email"
              required
              placeholder="Official Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
            <select
              required
              value={form.hostelId}
              onChange={(e) => setForm({ ...form, hostelId: e.target.value })}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            >
              <option value="">Select Hostel</option>
              {hostels.map((h) => (
                <option key={h._id} value={h._id}>
                  {h.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <input
              type="text"
              required
              placeholder="Room No."
              value={form.roomNumber}
              onChange={(e) => setForm({ ...form, roomNumber: e.target.value })}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
            <input
              type="text"
              required
              placeholder="Roll Number"
              value={form.rollNumber}
              onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
            <input
              type="text"
              required
              placeholder="Course (e.g., MCA)"
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-lg shadow-[#b88e2f]/20 transition hover:bg-[#a17b24] disabled:opacity-50 dark:bg-[#d4af37] dark:text-[#090d16] dark:hover:bg-[#e3c375] cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
            {loading ? "Submitting..." : "Submit Registration"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
          Already approved?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#b88e2f] hover:underline dark:text-[#d4af37]"
          >
            Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
