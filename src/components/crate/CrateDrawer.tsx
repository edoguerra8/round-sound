import { AnimatePresence, m } from "framer-motion";
import { Link } from "react-router-dom";
import { removeFromCrate, useCrate } from "../../lib/crate";
import { useCrateItems } from "../../hooks/useGenre";
import { listenUrl, usePlayer } from "../../lib/listen";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import AlbumCover from "../shared/AlbumCover";
import Receipt from "./Receipt";
import "../../styles/booth.css"; /* the shared drawer shell (.booth, scrim, topbar) */
import "../../styles/crate.css";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function CrateDrawer({ open, onClose }: Props) {
  const crate = useCrate();
  const player = usePlayer() ?? "apple";
  const items = useCrateItems(crate);
  const isMobile = useMediaQuery("(max-width: 700px)");

  const drawerMotion = isMobile
    ? { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" } }
    : { initial: { x: "104%" }, animate: { x: 0 }, exit: { x: "104%" } };

  return (
    <AnimatePresence>
      {open && (
        <>
          <m.button
            className="booth-scrim"
            aria-label="Close crate"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
          <m.aside
            className="booth crate-drawer"
            role="dialog"
            aria-label="Your crate"
            {...drawerMotion}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <header className="booth__topbar">
              <span className="mono-label">your crate — a wishlist, not a cart</span>
              <button className="booth__close" onClick={onClose} aria-label="Close">
                ✕
              </button>
            </header>

            <div className="crate-drawer__scroll">
              {crate.length === 0 ? (
                <p className="hand-note crate-drawer__empty">nothing dug up yet</p>
              ) : (
                <>
                  <ul className="crate-drawer__list">
                    {items.map((item) => (
                      <li key={item.globalId} className="crate-item">
                        <Link
                          to={`/room/${item.genreId}/album/${item.album.id}`}
                          onClick={onClose}
                          className="crate-item__cover"
                          aria-label={`${item.album.title} in ${item.genreTitle}`}
                        >
                          <AlbumCover album={item.album} size={300} />
                        </Link>
                        <div className="crate-item__info">
                          <span className="crate-item__title">{item.album.title}</span>
                          <span className="crate-item__meta">
                            {item.album.artist} · {item.album.year}
                          </span>
                        </div>
                        <div className="crate-item__actions">
                          <a
                            className="crate-item__discover"
                            href={listenUrl(item.album, player)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Listen on Apple Music"
                          >
                            ↗
                          </a>
                          <button
                            className="crate-item__remove"
                            onClick={() => removeFromCrate(item.globalId)}
                            aria-label={`Remove ${item.album.title}`}
                          >
                            ✕
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <Receipt items={items} />
                </>
              )}
            </div>
          </m.aside>
        </>
      )}
    </AnimatePresence>
  );
}
