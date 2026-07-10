import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { m } from "framer-motion";
import type { Album, GenreMap } from "../../types";
import { globalAlbumId } from "../../data";
import { toggleCrate, useCrate } from "../../lib/crate";
import { useSamples } from "../../hooks/useGenre";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Flag from "../shared/Flag";
import AlbumCover from "../shared/AlbumCover";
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
      <m.button
        className="booth-scrim"
        aria-label="Close the listening booth"
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
      <m.aside
        className="booth"
        role="dialog"
        aria-label={`${album.title} by ${album.artist}`}
        {...drawerMotion}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <header className="booth__topbar">
          <span className="mono-label">listening booth</span>
          <button className="booth__close" onClick={close} aria-label="Close">
            ✕
          </button>
        </header>

        <div className="booth__scroll">
          <div className="booth__sleeve">
            <AlbumCover album={album} size={600} priority />
          </div>

          <div className="booth__heading">
            <p className="mono-label booth__artist">
              {album.artist} <Flag country={album.country} />
            </p>
            <h2 className="booth__title">{album.title}</h2>
            <p className="booth__year">{album.year}</p>
            {album.startHere && (
              <p className="hand-note booth__start-note" aria-hidden="true">
                start the room here
              </p>
            )}
          </div>

          <p className="booth__blurb">{album.blurb}</p>

          <div className="booth__actions">
            <DiscoverButton album={album} />
            <button
              className="hand-note booth__crate-toggle"
              onClick={() => toggleCrate(gid)}
            >
              {inCrate ? "✓ in your crate" : "+ add to the crate"}
            </button>
          </div>

          <SampleDNA album={album} samples={samples} />
        </div>
      </m.aside>
    </>
  );
}
