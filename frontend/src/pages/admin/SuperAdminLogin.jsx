import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Mail, Lock, ArrowLeft } from "lucide-react";
import { authApi } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";

const SuperAdminLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await authApi.login(form);
      if (res.data.success) {
        const { user, token } = res.data;
        if (user?.role !== "super_admin") {
          setError(
            "Access denied. This portal is strictly for the Chief Warden.",
          );
          return;
        }
        login(user, token);
        navigate("/admin/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid administrator credentials.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="luxury-bg-mesh flex min-h-screen items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="luxury-card w-full max-w-md rounded-3xl p-8 shadow-2xl"
      >
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 text-[#b88e2f] dark:text-[#d4af37]">
            <Shield className="h-6 w-6" />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
            Executive Access
          </p>
          <h1 className="font-luxury mt-1 text-3xl font-bold text-slate-900 dark:text-slate-100">
            Chief Warden Login
          </h1>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="relative">
            <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="email"
              required
              placeholder="chiefwarden@ietlucknow.ac.in"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="password"
              required
              placeholder="Administrator Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-lg shadow-[#b88e2f]/20 transition hover:bg-[#a17b24] disabled:opacity-50 dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
          >
            {loading ? "Authenticating..." : "Enter Command Center"}
          </button>
        </form>

        <Link
          to="/"
          className="mt-6 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#b88e2f] dark:text-slate-400 dark:hover:text-[#d4af37]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Return to Public Site
        </Link>
      </motion.div>
    </div>
  );
};

export default SuperAdminLogin;
