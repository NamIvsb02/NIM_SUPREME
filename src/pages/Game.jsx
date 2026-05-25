import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import GameBoard from "../components/game/GameBoard";
import ActionPanel from "../components/game/ActionPanel";
import TurnIndicator from "../components/game/TurnIndicator";

import { useNimGame } from "../hooks/useNimGame";
import { useTimer } from "../hooks/useTimer";
import { GAME_PHASES } from "../constants/game";

export default function Game() {
  const game = useNimGame();
  const timer = useTimer(game.phase !== GAME_PHASES.GAMEOVER);

  return (
    <main className="min-h-screen bg-background">
      <BackgroundEffects />
      <Navbar />

      <Sidebar
        timer={timer.formatted}
        onRestart={() => {
          game.restart();
          timer.reset?.();
        }}
        canUndo={game.canUndo}
        onUndo={game.undoMove}
      />

      <section className="ml-72 pt-32 min-h-screen flex flex-col items-center justify-center px-16">
        <TurnIndicator currentPlayer={game.currentPlayer} phase={game.phase} winner={game.winner} />

        {/* Board container */}
        <div
          className="relative w-full max-w-3xl flex flex-col items-center gap-10 p-16 rounded-[4rem] border"
          style={{
            background: "rgba(255,255,255,0.4)",
            backdropFilter: "blur(8px)",
            borderColor: "rgba(255,255,255,0.6)",
          }}
        >
          <GameBoard heaps={game.heaps} selectedHeap={game.selectedHeap} selectedStones={game.selectedStones} onStoneClick={game.toggleStone} />{" "}
        </div>
      </section>

      <ActionPanel selectedCount={game.selectedCount} onConfirm={game.confirmMove} onUndo={game.undoMove} canUndo={game.canUndo} disabled={game.phase !== GAME_PHASES.PLAYING} />
    </main>
  );
}
