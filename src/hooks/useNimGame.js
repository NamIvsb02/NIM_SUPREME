import { useState, useCallback } from "react";
import { GAME_PHASES, PLAYERS, GAME_MODES, GAME_VARIANTS, AI_DELAY } from "../constants/game";
import { getAIMove as getAIMoveByDifficulty } from "../utils/nimAI";

export function useNimGame(initialHeaps = [3, 5, 7], mode = GAME_MODES.AI, variant = GAME_VARIANTS.NORMAL, resumeState = null, difficulty = "grandmaster") {
  const [heaps, setHeaps] = useState([...initialHeaps]);
  const [selectedHeap, setSelectedHeap] = useState(null);
  const [selectedStones, setSelectedStones] = useState(new Set());
  const [currentPlayer, setCurrentPlayer] = useState(resumeState?.currentPlayer ?? (mode === GAME_MODES.PVP ? PLAYERS.PLAYER_1 : PLAYERS.PLAYER));
  const [phase, setPhase] = useState(GAME_PHASES.PLAYING);
  const [winner, setWinner] = useState(null);
  const [lastMove, setLastMove] = useState(null);
  const [history, setHistory] = useState(resumeState?.history ?? []);
  const [gameMode] = useState(mode);
  const [gameVariant] = useState(variant);

  const isGameOver = useCallback((h) => h.every((v) => v === 0), []);

  // Xác định winner khi game over
  // Normal: người lấy viên cuối THẮNG (currentPlayer vừa lấy)
  // Misère: người lấy viên cuối THUA (đối thủ thắng)
  const resolveWinner = useCallback(
    (currentPlayerValue) => {
      if (gameVariant === GAME_VARIANTS.NORMAL) {
        return currentPlayerValue;
      } else {
        // Misère — người vừa lấy viên cuối thua
        if (gameMode === GAME_MODES.PVP) {
          return currentPlayerValue === PLAYERS.PLAYER_1 ? PLAYERS.PLAYER_2 : PLAYERS.PLAYER_1;
        } else {
          return currentPlayerValue === PLAYERS.PLAYER ? PLAYERS.AI : PLAYERS.PLAYER;
        }
      }
    },
    [gameVariant, gameMode],
  );

  const getAIMove = useCallback(
    (h) => {
      return getAIMoveByDifficulty(h, {
        variant: gameVariant === GAME_VARIANTS.MISERE ? "misere" : "normal",
        difficulty,
      });
    },
    [gameVariant, difficulty],
  );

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

    setHistory((h) => [...h, { heaps: [...heaps], player: currentPlayer, heapIdx: selectedHeap, count: removeCount }]);
    setLastMove({ heapIdx: selectedHeap, count: removeCount, player: currentPlayer });
    setSelectedHeap(null);
    setSelectedStones(new Set());

    if (isGameOver(newHeaps)) {
      setHeaps(newHeaps);
      setPhase(GAME_PHASES.GAMEOVER);
      setWinner(resolveWinner(currentPlayer));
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
      const move = getAIMove(newHeaps);
      const aiHeaps = [...newHeaps];
      aiHeaps[move.heapIdx] = Math.max(0, aiHeaps[move.heapIdx] - move.removeCount);

      setHistory((h) => [...h, { heaps: [...newHeaps], player: PLAYERS.AI, heapIdx: move.heapIdx, count: move.removeCount }]);
      setLastMove({ heapIdx: move.heapIdx, count: move.removeCount, player: PLAYERS.AI });
      setHeaps(aiHeaps);

      if (isGameOver(aiHeaps)) {
        setPhase(GAME_PHASES.GAMEOVER);
        setWinner(resolveWinner(PLAYERS.AI));
        setCurrentPlayer(PLAYERS.AI);
      } else {
        setPhase(GAME_PHASES.PLAYING);
        setCurrentPlayer(PLAYERS.PLAYER);
      }
    }, AI_DELAY);
  }, [selectedHeap, selectedStones, phase, currentPlayer, heaps, isGameOver, gameMode, resolveWinner, getAIMove]);

  const undoMove = useCallback(() => {
    if (history.length < 2 || phase === GAME_PHASES.THINKING) return;
    const prevHistory = history.slice(0, -2);
    const prevState = history[history.length - 2];
    setHeaps([...prevState.heaps]);
    setHistory(prevHistory);
    setSelectedHeap(null);
    setSelectedStones(new Set());
    // Người tới lượt tiếp theo chính là người đã đi nước `prevState`
    // (vì prevState.heaps là board TRƯỚC khi prevState.player đi).
    // Không hardcode PLAYER/PLAYER_1 — parity của history không phải lúc nào cũng chẵn/lẻ như nhau.
    setCurrentPlayer(prevState.player);
    setPhase(GAME_PHASES.PLAYING);
    setWinner(null);
    setLastMove(null);
  }, [history, phase]);

  const restart = useCallback(() => {
    setHeaps([...initialHeaps]);
    setSelectedHeap(null);
    setSelectedStones(new Set());
    setCurrentPlayer(mode === GAME_MODES.PVP ? PLAYERS.PLAYER_1 : PLAYERS.PLAYER);
    setPhase(GAME_PHASES.PLAYING);
    setWinner(null);
    setLastMove(null);
    setHistory([]);
  }, [initialHeaps, mode]);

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
    gameVariant,
    toggleStone,
    confirmMove,
    undoMove,
    restart,
    canUndo: history.length >= 2 && phase !== GAME_PHASES.THINKING,
  };
}
