import { Link, useLocation } from "react-router-dom";

const navItems = [
  { icon: "videogame_asset", label: "Current Game", path: "/game" },
  { icon: "leaderboard", label: "Global Stats", path: "#" },
  { icon: "settings", label: "Settings", path: "#" },
  { icon: "help", label: "Help", path: "#" },
];

export default function Sidebar({ timer, difficulty = "Grandmaster", onRestart, canUndo, onUndo }) {
  const location = useLocation();

  return (
    <aside
      className="fixed left-4 top-24 bottom-6 w-64 p-4 rounded-2xl flex flex-col justify-between z-40"
      style={{
        background: "var(--color-surface-container-lowest)",
        border: "1px solid rgba(195,200,191,0.2)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
        overflow: "hidden",
      }}
    >
      <div className="flex flex-col gap-0 overflow-hidden">
        <div className="px-4 pt-2 pb-4">
          <h2 className="text-2xl font-semibold" style={{ color: "var(--color-on-surface)" }}>
            Player Turn
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--color-on-surface-variant)", opacity: 0.7 }}>
            Your move, Strategist
          </p>
        </div>

        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                className="flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
                style={active ? { background: "var(--color-secondary-container)", color: "var(--color-on-secondary-container)" } : { color: "var(--color-on-surface-variant)" }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.background = "rgba(228,226,221,0.6)";
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.background = "";
                }}
              >
                <span className="material-symbols-outlined text-xl">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-4 flex flex-col gap-3 px-2">
          <div className="p-4 rounded-xl" style={{ background: "var(--color-surface-container)" }}>
            <p className="text-xs font-medium uppercase tracking-widest mb-1" style={{ color: "var(--color-on-surface-variant)" }}>
              Time Elapsed
            </p>
            <p className="text-2xl font-semibold" style={{ color: "var(--color-primary)" }}>
              {timer}
            </p>
          </div>

          <div className="p-4 rounded-xl" style={{ background: "var(--color-surface-container)" }}>
            <p className="text-xs font-medium uppercase tracking-widest mb-2" style={{ color: "var(--color-on-surface-variant)" }}>
              Difficulty
            </p>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(204,147,124,0.2)", color: "var(--color-on-tertiary-container)" }}>
              {difficulty}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 pt-2">
        {canUndo && (
          <button
            onClick={onUndo}
            className="w-full py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200"
            style={{ background: "var(--color-surface-container)", color: "var(--color-on-surface-variant)" }}
          >
            <span className="material-symbols-outlined text-lg">undo</span>
            Undo Move
          </button>
        )}
        <button
          onClick={onRestart}
          className="w-full py-4 rounded-full text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
          style={{ background: "var(--color-primary)", boxShadow: "0 8px 24px rgba(74,101,73,0.25)" }}
        >
          Restart Match
        </button>
      </div>
    </aside>
  );
}
