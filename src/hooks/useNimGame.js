import { useState, useCallback } from "react";
import { GAME_PHASES, PLAYERS, INITIAL_HEAPS, AI_DELAY } from "../constants/game";
import { getBestMove } from "../utils/nimAI";

export function useNimGame() {
  const [heaps, setHeaps] = useState([...INITIAL_HEAPS]);
  const [selectedHeap, setSelectedHeap] = useState(null);
  const [selectedStones, setSelectedStones] = useState(new Set());
  const [currentPlayer, setCurrentPlayer] = useState(PLAYERS.PLAYER);
  const [phase, setPhase] = useState(GAME_PHASES.PLAYING);
  const [winner, setWinner] = useState(null);
  const [lastMove, setLastMove] = useState(null);
  const [history, setHistory] = useState([]);

  const isGameOver = useCallback((h) => h.every((v) => v === 0), []);

  const toggleStone = useCallback(
    (heapIdx, stoneIdx) => {
      if (phase !== GAME_PHASES.PLAYING || currentPlayer !== PLAYERS.PLAYER) return;
      if (heaps[heapIdx] === 0) return;

      // Chọn heap khác → reset
      if (selectedHeap !== null && selectedHeap !== heapIdx) {
        setSelectedHeap(heapIdx);
        setSelectedStones(new Set([stoneIdx]));
        return;
      }

      setSelectedHeap(heapIdx);
      setSelectedStones((prev) => {
        const next = new Set(prev);
        if (next.has(stoneIdx)) {
          next.delete(stoneIdx); // bỏ chọn nếu đã chọn
        } else {
          next.add(stoneIdx); // thêm vào nếu chưa chọn
        }
        // Nếu không còn stone nào được chọn → reset heap
        if (next.size === 0) setSelectedHeap(null);
        return next;
      });
    },
    [phase, currentPlayer, heaps, selectedHeap],
  );

  const confirmMove = useCallback(() => {
    if (selectedHeap === null || selectedStones.size === 0) return;
    if (phase !== GAME_PHASES.PLAYING || currentPlayer !== PLAYERS.PLAYER) return;

    const removeCount = selectedStones.size;
    const newHeaps = [...heaps];
    newHeaps[selectedHeap] = Math.max(0, newHeaps[selectedHeap] - removeCount);

    setHistory((h) => [...h, { heaps: [...heaps], player: PLAYERS.PLAYER }]);
    setLastMove({ heapIdx: selectedHeap, count: removeCount, player: PLAYERS.PLAYER });
    setSelectedHeap(null);
    setSelectedStones(new Set());

    if (isGameOver(newHeaps)) {
      setHeaps(newHeaps);
      setPhase(GAME_PHASES.GAMEOVER);
      setWinner(PLAYERS.PLAYER);
      return;
    }

    setHeaps(newHeaps);
    setCurrentPlayer(PLAYERS.AI);
    setPhase(GAME_PHASES.THINKING);

    setTimeout(() => {
      const move = getBestMove(newHeaps);
      const aiHeaps = [...newHeaps];
      aiHeaps[move.heapIdx] = Math.max(0, aiHeaps[move.heapIdx] - move.removeCount);

      setLastMove({ heapIdx: move.heapIdx, count: move.removeCount, player: PLAYERS.AI });
      setHistory((h) => [...h, { heaps: [...newHeaps], player: PLAYERS.AI }]);
      setHeaps(aiHeaps);

      if (isGameOver(aiHeaps)) {
        setPhase(GAME_PHASES.GAMEOVER);
        setWinner(PLAYERS.AI);
        setCurrentPlayer(PLAYERS.AI);
      } else {
        setPhase(GAME_PHASES.PLAYING);
        setCurrentPlayer(PLAYERS.PLAYER);
      }
    }, AI_DELAY);
  }, [selectedHeap, selectedStones, phase, currentPlayer, heaps, isGameOver]);

  const undoMove = useCallback(() => {
    if (history.length < 2 || phase === GAME_PHASES.THINKING) return;
    const prevHistory = history.slice(0, -2);
    const prevState = history[history.length - 2];
    setHeaps([...prevState.heaps]);
    setHistory(prevHistory);
    setSelectedHeap(null);
    setSelectedStones(new Set());
    setCurrentPlayer(PLAYERS.PLAYER);
    setPhase(GAME_PHASES.PLAYING);
    setWinner(null);
    setLastMove(null);
  }, [history, phase]);

  const restart = useCallback(() => {
    setHeaps([...INITIAL_HEAPS]);
    setSelectedHeap(null);
    setSelectedStones(new Set());
    setCurrentPlayer(PLAYERS.PLAYER);
    setPhase(GAME_PHASES.PLAYING);
    setWinner(null);
    setLastMove(null);
    setHistory([]);
  }, []);

  return {
    heaps,
    selectedHeap,
    selectedStones,
    selectedCount: selectedStones.size,
    currentPlayer,
    phase,
    winner,
    lastMove,
    toggleStone,
    confirmMove,
    undoMove,
    restart,
    canUndo: history.length >= 2 && phase !== GAME_PHASES.THINKING,
  };
}
