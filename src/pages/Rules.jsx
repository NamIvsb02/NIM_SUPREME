import Navbar from "../components/layout/Navbar";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import Button from "../components/common/Button";
import { useLanguageContext } from "../context/LanguageContext";

export default function Rules() {
  const { t } = useLanguageContext();

  const rules = [
    { id: 1, title: t("rule1_title"), description: t("rule1_desc") },
    { id: 2, title: t("rule2_title"), description: t("rule2_desc") },
    { id: 3, title: t("rule3_title"), description: t("rule3_desc") },
  ];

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
                style={{ background: "var(--color-panel-bg)", border: "1px solid var(--color-panel-border)", minHeight: "280px" }}
              >
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#4a6549 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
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
                  {t("rules_tagline")}
                </p>
              </div>

              <div className="rounded-2xl" style={{ background: "rgba(210,230,237,0.3)", border: "1px solid rgba(195,200,191,0.15)", padding: "15px 10px 15px 10px" }}>
                <h3 className="text-xl font-semibold mb-2" style={{ color: "var(--color-on-secondary-container)" }}>
                  {t("protip_label")}
                </h3>
                <p style={{ color: "var(--color-on-surface-variant)", lineHeight: 1.6 }}>{t("protip_text")}</p>
              </div>
            </div>

            {/* Cột phải */}
            <div className="md:col-span-7 ">
              <div className="rounded-2xl" style={{ background: "var(--color-panel-bg)", border: "1px solid var(--color-panel-border)", padding: "20px", margin: "0 0 5px 0" }}>
                <div className="mb-8">
                  <span className="inline-block rounded-full text-xs font-semibold mb-4" style={{ background: "rgba(139,168,136,0.15)", color: "var(--color-primary)", padding: "7px" }}>
                    {t("rules_badge")}
                  </span>
                  <h1 className="text-5xl font-bold tracking-tight" style={{ color: "var(--color-on-surface)", margin: "0 0 15px 0" }}>
                    {t("rules_title")}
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

                <div style={{ marginTop: "20px" }}>
                  <Button to="/" variant="primary" className="flex items-center w-2/9">
                    <span className="font-bold text-center" style={{ padding: "25px 12px" }}>
                      {t("rules_back")}
                    </span>
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                {[
                  { icon: "group", label: t("rules_players") },
                  { icon: "schedule", label: t("rules_duration") },
                ].map(({ icon, label }) => (
                  <div key={label} className="rounded-2xl p-6 text-center" style={{ background: "var(--color-panel-bg)", border: "1px solid var(--color-panel-border)" }}>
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
