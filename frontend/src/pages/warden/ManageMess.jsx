import { useEffect, useState } from "react";
import { Utensils, Star, Save } from "lucide-react";
import { messApi } from "../../api/messApi";
import Loader from "../../components/common/Loader";

const ManageMess = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    day: "Monday",
    breakfast: "",
    lunch: "",
    snacks: "",
    dinner: "",
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    const loadFeedback = async () => {
      try {
        const res = await messApi.getFeedbackReport();
        if (res.data.success) setFeedbacks(res.data.data || []);
      } catch (error) {
        console.error("Failed to load feedback:", error);
      } finally {
        setLoading(false);
      }
    };
    loadFeedback();
  }, []);

  const handleUpdateMenu = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const res = await messApi.updateWeeklyMenu(form);
      if (res.data.success) {
        setMsg(`Menu for ${form.day} updated successfully.`);
        setForm({ ...form, breakfast: "", lunch: "", snacks: "", dinner: "" });
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Failed to update mess menu.");
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <form
        onSubmit={handleUpdateMenu}
        className="luxury-card space-y-4 rounded-3xl p-6 lg:col-span-2"
      >
        <h2 className="font-luxury flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
          <Utensils className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
          Update Weekly Menu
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
        <select
          value={form.day}
          onChange={(e) => setForm({ ...form, day: e.target.value })}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        >
          {[
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ].map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        {["breakfast", "lunch", "snacks", "dinner"].map((meal) => (
          <input
            key={meal}
            type="text"
            required
            placeholder={`${meal.charAt(0).toUpperCase() + meal.slice(1)} items`}
            value={form[meal]}
            onChange={(e) => setForm({ ...form, [meal]: e.target.value })}
            className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          />
        ))}
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#b88e2f] py-3 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#a17b24] dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
        >
          <Save className="h-4 w-4" /> Save Menu
        </button>
      </form>

      <div className="luxury-card rounded-3xl p-6 lg:col-span-3">
        <h3 className="font-luxury mb-4 flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
          <Star className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
          Recent Meal Ratings
        </h3>
        {loading ? (
          <Loader text="Loading Ratings..." />
        ) : feedbacks.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No meal feedback submitted yet.
          </p>
        ) : (
          <div className="space-y-3">
            {feedbacks.map((fb) => (
              <div
                key={fb._id}
                className="rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-slate-900/40"
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="uppercase tracking-wider text-[#b88e2f] dark:text-[#d4af37]">
                    {fb.mealType}
                  </span>
                  <span className="text-slate-700 dark:text-slate-200">
                    {fb.rating} / 5 ★
                  </span>
                </div>
                {fb.comment && (
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                    {fb.comment}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageMess;
