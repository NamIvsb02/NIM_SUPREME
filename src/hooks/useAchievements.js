import { useState, useCallback } from "react";
import { ACHIEVEMENTS, STONE_SKINS } from "../constants/achievements";

const STORAGE_KEY = "nim_achievements";

const defaults = {
  totalWins: 0,
  debugWinsOverride: null, // dev: ghi đè số thắng để test, null = dùng số thật
  devUnlockAll: false, // dev: mở khóa tất cả để test UI
  equippedTitleId: null,
  equippedSkinId: "classic",
};

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...defaults, ...JSON.parse(stored) } : defaults;
  } catch {
    return defaults;
  }
}

function persist(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function useAchievements() {
  const [state, setState] = useState(loadState);

  const update = useCallback((patch) => {
    setState((prev) => {
      const next = { ...prev, ...patch };
      persist(next);
      return next;
    });
  }, []);

  // Số thắng "hiệu lực" dùng để tính mở khóa — ưu tiên devUnlockAll > debug override > số thật
  const effectiveWins = state.devUnlockAll ? Infinity : (state.debugWinsOverride ?? state.totalWins);

  const unlockedAchievements = ACHIEVEMENTS.filter((a) => effectiveWins >= a.winsRequired);
  const unlockedSkins = STONE_SKINS.filter((s) => effectiveWins >= s.winsRequired);
  const nextAchievement = ACHIEVEMENTS.find((a) => effectiveWins < a.winsRequired) ?? null;

  const isSkinUnlocked = useCallback((skinId) => unlockedSkins.some((s) => s.id === skinId), [unlockedSkins]);
  const isTitleUnlocked = useCallback((achievementId) => unlockedAchievements.some((a) => a.id === achievementId), [unlockedAchievements]);

  // Gọi khi thắng 1 trận thật (chỉ chế độ vs AI — xem Game.jsx)
  const recordWin = useCallback(() => {
    update({ totalWins: state.totalWins + 1 });
  }, [state.totalWins, update]);

  const equipTitle = useCallback(
    (achievementId) => {
      if (achievementId !== null && !isTitleUnlocked(achievementId)) return;
      update({ equippedTitleId: achievementId });
    },
    [isTitleUnlocked, update],
  );

  const equipSkin = useCallback(
    (skinId) => {
      if (!isSkinUnlocked(skinId)) return;
      update({ equippedSkinId: skinId });
    },
    [isSkinUnlocked, update],
  );

  // ==== Dev/debug only ====
  const setDebugWinsOverride = useCallback((n) => update({ debugWinsOverride: n === null ? null : Math.max(0, Number(n) || 0) }), [update]);
  const setDevUnlockAll = useCallback((v) => update({ devUnlockAll: v }), [update]);
  const resetAchievements = useCallback(() => {
    persist(defaults);
    setState(defaults);
  }, []);

  const equippedTitle = ACHIEVEMENTS.find((a) => a.id === state.equippedTitleId)?.title ?? null;
  const equippedSkin = STONE_SKINS.find((s) => s.id === state.equippedSkinId) ?? STONE_SKINS[0];

  return {
    totalWins: state.totalWins,
    debugWinsOverride: state.debugWinsOverride,
    devUnlockAll: state.devUnlockAll,
    effectiveWins,
    unlockedAchievements,
    unlockedSkins,
    nextAchievement,
    equippedTitleId: state.equippedTitleId,
    equippedSkinId: state.equippedSkinId,
    equippedTitle,
    equippedSkin,
    isSkinUnlocked,
    isTitleUnlocked,
    recordWin,
    equipTitle,
    equipSkin,
    setDebugWinsOverride,
    setDevUnlockAll,
    resetAchievements,
  };
}
