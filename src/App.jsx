import { useTimer } from "./hooks/useTimer";
import { useNimGame } from "./hooks/useNimGame";

import GameBoard from "./components/game/GameBoard";
import ActionPanel from "./components/game/ActionPanel";
import TurnIndicator from "./components/game/TurnIndicator";
// import WinnerModal from "./components/game/WinnerModal";

import RuleHero from "./components/rules/RuleHero";
import RuleList from "./components/rules/RuleList";
import ProTipCard from "./components/rules/ProTipCard";

import { rules, proTip } from "./data/rules";

import { GAME_PHASES } from "./constants/game";

export default function App() {
  const { heaps, selectedHeap, selectedCount, currentPlayer, phase, winner, lastMove, toggleStone, confirmMove, undoMove, restart, canUndo } = useNimGame();

  const timer = useTimer(phase !== GAME_PHASES.GAMEOVER);

  return (
    <main className="min-h-screen bg-background text-on-background">
      {/* HERO */}
      <section className="px-8 py-16">
        <RuleHero />
      </section>

      {/* GAME */}
      <section className="px-8 pb-16">
        <div className="glass-card rounded-[32px] p-8">
          <div className="flex items-center justify-between mb-8">
            <TurnIndicator currentPlayer={currentPlayer} phase={phase} />

            <div className="text-sm font-medium">Time: {timer.formatted}</div>
          </div>

          <GameBoard heaps={heaps} selectedHeap={selectedHeap} selectedCount={selectedCount} onStoneClick={toggleStone} />

          <ActionPanel selectedCount={selectedCount} onConfirm={confirmMove} onUndo={undoMove} onRestart={restart} canUndo={canUndo} disabled={phase !== GAME_PHASES.PLAYING} />
        </div>
      </section>

      {/* RULES */}
      <section className="px-8 pb-16">
        <RuleList rules={rules} />
      </section>

      {/* PRO TIP */}
      <section className="px-8 pb-20">
        <ProTipCard text={proTip} />
      </section>

      {/* WINNER MODAL */}
      {/* {phase === GAME_PHASES.GAMEOVER && (
        <WinnerModal
          winner={winner}
          onRestart={() => {
            restart();
            timer.reset();
          }}
        />
      )} */}
    </main>
  );
}
