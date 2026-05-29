import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MatchHistoryProvider } from "./context/MatchHistoryContext";
import { SavedGamesProvider } from "./context/SavedGamesContext";
import { MusicProvider } from "./context/MusicContext";
import { SettingsProvider } from "./context/SettingsContext";
import AppRoutes from "./routes/AppRoutes";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <SettingsProvider>
        <MatchHistoryProvider>
          <SavedGamesProvider>
            <MusicProvider>
              <AppRoutes />
            </MusicProvider>
          </SavedGamesProvider>
        </MatchHistoryProvider>
      </SettingsProvider>
    </BrowserRouter>
  </StrictMode>,
);
