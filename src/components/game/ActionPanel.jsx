import Button from "../common/Button";

export default function ActionPanel({ selectedCount, onConfirm, disabled, onExit }) {
  return (
    <div className="fixed bottom-8 left-72 right-0 flex items-center justify-between px-10">
      {/* Undo */}

      {/* Confirm */}
      <div
        style={{
          opacity: selectedCount > 0 ? 1 : 0,
          transform: selectedCount > 0 ? "translateY(0)" : "translateY(12px)",
          pointerEvents: selectedCount > 0 ? "auto" : "none",
          transition: "all 0.4s ease",
        }}
      >
        <Button variant="primary" className="flex items-center gap-3 px-10 py-5 text-base font-bold hover:-translate-y-1" onClick={onConfirm} disabled={selectedCount === 0 || disabled}>
          <span className="font-bold text-base" style={{ padding: "0 20px" }}>
            Remove {selectedCount} Stone{selectedCount !== 1 ? "s" : ""}
          </span>
          <span className="material-symbols-outlined text-lg" style={{ margin: "0 10px 0 -10px" }}>
            delete
          </span>
        </Button>
      </div>

      {/* Exit — lưu game */}
      <Button
        variant="danger"
        className="flex items-center gap-2 px-6"
        onClick={onExit}
        style={{ marginRight: 40, cursor: "pointer", color: "#4a6549", background: "var(--color-surface-container)", padding: "25px 20px" }}
      >
        <span className="material-symbols-outlined text-lg">logout</span>
        Exit Game
      </Button>
    </div>
  );
}
