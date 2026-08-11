import { useAchievementsContext } from "../../context/AchievementsContext";
import { STONE_SKINS } from "../../constants/achievements";

export default function Stone({ selected, onClick, disabled }) {
  const achievements = useAchievementsContext();
  const skinId = achievements?.equippedSkinId ?? "classic";
  const skin = STONE_SKINS.find((s) => s.id === skinId) ?? STONE_SKINS[0];

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-16 h-16 rounded-full border-2
        transition-all duration-300
        active:scale-90
        ${disabled ? "cursor-default" : "cursor-pointer hover:scale-110"}
        ${selected ? "stone-selected" : ""}
      `}
      style={{
        backgroundColor: selected ? "var(--color-primary)" : "var(--color-primary-container)",
        backgroundImage: skin.image ? `url(${skin.image})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderColor: selected ? "var(--color-on-primary-container)" : "rgba(74,101,73,0.2)",
        boxShadow: selected ? "0 0 0 3px rgba(74,101,73,0.35)" : "none",
      }}
    />
  );
}
