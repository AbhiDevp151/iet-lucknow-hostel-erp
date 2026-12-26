// Status ke hisaab se subtle luxury badge colors
const STATUS_STYLES = {
  pending:
    "bg-amber-500/10 text-amber-700 border-amber-500/30 dark:text-amber-300",
  approved:
    "bg-emerald-500/10 text-emerald-700 border-emerald-500/30 dark:text-emerald-300",
  verified:
    "bg-emerald-500/10 text-emerald-700 border-emerald-500/30 dark:text-emerald-300",
  resolved:
    "bg-emerald-500/10 text-emerald-700 border-emerald-500/30 dark:text-emerald-300",
  present:
    "bg-emerald-500/10 text-emerald-700 border-emerald-500/30 dark:text-emerald-300",
  in_progress: "bg-sky-500/10 text-sky-700 border-sky-500/30 dark:text-sky-300",
  rejected:
    "bg-rose-500/10 text-rose-700 border-rose-500/30 dark:text-rose-300",
  absent: "bg-rose-500/10 text-rose-700 border-rose-500/30 dark:text-rose-300",
};

const StatusBadge = ({ status = "pending" }) => {
  // Snake case ko readable English mein badlo (e.g., "in_progress" -> "In Progress")
  const normalized = String(status).toLowerCase();
  const label = normalized.replaceAll("_", " ");
  const style =
    STATUS_STYLES[normalized] ||
    "bg-slate-500/10 text-slate-700 border-slate-500/30 dark:text-slate-300";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${style}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
};

export default StatusBadge;
