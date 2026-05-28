import { Link, useLocation } from "react-router-dom";
import { Scale, Menu, X, BarChart2, Home, Upload, LayoutDashboard, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { to: "/", label: "Home", icon: Home },
  { to: "/upload", label: "Upload", icon: Upload },
  { to: "/assistant", label: "Assistant", icon: LayoutDashboard },
  { to: "/evaluation", label: "Evaluation", icon: BarChart2 },
];

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => {
    if (!document.startViewTransition) {
      setIsDark(!isDark);
      return;
    }
    document.startViewTransition(() => {
      setIsDark((prev) => !prev);
    });
  };

  return (
    <nav
      className="sticky top-0 z-50 transition-colors duration-300"
      style={{
        background: "var(--card)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--card-border)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 no-underline"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: "var(--primary)" }}
          >
            <Scale size={18} color="var(--on-primary)" />
          </div>
          <div className="leading-tight">
            <span
              className="text-lg font-bold font-display"
              style={{ color: "var(--on-surface)" }}
            >
              Nyaya
            </span>
            <span className="text-lg font-bold font-display gold-text">Saar</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const isActive = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 no-underline"
                style={{
                  color: isActive ? "var(--primary)" : "var(--text-muted)",
                  background: isActive ? "var(--primary-glow)" : "transparent",
                  border: isActive ? "1px solid var(--primary-border)" : "1px solid transparent",
                }}
              >
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </div>

        {/* CTA & Theme Toggle */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg transition-all flex items-center justify-center cursor-pointer"
            style={{ 
              color: "var(--primary)", 
              border: "1px solid var(--primary-border)",
              background: "var(--primary-glow)"
            }}
            onMouseEnter={e => e.currentTarget.style.background = "var(--primary-border)"}
            onMouseLeave={e => e.currentTarget.style.background = "var(--primary-glow)"}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <Link to="/upload" className="btn-primary" style={{ padding: "0.5rem 1.25rem", fontSize: "0.85rem" }}>
            Start Analyzing
          </Link>
        </div>

        {/* Mobile items */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg transition-all flex items-center justify-center cursor-pointer"
            style={{ 
              color: "var(--primary)", 
              border: "1px solid var(--primary-border)",
              background: "var(--primary-glow)"
            }}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            className="p-2 rounded-lg"
            style={{ color: "var(--text-muted)" }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="md:hidden px-4 pb-4 flex flex-col gap-1"
            style={{ borderTop: "1px solid var(--card-border)" }}
          >
            {navLinks.map(({ to, label, icon: Icon }) => {
              const isActive = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium no-underline"
                  style={{
                    color: isActive ? "var(--primary)" : "var(--on-surface)",
                    background: isActive ? "var(--primary-glow)" : "transparent",
                  }}
                >
                  <Icon size={16} />
                  {label}
                </Link>
              );
            })}
            <Link
              to="/upload"
              onClick={() => setMenuOpen(false)}
              className="btn-primary mt-2"
              style={{ justifyContent: "center" }}
            >
              Start Analyzing
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
