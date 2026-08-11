import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Game from "../pages/Game";
import Rules from "../pages/Rules";
import GameSetup from "../pages/GameSetup";
import History from "../pages/History";
import Resume from "../pages/Resume";
import Settings from "../pages/Settings";
import Achievements from "../pages/Achievements";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/game" element={<Game />} />
      <Route path="/game-setup" element={<GameSetup />} />
      <Route path="/rules" element={<Rules />} />
      <Route path="/history" element={<History />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/achievements" element={<Achievements />} />
    </Routes>
  );
}
