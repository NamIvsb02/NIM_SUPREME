import HeapRow from "./HeapRow";

export default function GameBoard({ heaps, selectedHeap, selectedStones, onStoneClick }) {
  return (
    <div className="flex flex-col gap-10 items-center" style={{ width: "810px", padding: "15px" }}>
      {heaps.map((count, heapIdx) => (
        <HeapRow key={heapIdx} heapIdx={heapIdx} count={count} selectedHeap={selectedHeap} selectedStones={selectedStones} onToggleStone={onStoneClick} />
      ))}
    </div>
  );
}
