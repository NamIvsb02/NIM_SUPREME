import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { label: "Rules", path: "/rules" },
    { label: "Home", path: "/" },
  ];

  return (
    <header
      className="fixed top-4 z-50 flex items-center justify-between h-16 px-10 rounded-xl border"
      style={{
        left: "64px",
        right: "64px",
        width: "calc(100% - 128px)",
        background: "rgba(251,249,244,0.85)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderColor: "rgba(195,200,191,0.25)",
        boxShadow: "0 12px 32px rgba(0,0,0,0.04)",
      }}
    >
      <Link to="/" className="text-2xl font-bold tracking-tight" style={{ color: "var(--color-on-surface)" }}>
        Nim Strategic
      </Link>

      <nav className="hidden md:flex items-center gap-8">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="text-sm font-semibold transition-colors duration-200 pb-0.5"
              style={{
                color: active ? "var(--color-primary)" : "var(--color-on-surface-variant)",
                borderBottom: active ? "2px solid var(--color-primary)" : "2px solid transparent",
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2">
        {location.pathname !== "/" && (
          <Link
            to="/"
            className="text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200"
            style={{
              color: "var(--color-primary)",
              border: "1px solid rgba(74,101,73,0.2)",
            }}
          >
            Back to Menu
          </Link>
        )}
        <button className="p-2 rounded-full" style={{ color: "var(--color-primary)" }}>
          <span className="material-symbols-outlined text-xl">settings</span>
        </button>
        <button className="p-2 rounded-full" style={{ color: "var(--color-primary)" }}>
          <span className="material-symbols-outlined text-xl">help_outline</span>
        </button>
      </div>
    </header>
  );
}
