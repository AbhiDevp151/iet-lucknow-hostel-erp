import { motion } from "framer-motion";

// Dashboard KPI cards (Total Students, Present Today, Pending Fees, etc.)
const StatsCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = "gold",
  delay = 0,
}) => {
  const accentStyles = {
    gold: "text-[#b88e2f] bg-[#c9a24b]/10 border-[#c9a24b]/30 dark:text-[#d4af37]",
    emerald:
      "text-emerald-600 bg-emerald-500/10 border-emerald-500/30 dark:text-emerald-400",
    rose: "text-rose-600 bg-rose-500/10 border-rose-500/30 dark:text-rose-400",
    sky: "text-sky-600 bg-sky-500/10 border-sky-500/30 dark:text-sky-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -3 }}
      className="luxury-card rounded-2xl p-5 transition-all"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p className="font-luxury mt-2 text-3xl font-bold text-slate-900 dark:text-slate-100">
            {value}
          </p>
          {subtitle && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          )}
        </div>
        {Icon && (
          <div
            className={`rounded-xl border p-2.5 ${accentStyles[accent] || accentStyles.gold}`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StatsCard;
