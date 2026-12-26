import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn, Mail, Lock } from "lucide-react";
import { authApi } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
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
        login(user, token);

        // Role ke mutabik respective dashboard par redirect karo
        const redirectMap = {
          student: "/student/dashboard",
          staff: "/staff/dashboard",
          warden: "/warden/dashboard",
          matron: "/warden/dashboard",
          super_admin: "/admin/dashboard",
        };
        navigate(redirectMap[user?.role] || "/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }

    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await authApi.login(form);
      console.log("LOGIN RESPONSE:", res.data);

      if (res.data.success) {
        // Dono formats handle karega: res.data.user ya res.data.data.user
        const userData = res.data.user || res.data.data?.user || res.data.data;
        const jwtToken =
          res.data.token || res.data.accessToken || res.data.data?.token;

        if (userData && jwtToken) {
          login(userData, jwtToken);

          const redirectMap = {
            student: "/student/dashboard",
            staff: "/staff/dashboard",
            warden: "/warden/dashboard",
            matron: "/warden/dashboard",
            super_admin: "/admin/dashboard",
          };

          navigate(redirectMap[userData.role] || "/");
        } else {
          setError(
            "Token ya user data response mein nahi mila. Console check karein.",
          );
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-140px)] max-w-md items-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="luxury-card w-full rounded-3xl p-8 shadow-2xl"
      >
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
            Welcome Back
          </p>
          <h1 className="font-luxury mt-2 text-3xl font-bold text-slate-900 dark:text-slate-100">
            Sign In to ERP
          </h1>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            Access your Student, Staff, or Warden portal
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                placeholder="you@ietlucknow.ac.in"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-slate-900/15 bg-white/70 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-xs font-medium text-[#b88e2f] hover:underline dark:text-[#d4af37]"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full rounded-xl border border-slate-900/15 bg-white/70 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-lg shadow-[#b88e2f]/20 transition hover:bg-[#a17b24] disabled:opacity-50 dark:bg-[#d4af37] dark:text-[#090d16] dark:hover:bg-[#e3c375] cursor-pointer"
          >
            <LogIn className="h-4 w-4" />
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
          New resident?{" "}
          <Link
            to="/register"
            className="font-semibold text-[#b88e2f] hover:underline dark:text-[#d4af37]"
          >
            Submit Registration
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
