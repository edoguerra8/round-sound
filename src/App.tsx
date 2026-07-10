import { lazy, Suspense, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { useTheme } from "./lib/theme";
import { useCrate } from "./lib/crate";
import NoiseOverlay from "./components/shared/NoiseOverlay";
import ScrollMemory from "./components/shared/ScrollMemory";
import MuseumBadge from "./components/shared/MuseumBadge";
import VinylCompanion from "./components/shared/VinylCompanion";
import ThemeToggle from "./components/shared/ThemeToggle";
import Lobby from "./components/lobby/Lobby";
import CrateDrawer from "./components/crate/CrateDrawer";
import "./styles/app.css";

const Room = lazy(() => import("./components/room/Room"));
const About = lazy(() => import("./components/about/About"));
const SearchOmni = lazy(() => import("./components/shared/SearchOmni"));

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const crate = useCrate();
  const [crateOpen, setCrateOpen] = useState(false);
  const [omniOpen, setOmniOpen] = useState(false);

  return (
    <>
      <ScrollMemory />
      <header className="site-header">
        <Link to="/" className="site-header__brand">
          <MuseumBadge className="site-header__badge" />
          Diggers&rsquo; Museum
        </Link>
        <span className="site-header__tagline">nothing for sale · choose, and listen</span>
        <span className="site-header__spacer" />
        <button className="header-btn" onClick={() => setOmniOpen(true)}>
          Search <kbd>⌘K</kbd>
        </button>
        <button className="header-btn" onClick={() => setCrateOpen(true)} aria-label={`Open your crate, ${crate.length} records`}>
          Crate
          {crate.length > 0 && <span className="header-btn__count">{crate.length}</span>}
        </button>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Lobby />} />
          <Route path="/about" element={<About />} />
          <Route path="/room/:genreId" element={<Room />} />
          <Route path="/room/:genreId/album/:albumId" element={<Room />} />
          <Route path="*" element={<Lobby />} />
        </Routes>
      </Suspense>

      <VinylCompanion />
      <CrateDrawer open={crateOpen} onClose={() => setCrateOpen(false)} />
      <Suspense fallback={null}>
        <SearchOmni open={omniOpen} setOpen={setOmniOpen} />
      </Suspense>
      <NoiseOverlay />
    </>
  );
}
