export default function ActionPanel({ selectedCount, onConfirm, onUndo, canUndo, disabled }) {
  return (
    <div className="fixed bottom-8 left-72 right-0 flex items-center justify-between px-10">
      <button
        onClick={onUndo}
        disabled={!canUndo || disabled}
        className="flex items-center gap-2 px-6 py-4 rounded-full text-sm font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
        style={{ background: "var(--color-surface-container)", color: "var(--color-on-surface-variant)" }}
        onMouseEnter={(e) => {
          if (canUndo && !disabled) e.currentTarget.style.background = "var(--color-surface-container-high)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "var(--color-surface-container)";
        }}
      >
        <span className="material-symbols-outlined text-lg">undo</span>
        Undo Move
      </button>

      <div
        style={{
          opacity: selectedCount > 0 ? 1 : 0,
          transform: selectedCount > 0 ? "translateY(0)" : "translateY(12px)",
          pointerEvents: selectedCount > 0 ? "auto" : "none",
          transition: "all 0.4s ease",
        }}
      >
        <button
          onClick={onConfirm}
          disabled={selectedCount === 0 || disabled}
          className="flex items-center gap-3 px-10 py-5 rounded-full text-base font-bold text-white transition-all duration-300 hover:-translate-y-1 active:scale-95"
          style={{ background: "var(--color-primary)", boxShadow: "0 20px 40px rgba(74,101,73,0.3)" }}
        >
          Remove {selectedCount} Stone{selectedCount !== 1 ? "s" : ""}
          <span className="material-symbols-outlined text-lg">delete</span>
        </button>
      </div>

      <button
        className="flex items-center gap-2 px-6 py-4 rounded-full text-sm font-semibold transition-all duration-200"
        style={{ background: "rgba(255,218,214,0.4)", color: "var(--color-on-error-container)" }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,218,214,0.7)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,218,214,0.4)")}
      >
        <span className="material-symbols-outlined text-lg">logout</span>
        Exit Game
      </button>
    </div>
  );
}
