import MenuCard from "./MenuCard";

const items = [
  { title: "New Game", subtitle: "Against AI", icon: "psychology", path: "/game" },
  { title: "Local Duel", subtitle: "Multiplayer", icon: "group", path: "/game" },
  { title: "The Rules", subtitle: "How to Play", icon: "menu_book", path: "/rules" },
];

export default function MenuGrid() {
  return (
    <section className="grid grid-cols-3 w-full max-w-3xl" style={{ gap: "16px", padding: "16px" }}>
      {items.map((item) => (
        <MenuCard key={item.title} {...item} />
      ))}
    </section>
  );
}
