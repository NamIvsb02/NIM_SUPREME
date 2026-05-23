import Stone from "./Stone";

export default function HeapRow({ heapIdx, count, selectedHeap, selectedCount, onToggleStone }) {
  const selectionStart = selectedHeap === heapIdx ? count - selectedCount : count;

  return (
    <div className="flex gap-6 justify-center flex-wrap animate-fade-in-up" style={{ animationDelay: `${heapIdx * 80}ms` }}>
      {count === 0 ? (
        <div
          className="text-sm font-medium italic px-6 py-3 rounded-full"
          style={{
            color: "var(--color-on-surface-variant)",
            background: "rgba(228,226,221,0.4)",
            opacity: 0.5,
          }}
        >
          Empty
        </div>
      ) : (
        Array.from({ length: count }, (_, stoneIdx) => {
          const isSelected = selectedHeap === heapIdx && stoneIdx >= selectionStart;
          return <Stone key={stoneIdx} selected={isSelected} onClick={() => onToggleStone(heapIdx, stoneIdx)} />;
        })
      )}
    </div>
  );
}
