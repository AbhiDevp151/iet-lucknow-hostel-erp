import { useEffect, useState } from "react";
import { Utensils, Star } from "lucide-react";
import { messApi } from "../../api/messApi";
import Loader from "../../components/common/Loader";

const MessMenu = () => {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [mealType, setMealType] = useState("lunch");
  const [comment, setComment] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const res = await messApi.getWeeklyMenu();
        if (res.data.success) setMenu(res.data.data || []);
      } catch (err) {
        console.error("Failed to load mess menu:", err);
      } finally {
        setLoading(false);
      }
    };
    loadMenu();
  }, []);

  const handleFeedback = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await messApi.submitFeedback({ mealType, rating, comment });
      if (res.data.success) {
        setMsg("Thank you! Your meal feedback has been submitted.");
        setComment("");
      }
    } catch (err) {
      setMsg(err.response?.data?.message || "Could not submit feedback.");
    }
  };

  return (
    <div className="space-y-8">
      {/* Weekly Menu */}
      <div className="luxury-card rounded-3xl p-6">
        <div className="mb-6 flex items-center gap-2.5">
          <Utensils className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
          <h2 className="font-luxury text-2xl font-bold text-slate-900 dark:text-slate-100">
            Weekly Mess Menu
          </h2>
        </div>

        {loading ? (
          <Loader text="Loading Menu..." />
        ) : menu.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            The weekly mess menu has not been published yet.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {menu.map((dayItem) => (
              <div
                key={dayItem._id || dayItem.day}
                className="rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-slate-900/40"
              >
                <h3 className="font-luxury text-lg font-semibold text-[#b88e2f] dark:text-[#d4af37]">
                  {dayItem.day}
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <li>
                    <strong className="text-slate-900 dark:text-white">
                      Breakfast:
                    </strong>{" "}
                    {dayItem.breakfast || "—"}
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-white">
                      Lunch:
                    </strong>{" "}
                    {dayItem.lunch || "—"}
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-white">
                      Snacks:
                    </strong>{" "}
                    {dayItem.snacks || "—"}
                  </li>
                  <li>
                    <strong className="text-slate-900 dark:text-white">
                      Dinner:
                    </strong>{" "}
                    {dayItem.dinner || "—"}
                  </li>
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Daily Meal Feedback */}
      <form
        onSubmit={handleFeedback}
        className="luxury-card max-w-xl space-y-4 rounded-3xl p-6"
      >
        <h3 className="font-luxury flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
          <Star className="h-5 w-5 text-[#b88e2f] dark:text-[#d4af37]" />
          Rate Today&apos;s Meal
        </h3>
        {msg && (
          <p className="rounded-xl border border-[#c9a24b]/30 bg-[#c9a24b]/10 p-3 text-xs text-[#9c7822] dark:text-[#e3c375]">
            {msg}
          </p>
        )}
        <div className="grid grid-cols-2 gap-3">
          <select
            value={mealType}
            onChange={(e) => setMealType(e.target.value)}
            className="rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          >
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="snacks">Snacks</option>
            <option value="dinner">Dinner</option>
          </select>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="rounded-xl border border-slate-900/15 bg-white/70 px-3 py-2 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r} Star{r > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>
        <textarea
          rows={2}
          placeholder="Optional feedback on taste or hygiene..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2 text-sm dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100"
        />
        <button
          type="submit"
          className="rounded-xl bg-[#b88e2f] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#a17b24] dark:bg-[#d4af37] dark:text-[#090d16] cursor-pointer"
        >
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default MessMenu;
