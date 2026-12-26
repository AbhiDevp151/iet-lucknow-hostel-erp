import { Menu, Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

// Har dashboard ke top par dikhne wala sticky header
const DashboardHeader = ({ title, subtitle, onMenuClick }) => {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-900/10 bg-[#faf9f6]/80 px-4 py-4 backdrop-blur-xl transition-colors dark:border-[#d4af37]/15 dark:bg-[#090d16]/80 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        {/* Mobile sidebar toggle */}
        <button
          onClick={onMenuClick}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 text-slate-700 dark:border-[#d4af37]/25 dark:text-slate-200 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <h1 className="font-luxury text-xl font-semibold text-slate-900 dark:text-slate-100 sm:text-2xl">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right side: Theme Toggle + User Avatar */}
      <div className="flex items-center gap-3">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 bg-white/70 text-slate-700 transition hover:border-[#c9a24b] dark:border-[#d4af37]/25 dark:bg-slate-900/70 dark:text-[#d4af37] cursor-pointer"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </motion.button>

        <div className="hidden items-center gap-2.5 rounded-xl border border-slate-900/10 bg-white/70 px-3 py-1.5 dark:border-[#d4af37]/20 dark:bg-slate-900/60 sm:flex">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#b88e2f] text-xs font-bold text-white dark:bg-[#d4af37] dark:text-[#090d16]">
            {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              {user?.fullName || "User"}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-[#b88e2f] dark:text-[#d4af37]">
              {user?.role?.replace("_", " ")}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
