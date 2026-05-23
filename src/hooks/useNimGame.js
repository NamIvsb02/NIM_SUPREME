import { useState, useCallback } from "react";

import { GAME_PHASES, PLAYERS, INITIAL_HEAPS, AI_DELAY } from "../constants/game";

import { getBestMove } from "../utils/nimAI";

export function useNimGame() {
  const [heaps, setHeaps] = useState([...INITIAL_HEAPS]);

  const [selectedHeap, setSelectedHeap] = useState(null);

  const [selectedCount, setSelectedCount] = useState(0);

  const [currentPlayer, setCurrentPlayer] = useState(PLAYERS.PLAYER);

  const [phase, setPhase] = useState(GAME_PHASES.PLAYING);

  const [winner, setWinner] = useState(null);

  const [lastMove, setLastMove] = useState(null);

  const [history, setHistory] = useState([]);

  const isGameOver = useCallback((h) => {
    return h.every((v) => v === 0);
  }, []);

  // =========================
  // Toggle chọn stone
  // =========================

  const toggleStone = useCallback(
    (heapIdx, stoneIdx) => {
      if (phase !== GAME_PHASES.PLAYING || currentPlayer !== PLAYERS.PLAYER) {
        return;
      }

      if (heaps[heapIdx] === 0) {
        return;
      }

      // Nếu chọn heap khác
      if (selectedHeap !== null && selectedHeap !== heapIdx) {
        setSelectedHeap(heapIdx);
        setSelectedCount(stoneIdx + 1);

        return;
      }

      setSelectedHeap(heapIdx);

      const newCount = stoneIdx + 1;

      // Click lại để bỏ chọn
      if (selectedHeap === heapIdx && selectedCount === newCount) {
        setSelectedHeap(null);
        setSelectedCount(0);
      } else {
        setSelectedCount(newCount);
      }
    },
    [phase, currentPlayer, heaps, selectedHeap, selectedCount],
  );

  // =========================
  // Confirm move
  // =========================

  const confirmMove = useCallback(() => {
    if (selectedHeap === null || selectedCount === 0) {
      return;
    }

    if (phase !== GAME_PHASES.PLAYING || currentPlayer !== PLAYERS.PLAYER) {
      return;
    }

    const newHeaps = [...heaps];

    newHeaps[selectedHeap] = Math.max(0, newHeaps[selectedHeap] - selectedCount);

    // Save history
    setHistory((h) => [
      ...h,
      {
        heaps: [...heaps],
        player: PLAYERS.PLAYER,
      },
    ]);

    // Save last move
    setLastMove({
      heapIdx: selectedHeap,
      count: selectedCount,
      player: PLAYERS.PLAYER,
    });

    // Reset selection
    setSelectedHeap(null);
    setSelectedCount(0);

    // Player wins
    if (isGameOver(newHeaps)) {
      setHeaps(newHeaps);

      setPhase(GAME_PHASES.GAMEOVER);

      setWinner(PLAYERS.PLAYER);

      return;
    }

    // AI turn
    setHeaps(newHeaps);

    setCurrentPlayer(PLAYERS.AI);

    setPhase(GAME_PHASES.THINKING);

    // AI thinking delay
    setTimeout(() => {
      const move = getBestMove(newHeaps);

      const aiHeaps = [...newHeaps];

      aiHeaps[move.heapIdx] = Math.max(0, aiHeaps[move.heapIdx] - move.removeCount);

      // Save AI move
      setLastMove({
        heapIdx: move.heapIdx,
        count: move.removeCount,
        player: PLAYERS.AI,
      });

      // Save history
      setHistory((h) => [
        ...h,
        {
          heaps: [...newHeaps],
          player: PLAYERS.AI,
        },
      ]);

      setHeaps(aiHeaps);

      // AI wins
      if (isGameOver(aiHeaps)) {
        setPhase(GAME_PHASES.GAMEOVER);

        setWinner(PLAYERS.AI);

        setCurrentPlayer(PLAYERS.AI);
      } else {
        setPhase(GAME_PHASES.PLAYING);

        setCurrentPlayer(PLAYERS.PLAYER);
      }
    }, AI_DELAY);
  }, [selectedHeap, selectedCount, phase, currentPlayer, heaps, isGameOver]);

  // =========================
  // Undo
  // =========================

  const undoMove = useCallback(() => {
    if (history.length < 2 || phase === GAME_PHASES.THINKING) {
      return;
    }

    const prevHistory = history.slice(0, -2);

    const prevState = history[history.length - 2];

    setHeaps([...prevState.heaps]);

    setHistory(prevHistory);

    setSelectedHeap(null);

    setSelectedCount(0);

    setCurrentPlayer(PLAYERS.PLAYER);

    setPhase(GAME_PHASES.PLAYING);

    setWinner(null);

    setLastMove(null);
  }, [history, phase]);

  // =========================
  // Restart
  // =========================

  const restart = useCallback(() => {
    setHeaps([...INITIAL_HEAPS]);

    setSelectedHeap(null);

    setSelectedCount(0);

    setCurrentPlayer(PLAYERS.PLAYER);

    setPhase(GAME_PHASES.PLAYING);

    setWinner(null);

    setLastMove(null);

    setHistory([]);
  }, []);

  return {
    heaps,
    selectedHeap,
    selectedCount,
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
