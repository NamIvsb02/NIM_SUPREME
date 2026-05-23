import Navbar from "../components/layout/Navbar";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import HeroSection from "../components/menu/HeroSection";
import MenuGrid from "../components/menu/MenuGrid";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden" style={{ background: "var(--color-background)" }}>
      <BackgroundEffects />
      <Navbar />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
        <HeroSection />
        <MenuGrid className="p-36" />
        <footer className="mt-12 pb-8">
          <p className="text-xs text-center" style={{ color: "var(--color-on-surface-variant)", opacity: 0.45 }}>
            Designed for Focus • Nim Strategic Version 1.0.4
          </p>
        </footer>
      </div>
    </main>
  );
}
