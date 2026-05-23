import Navbar from "../components/layout/Navbar";

export default function MainLayout({ children }) {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      {children}
    </main>
  );
}
