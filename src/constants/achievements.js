import goldImg from "../assets/images/skins/gold.png";
import iceImg from "../assets/images/skins/ice.png";
import lavaImg from "../assets/images/skins/lava.png";

export const ACHIEVEMENTS = [
  { id: "rookie", winsRequired: 1, title: "Rookie", icon: "military_tech" },
  { id: "strategist", winsRequired: 5, title: "Strategist", icon: "workspace_premium" },
  { id: "nim-master", winsRequired: 15, title: "Nim Master", icon: "emoji_events" },
  { id: "legend", winsRequired: 30, title: "Legend", icon: "diamond" },
];

export const STONE_SKINS = [
  { id: "classic", name: "Classic", winsRequired: 0, image: null },
  { id: "gold", name: "Gold", winsRequired: 5, image: goldImg },
  { id: "ice", name: "Ice", winsRequired: 15, image: iceImg },
  { id: "lava", name: "Lava", winsRequired: 30, image: lavaImg },
];
