import { lazy, Suspense, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { useCrate } from "./lib/crate";
import NoiseOverlay from "./components/shared/NoiseOverlay";
import ScrollMemory from "./components/shared/ScrollMemory";
import SpiralMark from "./components/shared/SpiralMark";
import Lobby from "./components/lobby/Lobby";
import CrateDrawer from "./components/crate/CrateDrawer";
import "./styles/app.css";

const Room = lazy(() => import("./components/room/Room"));
const About = lazy(() => import("./components/about/About"));
const SearchOmni = lazy(() => import("./components/shared/SearchOmni"));

export default function App() {
  const crate = useCrate();
  const [crateOpen, setCrateOpen] = useState(false);
  const [omniOpen, setOmniOpen] = useState(false);

  return (
    <>
      <ScrollMemory />
      <header className="site-header">
        <Link to="/" className="site-header__brand" aria-label="Back to the lobby">
          <span className="site-header__mark" aria-hidden="true">
            <SpiralMark />
          </span>
          Round Sound
        </Link>
        <button
          className="site-header__crate"
          onClick={() => setCrateOpen(true)}
          aria-label={`Open your crate, ${crate.length} records`}
        >
          crate ({crate.length})
        </button>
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

      <CrateDrawer open={crateOpen} onClose={() => setCrateOpen(false)} />
      <Suspense fallback={null}>
        <SearchOmni open={omniOpen} setOpen={setOmniOpen} />
      </Suspense>
      <NoiseOverlay />
    </>
  );
}
