import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import GameBoard from "../components/game/GameBoard";
import ActionPanel from "../components/game/ActionPanel";
import TurnIndicator from "../components/game/TurnIndicator";
import { useNimGame } from "../hooks/useNimGame";
import { useTimer } from "../hooks/useTimer";
import { useMatchHistoryContext } from "../context/MatchHistoryContext";
import { useSavedGamesContext } from "../context/SavedGamesContext";
import { useGameSounds } from "../hooks/useGameSounds";
import { GAME_PHASES, GAME_MODES, GAME_VARIANTS, PLAYERS, INITIAL_HEAPS } from "../constants/game";

export default function Game() {
  const location = useLocation();
  const navigate = useNavigate();

  const initialHeaps = location.state?.heaps || INITIAL_HEAPS;
  const mode = location.state?.mode || GAME_MODES.AI;
  const variant = location.state?.variant || GAME_VARIANTS.NORMAL;
  const resumeId = location.state?.saveId || null;

  const game = useNimGame(initialHeaps, mode, variant);
  const timer = useTimer(game.phase !== GAME_PHASES.GAMEOVER);
  const { addMatch } = useMatchHistoryContext();
  const { saveGame, deleteSave } = useSavedGamesContext();
  const { playRemove, playWin } = useGameSounds();
  const savedRef = useRef(false);
  const gameIdRef = useRef(resumeId || Date.now());

  const isPvP = mode === GAME_MODES.PVP;

  useEffect(() => {
    if (game.phase === GAME_PHASES.GAMEOVER && !savedRef.current) {
      savedRef.current = true;
      playWin();

      const winnerLabel = () => {
        if (game.winner === PLAYERS.PLAYER_1) return "Player 1";
        if (game.winner === PLAYERS.PLAYER_2) return "Player 2";
        if (game.winner === PLAYERS.AI) return "AI";
        return "You";
      };

      const winnerIsPlayer = game.winner === PLAYERS.PLAYER || game.winner === PLAYERS.PLAYER_1;

      addMatch({
        id: Date.now(),
        date: new Date().toLocaleString("vi-VN", {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        }),
        mode: isPvP ? "Local PvP" : "vs AI",
        opponent: isPvP ? "Local PvP Match" : "vs. Grandmaster AI",
        winner: winnerLabel(),
        winnerIsPlayer,
        piles: initialHeaps.join(", "),
        turns: game.history.length,
        duration: timer.formatted,
        variant: variant === GAME_VARIANTS.MISERE ? "Misère" : "Normal",
      });

      if (resumeId) deleteSave(resumeId);
    }
  }, [game.phase]);

  const handleConfirm = () => {
    playRemove();
    game.confirmMove();
  };

  const handleExit = () => {
    if (game.phase !== GAME_PHASES.GAMEOVER && game.heaps.some((h) => h > 0)) {
      saveGame({
        id: gameIdRef.current,
        mode: isPvP ? "Local PvP" : "Versus AI",
        gameMode: mode,
        gameVariant: variant,
        savedAt: Date.now(),
        heaps: game.heaps,
        currentPlayer: game.currentPlayer,
        moves: game.history.map((h) => ({
          player: h.player === PLAYERS.PLAYER_1 ? "Player 1" : h.player === PLAYERS.PLAYER_2 ? "Player 2" : h.player === PLAYERS.AI ? "AI" : "You",
          heapIdx: h.heapIdx,
          count: h.count,
        })),
      });
    }
    navigate("/");
  };

  return (
    <main className="min-h-screen bg-background">
      <BackgroundEffects />
      <Navbar />

      <Sidebar
        timer={timer.formatted}
        mode={mode}
        currentPlayer={game.currentPlayer}
        onRestart={() => {
          game.restart();
          savedRef.current = false;
          gameIdRef.current = Date.now();
        }}
        canUndo={game.canUndo}
        onUndo={game.undoMove}
        lastMove={game.lastMove}
        history={game.history}
        isPvP={isPvP}
      />

      <section className="ml-72 pt-32 min-h-screen flex flex-col items-center justify-center px-16">
        <TurnIndicator currentPlayer={game.currentPlayer} phase={game.phase} winner={game.winner} isPvP={isPvP} variant={game.gameVariant} />

        <div
          className="relative w-full max-w-3xl flex flex-col items-center gap-10 p-16 rounded-[4rem] border"
          style={{
            background: "rgba(255,255,255,0.4)",
            backdropFilter: "blur(8px)",
            borderColor: "rgba(255,255,255,0.6)",
          }}
        >
          <GameBoard heaps={game.heaps} selectedHeap={game.selectedHeap} selectedStones={game.selectedStones} onStoneClick={game.toggleStone} />
        </div>
      </section>

      <ActionPanel selectedCount={game.selectedCount} onConfirm={handleConfirm} onUndo={game.undoMove} canUndo={game.canUndo} disabled={game.phase !== GAME_PHASES.PLAYING} onExit={handleExit} />
    </main>
  );
}
