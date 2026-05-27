import { useState, useCallback } from "react";
import { GAME_PHASES, PLAYERS, GAME_MODES, AI_DELAY } from "../constants/game";
import { getBestMove } from "../utils/nimAI";

export function useNimGame(initialHeaps = [3, 5, 7], mode = GAME_MODES.AI) {
  const [heaps, setHeaps] = useState([...initialHeaps]);
  const [selectedHeap, setSelectedHeap] = useState(null);
  const [selectedStones, setSelectedStones] = useState(new Set());
  const [currentPlayer, setCurrentPlayer] = useState(mode === GAME_MODES.PVP ? PLAYERS.PLAYER_1 : PLAYERS.PLAYER);
  const [phase, setPhase] = useState(GAME_PHASES.PLAYING);
  const [winner, setWinner] = useState(null);
  const [lastMove, setLastMove] = useState(null);
  const [history, setHistory] = useState([]);
  const [gameMode] = useState(mode);

  const isGameOver = useCallback((h) => h.every((v) => v === 0), []);

  const toggleStone = useCallback(
    (heapIdx, stoneIdx) => {
      if (phase !== GAME_PHASES.PLAYING) return;
      if (gameMode === GAME_MODES.AI && currentPlayer !== PLAYERS.PLAYER) return;
      if (heaps[heapIdx] === 0) return;

      if (selectedHeap !== null && selectedHeap !== heapIdx) {
        setSelectedHeap(heapIdx);
        setSelectedStones(new Set([stoneIdx]));
        return;
      }

      setSelectedHeap(heapIdx);
      setSelectedStones((prev) => {
        const next = new Set(prev);
        if (next.has(stoneIdx)) {
          next.delete(stoneIdx);
        } else {
          next.add(stoneIdx);
        }
        if (next.size === 0) setSelectedHeap(null);
        return next;
      });
    },
    [phase, currentPlayer, heaps, selectedHeap, gameMode],
  );

  const confirmMove = useCallback(() => {
    if (selectedHeap === null || selectedStones.size === 0) return;
    if (phase !== GAME_PHASES.PLAYING) return;

    const removeCount = selectedStones.size;
    const newHeaps = [...heaps];
    newHeaps[selectedHeap] = Math.max(0, newHeaps[selectedHeap] - removeCount);

    setHistory((h) => [
      ...h,
      {
        heaps: [...heaps],
        player: currentPlayer,
        heapIdx: selectedHeap,
        count: removeCount,
      },
    ]);
    setLastMove({ heapIdx: selectedHeap, count: removeCount, player: currentPlayer });
    setSelectedHeap(null);
    setSelectedStones(new Set());

    if (isGameOver(newHeaps)) {
      setHeaps(newHeaps);
      setPhase(GAME_PHASES.GAMEOVER);
      setWinner(currentPlayer);
      return;
    }

    setHeaps(newHeaps);

    if (gameMode === GAME_MODES.PVP) {
      setCurrentPlayer((prev) => (prev === PLAYERS.PLAYER_1 ? PLAYERS.PLAYER_2 : PLAYERS.PLAYER_1));
      return;
    }

    setCurrentPlayer(PLAYERS.AI);
    setPhase(GAME_PHASES.THINKING);

    setTimeout(() => {
      const move = getBestMove(newHeaps);
      const aiHeaps = [...newHeaps];
      aiHeaps[move.heapIdx] = Math.max(0, aiHeaps[move.heapIdx] - move.removeCount);

      // ✅ Lưu đúng thông tin của AI
      setHistory((h) => [
        ...h,
        {
          heaps: [...newHeaps],
          player: PLAYERS.AI,
          heapIdx: move.heapIdx,
          count: move.removeCount,
        },
      ]);
      setLastMove({ heapIdx: move.heapIdx, count: move.removeCount, player: PLAYERS.AI });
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
  }, [selectedHeap, selectedStones, phase, currentPlayer, heaps, isGameOver, gameMode]);

  const undoMove = useCallback(() => {
    if (history.length < 2 || phase === GAME_PHASES.THINKING) return;
    const prevHistory = history.slice(0, -2);
    const prevState = history[history.length - 2];
    setHeaps([...prevState.heaps]);
    setHistory(prevHistory);
    setSelectedHeap(null);
    setSelectedStones(new Set());
    setCurrentPlayer(gameMode === GAME_MODES.PVP ? PLAYERS.PLAYER_1 : PLAYERS.PLAYER);
    setPhase(GAME_PHASES.PLAYING);
    setWinner(null);
    setLastMove(null);
  }, [history, phase, gameMode]);

  const restart = useCallback(() => {
    setHeaps([...initialHeaps]);
    setSelectedHeap(null);
    setSelectedStones(new Set());
    setCurrentPlayer(gameMode === GAME_MODES.PVP ? PLAYERS.PLAYER_1 : PLAYERS.PLAYER);
    setPhase(GAME_PHASES.PLAYING);
    setWinner(null);
    setLastMove(null);
    setHistory([]);
  }, [initialHeaps, gameMode]);

  return {
    heaps,
    selectedHeap,
    selectedStones,
    selectedCount: selectedStones.size,
    currentPlayer,
    phase,
    winner,
    lastMove,
    history,
    gameMode,
    toggleStone,
    confirmMove,
    undoMove,
    restart,
    canUndo: history.length >= 2 && phase !== GAME_PHASES.THINKING,
  };
}
