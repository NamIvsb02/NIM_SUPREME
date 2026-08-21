import MenuCard from "./MenuCard";
import { useLanguageContext } from "../../context/LanguageContext";

export default function MenuGrid() {
  const { t } = useLanguageContext();

  const items = [
    { title: t("menu_newgame_title"), subtitle: t("menu_newgame_subtitle"), icon: "psychology", path: "/game-setup" },
    { title: t("menu_continue_title"), subtitle: t("menu_continue_subtitle"), icon: "play_circle", path: "/resume" },
    { title: t("menu_rules_title"), subtitle: t("menu_rules_subtitle"), icon: "menu_book", path: "/rules" },
  ];

  return (
    <section className="grid grid-cols-3 w-full max-w-3xl" style={{ gap: "16px", padding: "16px", marginTop: 10 }}>
      {items.map((item) => (
        <MenuCard key={item.title} {...item} />
      ))}
    </section>
  );
}
