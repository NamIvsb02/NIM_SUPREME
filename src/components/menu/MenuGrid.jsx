import MenuCard from "./MenuCard";

const items = [
  { title: "New Game", subtitle: "vs AI or Friend", icon: "psychology", path: "/game-setup" },
  { title: "Continue", subtitle: "Resume Game", icon: "play_circle", path: "/resume" },
  { title: "The Rules", subtitle: "How to Play", icon: "menu_book", path: "/rules" },
];

export default function MenuGrid() {
  return (
    <section className="grid grid-cols-3 w-full max-w-3xl" style={{ gap: "16px", padding: "16px", marginTop: 10 }}>
      {items.map((item) => (
        <MenuCard key={item.title} {...item} />
      ))}
    </section>
  );
}
