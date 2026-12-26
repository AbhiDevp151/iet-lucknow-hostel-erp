import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Moon,
  Menu,
  X,
  LogOut,
  LayoutDashboard,
  Building2,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  // User ke role ke hisaab se dashboard link decide karo
  const getDashboardPath = () => {
    const map = {
      student: "/student/dashboard",
      staff: "/staff/dashboard",
      warden: "/warden/dashboard",
      matron: "/warden/dashboard",
      super_admin: "/admin/dashboard",
    };
    return map[user?.role] || "/";
  };

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate("/login");
  };

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Notices", to: "/notices" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/10 bg-[#faf9f6]/80 backdrop-blur-xl transition-colors dark:border-[#d4af37]/15 dark:bg-[#090d16]/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 text-[#b88e2f] transition group-hover:bg-[#c9a24b] group-hover:text-white dark:text-[#d4af37] dark:group-hover:text-[#090d16]">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <p className="font-luxury text-lg font-semibold leading-none tracking-wide text-slate-900 dark:text-slate-100">
              IET LUCKNOW
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#b88e2f] dark:text-[#d4af37]">
              Hostel ERP Portal
            </p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-medium text-slate-600 transition hover:text-[#b88e2f] dark:text-slate-300 dark:hover:text-[#d4af37]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions: Theme Toggle + Auth Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Animated Dark/Light Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 bg-white/70 text-slate-700 transition hover:border-[#c9a24b] dark:border-[#d4af37]/25 dark:bg-slate-900/70 dark:text-[#d4af37] cursor-pointer"
          >
            {isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </motion.button>

          {isAuthenticated ? (
            <>
              <Link
                to={getDashboardPath()}
                className="inline-flex items-center gap-2 rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#9c7822] transition hover:bg-[#c9a24b] hover:text-white dark:text-[#e3c375] dark:hover:text-[#090d16]"
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-rose-600 transition hover:bg-rose-500 hover:text-white dark:text-rose-400 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:text-[#b88e2f] dark:text-slate-200 dark:hover:text-[#d4af37]"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="rounded-xl bg-[#b88e2f] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-lg shadow-[#b88e2f]/20 transition hover:bg-[#a17b24] dark:bg-[#d4af37] dark:text-[#090d16] dark:hover:bg-[#e3c375]"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 text-slate-700 dark:border-[#d4af37]/25 dark:text-[#d4af37]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 text-slate-700 dark:border-[#d4af37]/25 dark:text-slate-200"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-900/10 bg-[#faf9f6] px-4 py-4 dark:border-[#d4af37]/15 dark:bg-[#090d16] md:hidden"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  {item.label}
                </Link>
              ))}
              <hr className="border-slate-900/10 dark:border-slate-800" />
              {isAuthenticated ? (
                <>
                  <Link
                    to={getDashboardPath()}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl bg-[#b88e2f] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-white dark:bg-[#d4af37] dark:text-[#090d16]"
                  >
                    Go to Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="rounded-xl border border-rose-500/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-slate-300 px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-700 dark:border-slate-700 dark:text-slate-200"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl bg-[#b88e2f] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-white dark:bg-[#d4af37] dark:text-[#090d16]"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
