import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useMemo } from "react";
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
import { useSettingsContext } from "../context/SettingsContext";
import { useLanguageContext } from "../context/LanguageContext";
import { getBestMove, getBestMoveMisere } from "../utils/nimAI";
import { GAME_PHASES, GAME_MODES, GAME_VARIANTS, PLAYERS, INITIAL_HEAPS } from "../constants/game";
import { useAchievementsContext } from "../context/AchievementsContext";

export default function Game() {
  const location = useLocation();
  const navigate = useNavigate();
  const { language, t } = useLanguageContext();

  const initialHeaps = location.state?.heaps || INITIAL_HEAPS;
  const mode = location.state?.mode || GAME_MODES.AI;
  const variant = location.state?.variant || GAME_VARIANTS.NORMAL;
  const resumeId = location.state?.saveId || null;
  const { recordWin } = useAchievementsContext();

  // Khi resume, khôi phục đúng người tới lượt + lịch sử nước đi (cần cho undo hoạt động đúng)
  const resumeState = useMemo(() => {
    if (!resumeId) return null;
    return {
      currentPlayer: location.state?.currentPlayer ?? null,
      history: location.state?.rawHistory ?? [],
    };
  }, [resumeId, location.state?.currentPlayer, location.state?.rawHistory]);

  const { settings } = useSettingsContext();
  const game = useNimGame(initialHeaps, mode, variant, resumeState, settings.difficulty);
  const timer = useTimer(game.phase !== GAME_PHASES.GAMEOVER);
  const { addMatch } = useMatchHistoryContext();
  const { saveGame, deleteSave } = useSavedGamesContext();
  const { playRemove, playWin } = useGameSounds();
  const savedRef = useRef(false);
  const gameIdRef = useRef(null);
  if (gameIdRef.current === null) {
    gameIdRef.current = resumeId || Date.now();
  }

  const isPvP = mode === GAME_MODES.PVP;

  // Tính hint — chỉ khi AI mode, đang playing, moveHints bật
  const hint = useMemo(() => {
    if (isPvP) return null;
    if (!settings.moveHints) return null;
    if (game.phase !== GAME_PHASES.PLAYING) return null;
    if (game.currentPlayer !== PLAYERS.PLAYER) return null;

    const move = variant === GAME_VARIANTS.MISERE ? getBestMoveMisere(game.heaps) : getBestMove(game.heaps);

    return move;
  }, [game.heaps, game.phase, game.currentPlayer, isPvP, settings.moveHints, variant]);

  useEffect(() => {
    if (game.phase === GAME_PHASES.GAMEOVER && !savedRef.current) {
      savedRef.current = true;
      playWin();

      if (!isPvP && game.winner === PLAYERS.PLAYER) {
        recordWin();
      }

      const winnerLabel = () => {
        if (game.winner === PLAYERS.PLAYER_1) return t("player_label_p1");
        if (game.winner === PLAYERS.PLAYER_2) return t("player_label_p2");
        if (game.winner === PLAYERS.AI) return t("player_label_ai");
        return t("player_label_you");
      };

      const winnerIsPlayer = game.winner === PLAYERS.PLAYER || game.winner === PLAYERS.PLAYER_1;

      addMatch({
        id: Date.now(),
        date: new Date().toLocaleString(language === "vi" ? "vi-VN" : "en-US", {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        }),
        mode: isPvP ? t("mode_label_pvp") : t("mode_label_ai"),
        opponent: isPvP ? t("opponent_label_pvp") : t("opponent_label_ai"),
        winner: winnerLabel(),
        winnerIsPlayer,
        piles: initialHeaps.join(", "),
        turns: game.history.length,
        duration: timer.formatted,
        variant: variant === GAME_VARIANTS.MISERE ? t("setup_variant_misere") : t("setup_variant_normal"),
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
        mode: isPvP ? t("mode_label_pvp") : t("mode_label_ai"),
        gameMode: mode,
        gameVariant: variant,
        savedAt: Date.now(),
        heaps: game.heaps,
        currentPlayer: game.currentPlayer,
        // Lưu history gốc (không format) để resume/undo hoạt động đúng
        rawHistory: game.history,
        moves: game.history.map((h) => ({
          player: h.player === PLAYERS.PLAYER_1 ? t("player_label_p1") : h.player === PLAYERS.PLAYER_2 ? t("player_label_p2") : h.player === PLAYERS.AI ? t("player_label_ai") : t("player_label_you"),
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
        difficulty={settings.difficulty === "grandmaster" ? t("gameplay_grandmaster") : t("gameplay_casual")}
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
        hint={hint}
      />
      <section className="ml-72 pt-32 min-h-screen flex flex-col items-center justify-center px-16">
        <TurnIndicator currentPlayer={game.currentPlayer} phase={game.phase} winner={game.winner} isPvP={isPvP} variant={game.gameVariant} />

        <div
          className="relative w-full max-w-3xl flex flex-col items-center gap-10 p-16 rounded-[4rem] border"
          style={{
            background: "var(--color-panel-bg)",
            backdropFilter: "blur(8px)",
            borderColor: "var(--color-panel-border)",
          }}
        >
          <GameBoard heaps={game.heaps} selectedHeap={game.selectedHeap} selectedStones={game.selectedStones} onStoneClick={game.toggleStone} />
        </div>
      </section>
      <ActionPanel
        selectedCount={game.selectedCount}
        onConfirm={handleConfirm}
        onUndo={game.undoMove}
        canUndo={game.canUndo}
        disabled={game.phase !== GAME_PHASES.PLAYING}
        onExit={handleExit}
        hint={hint}
      />{" "}
    </main>
  );
}
