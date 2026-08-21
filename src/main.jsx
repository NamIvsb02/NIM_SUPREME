import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { MatchHistoryProvider } from "./context/MatchHistoryContext";
import { SavedGamesProvider } from "./context/SavedGamesContext";
import { MusicProvider } from "./context/MusicContext";
import { SettingsProvider } from "./context/SettingsContext";
import { AchievementsProvider } from "./context/AchievementsContext";
import AppRoutes from "./routes/AppRoutes";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <LanguageProvider>
        <SettingsProvider>
          <AchievementsProvider>
            <MatchHistoryProvider>
              <SavedGamesProvider>
                <MusicProvider>
                  <AppRoutes />
                </MusicProvider>
              </SavedGamesProvider>
            </MatchHistoryProvider>
          </AchievementsProvider>
        </SettingsProvider>
      </LanguageProvider>
    </HashRouter>
  </StrictMode>,
);
