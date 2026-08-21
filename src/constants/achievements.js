import goldImg from "../assets/images/skins/gold.png";
import iceImg from "../assets/images/skins/ice.png";
import lavaImg from "../assets/images/skins/lava.png";

export const ACHIEVEMENTS = [
  { id: "rookie", winsRequired: 1, titleKey: "ach_title_rookie", icon: "military_tech" },
  { id: "strategist", winsRequired: 5, titleKey: "ach_title_strategist", icon: "workspace_premium" },
  { id: "nim-master", winsRequired: 15, titleKey: "ach_title_nimmaster", icon: "emoji_events" },
  { id: "legend", winsRequired: 30, titleKey: "ach_title_legend", icon: "diamond" },
];

export const STONE_SKINS = [
  { id: "classic", nameKey: "skin_classic", winsRequired: 0, image: null },
  { id: "gold", nameKey: "skin_gold", winsRequired: 5, image: goldImg },
  { id: "ice", nameKey: "skin_ice", winsRequired: 15, image: iceImg },
  { id: "lava", nameKey: "skin_lava", winsRequired: 30, image: lavaImg },
];
