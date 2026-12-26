import { createContext, useContext, useEffect, useState } from "react";

// Global Theme Context
const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  // Initial theme localStorage se lo, warna system preference ya "dark" luxury default
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("hostel_erp_theme");
    if (saved === "light" || saved === "dark") return saved;
    return "dark";
  });

  // Theme badalte hi <html> tag par .dark class toggle karo aur save karo
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("hostel_erp_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, toggleTheme, isDark: theme === "dark" }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook: const { theme, toggleTheme, isDark } = useTheme();
export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
};
