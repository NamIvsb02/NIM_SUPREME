import Navbar from "../components/layout/Navbar";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import { rules, proTip } from "../data/rules";
import { Link } from "react-router-dom";

export default function Rules() {
  return (
    <main className="min-h-screen" style={{ background: "var(--color-background)" }}>
      <BackgroundEffects />
      <Navbar />

      <div className="flex items-center justify-center min-h-screen" style={{ padding: "100px 40px 80px" }}>
        <div className="w-full max-w-5xl">
          <div className="grid md:grid-cols-12 gap-6">
            {/* Cột trái */}
            <div className="md:col-span-5 flex flex-col gap-6">
              <div
                className="rounded-2xl p-8 flex flex-col items-center justify-center relative overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.8)",
                  border: "1px solid rgba(0,0,0,0.05)",
                  minHeight: "280px",
                }}
              >
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: "radial-gradient(#4a6549 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
                <div className="flex flex-col gap-4 z-10">
                  <div className="flex gap-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full" style={{ background: "var(--color-primary)" }} />
                    ))}
                  </div>
                  <div className="flex gap-3 justify-center">
                    <div className="w-10 h-10 rounded-full" style={{ background: "var(--color-primary)" }} />
                    <div className="w-10 h-10 rounded-full" style={{ background: "var(--color-primary)", opacity: 0.35 }} />
                  </div>
                  <div className="flex justify-end">
                    <div className="w-10 h-10 rounded-full" style={{ background: "var(--color-primary)" }} />
                  </div>
                </div>
                <p className="mt-8 text-sm font-semibold z-10" style={{ color: "var(--color-on-surface-variant)" }}>
                  Simple. Strategic. Final.
                </p>
              </div>

              <div
                className="rounded-2xl p-6"
                style={{
                  background: "rgba(210,230,237,0.3)",
                  border: "1px solid rgba(195,200,191,0.15)",
                }}
              >
                <h3 className="text-xl font-semibold mb-2" style={{ color: "var(--color-on-secondary-container)" }}>
                  Pro Tip
                </h3>
                <p style={{ color: "var(--color-on-surface-variant)", lineHeight: 1.6 }}>{proTip}</p>
              </div>
            </div>

            {/* Cột phải */}
            <div className="md:col-span-7">
              <div
                className="rounded-2xl p-10"
                style={{
                  background: "rgba(255,255,255,0.8)",
                  border: "1px solid rgba(0,0,0,0.05)",
                }}
              >
                <div className="mb-8">
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
                    style={{
                      background: "rgba(139,168,136,0.15)",
                      color: "var(--color-primary)",
                    }}
                  >
                    GUIDE
                  </span>
                  <h1 className="text-5xl font-bold tracking-tight" style={{ color: "var(--color-on-surface)" }}>
                    How to Play
                  </h1>
                </div>

                <div className="flex flex-col gap-6">
                  {rules.map((rule) => (
                    <div key={rule.id} className="flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ background: "var(--color-primary)" }}>
                        {rule.id}
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-1" style={{ color: "var(--color-on-surface)" }}>
                          {rule.title}
                        </h4>
                        <p style={{ color: "var(--color-on-surface-variant)", lineHeight: 1.6 }}>{rule.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-8 flex gap-4 flex-wrap" style={{ borderTop: "1px solid rgba(195,200,191,0.3)" }}>
                  <Link
                    to="/game"
                    className="px-10 py-4 rounded-full text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
                    style={{
                      background: "var(--color-primary)",
                      boxShadow: "0 8px 24px rgba(74,101,73,0.3)",
                    }}
                  >
                    Start New Match
                  </Link>
                  <Link
                    to="/"
                    className="px-8 py-4 rounded-full text-sm font-semibold transition-all duration-200"
                    style={{
                      background: "var(--color-surface-container-highest)",
                      color: "var(--color-on-surface-variant)",
                    }}
                  >
                    Back to Menu
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                {[
                  { icon: "group", label: "2 Players" },
                  { icon: "schedule", label: "5–10 Mins" },
                ].map(({ icon, label }) => (
                  <div
                    key={label}
                    className="rounded-2xl p-6 text-center"
                    style={{
                      background: "rgba(255,255,255,0.8)",
                      border: "1px solid rgba(0,0,0,0.05)",
                    }}
                  >
                    <span className="material-symbols-outlined block mb-2" style={{ fontSize: "32px", color: "var(--color-secondary)" }}>
                      {icon}
                    </span>
                    <p className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
