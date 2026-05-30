export const GAME_PHASES = {
  PLAYING: "playing",
  THINKING: "thinking",
  GAMEOVER: "gameover",
};

export const PLAYERS = {
  PLAYER: "player",
  AI: "ai",
  PLAYER_1: "player1",
  PLAYER_2: "player2",
};

export const GAME_MODES = {
  AI: "ai",
  PVP: "pvp",
};

export const GAME_VARIANTS = {
  NORMAL: "normal", // người lấy viên cuối THẮNG
  MISERE: "misere", // người lấy viên cuối THUA
};

export const PILE_CONFIGS = {
  basic: [3, 5, 7],
  standard: [1, 3, 5, 7],
  master: [1, 3, 5, 7, 9],
};

export const INITIAL_HEAPS = [3, 5, 7];

export const AI_DELAY = 1500;
