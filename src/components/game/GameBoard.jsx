import HeapRow from "./HeapRow";

export default function GameBoard({ heaps, selectedHeap, selectedCount, onStoneClick }) {
  return (
    <div className="flex flex-col gap-10 items-center w-full">
      {heaps.map((count, heapIdx) => (
        <HeapRow key={heapIdx} heapIdx={heapIdx} count={count} selectedHeap={selectedHeap} selectedCount={selectedCount} onToggleStone={onStoneClick} />
      ))}
    </div>
  );
}
