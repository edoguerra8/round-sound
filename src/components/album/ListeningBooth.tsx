import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import type { Album, GenreMap } from "../../types";
import { globalAlbumId } from "../../data";
import { toggleCrate, useCrate } from "../../lib/crate";
import { useSamples } from "../../hooks/useGenre";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Flag from "../shared/Flag";
import SleeveArt from "./SleeveArt";
import DiscoverButton from "./DiscoverButton";
import SampleDNA from "./SampleDNA";
import "../../styles/booth.css";

interface Props {
  genre: GenreMap;
  album: Album;
}

export default function ListeningBooth({ genre, album }: Props) {
  const navigate = useNavigate();
  const crate = useCrate();
  const isMobile = useMediaQuery("(max-width: 700px)");
  const gid = globalAlbumId(genre.id, album.id);
  const inCrate = crate.includes(gid);
  const samples = useSamples(gid);

  const close = () => navigate(`/room/${genre.id}`);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [genre.id]);

  const drawerMotion = isMobile
    ? { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" } }
    : { initial: { x: "104%" }, animate: { x: 0 }, exit: { x: "104%" } };

  return (
    <>
      <motion.button
        className="booth-scrim"
        aria-label="Close the listening booth"
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.aside
        className="booth"
        role="dialog"
        aria-label={`${album.title} by ${album.artist}`}
        {...drawerMotion}
        transition={{ type: "spring", damping: 30, stiffness: 260 }}
      >
        <header className="booth__topbar">
          <span className="mono-label">
            listening booth · <Link to={`/room/${genre.id}`}>{genre.title}</Link>
          </span>
          <button className="booth__close" onClick={close} aria-label="Close">
            ✕
          </button>
        </header>

        <div className="booth__scroll">
          <SleeveArt album={album} />

          <div className="booth__heading">
            <p className="mono-label booth__artist">
              {album.artist} <Flag country={album.country} />
            </p>
            <h2 className="booth__title">{album.title}</h2>
            <p className="mono-label booth__year">
              {album.year}
              {album.startHere && <span className="booth__start-chip"> · start here</span>}
            </p>
          </div>

          <p className="wall-text booth__blurb">{album.blurb}</p>

          <div className="booth__actions">
            <DiscoverButton album={album} />
            <button
              className={inCrate ? "crate-toggle crate-toggle--in" : "crate-toggle"}
              onClick={() => toggleCrate(gid)}
            >
              {inCrate ? "✓ In your crate" : "+ Add to crate"}
            </button>
          </div>

          <SampleDNA album={album} samples={samples} />
        </div>
      </motion.aside>
    </>
  );
}
