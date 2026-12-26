import { useEffect, useState } from "react";
import { CreditCard, Upload } from "lucide-react";
import { feeApi } from "../../api/feeApi";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";

const MyFees = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    semester: "Sem 1 - 2026",
    amount: "",
    transactionId: "",
    receiptUrl: "",
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [receiptFile, setReceiptFile] = useState(null);

  const fetchFees = async () => {
    try {
      const res = await feeApi.getMyFees();
      if (res.data.success) setFees(res.data.data || []);
    } catch (error) {
      console.error("Failed to load fees:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    setSubmitting(true);
    try {
      const res = await feeApi.submitFee({
        ...form,
        amount: Number(form.amount),
      });
      if (res.data.success) {
        setMsg(res.data.message || "Fee receipt submitted for verification.");
        setForm({
          semester: "Sem 1 - 2026",
          amount: "",
          transactionId: "",
          receiptUrl: "",
        });
        fetchFees();
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to submit fee record.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <form
        onSubmit={handleSubmit}
        className="luxury-card space-y-4 rounded-3xl p-6 lg:col-span-2"
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
            Payment Submission
          </p>
          <h2 className="font-luxury mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">
            Upload Fee Receipt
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
          placeholder="Semester (e.g., Sem 1 - 2026)"
          value={form.semester}
          onChange={(e) => setForm({ ...form, semester: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />
        <input
          type="number"
          required
          placeholder="Amount (INR)"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />
        <input
          type="text"
          required
          placeholder="UTR / Transaction ID"
          value={form.transactionId}
          onChange={(e) => setForm({ ...form, transactionId: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />
        <input
          type="file"
          accept="image/*,.pdf"
          onChange={(e) => setReceiptFile(e.target.files[0])}
          className="w-full rounded-lg bg-slate-900 border border-slate-700 p-2.5 text-sm text-slate-200 file:mr-3 file:rounded file:border-0 file:bg-amber-400 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-slate-950"
        />
        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#a17b24] disabled:opacity-50 dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
        >
          <Upload className="h-4 w-4" />
          {submitting ? "Submitting..." : "Submit Receipt"}
        </button>
      </form>

      <div className="luxury-card rounded-3xl p-6 lg:col-span-3">
        <h3 className="font-luxury mb-4 flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
          <CreditCard className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
          Fee History
        </h3>
        {loading ? (
          <Loader text="Loading Fee Records..." />
        ) : fees.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No fee payments submitted yet.
          </p>
        ) : (
          <div className="space-y-3">
            {fees.map((f) => (
              <div
                key={f._id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-slate-900/40"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {f.semester} — ₹{f.amount}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    UTR: {f.transactionId}
                  </p>
                  {f.remarks && (
                    <p className="mt-1 text-xs text-rose-500">
                      Note: {f.remarks}
                    </p>
                  )}
                </div>
                <StatusBadge status={f.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyFees;
