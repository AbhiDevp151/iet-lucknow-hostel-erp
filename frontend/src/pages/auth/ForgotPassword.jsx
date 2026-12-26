import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, ArrowLeft } from "lucide-react";
import { authApi } from "../../api/authApi";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);
    try {
      const res = await authApi.forgotPassword(email);
      setMessage(
        res.data.message || "If that email exists, a reset link has been sent.",
      );
    } catch (err) {
      setError(err.response?.data?.message || "Unable to send reset link.");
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
        <h1 className="font-luxury text-center text-3xl font-bold text-slate-900 dark:text-slate-100">
          Forgot Password
        </h1>
        <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
          Enter your registered email to receive a password reset link.
        </p>

        {message && (
          <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
            {message}
          </div>
        )}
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
              placeholder="Registered Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-900/15 bg-white/70 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#c9a24b] dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#a17b24] disabled:opacity-50 dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <Link
          to="/login"
          className="mt-6 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#b88e2f] dark:text-slate-400 dark:hover:text-[#d4af37]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
        </Link>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
