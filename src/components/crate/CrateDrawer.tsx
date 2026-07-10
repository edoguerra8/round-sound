import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { albumByGlobalId, type AlbumRef } from "../../data";
import { removeFromCrate, useCrate } from "../../lib/crate";
import { buildDiscoverUrl } from "../../lib/appleMusic";
import AlbumCover from "../shared/AlbumCover";
import Receipt from "./Receipt";
import "../../styles/crate.css";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function CrateDrawer({ open, onClose }: Props) {
  const crate = useCrate();
  const items = crate.map(albumByGlobalId).filter((x): x is AlbumRef => Boolean(x));

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="booth-scrim"
            aria-label="Close crate"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="crate-drawer"
            role="dialog"
            aria-label="Your crate"
            initial={{ x: "104%" }}
            animate={{ x: 0 }}
            exit={{ x: "104%" }}
            transition={{ type: "spring", damping: 30, stiffness: 260 }}
          >
            <header className="crate-drawer__header">
              <h2 className="crate-drawer__title">Your Crate</h2>
              <button className="booth__close" onClick={onClose} aria-label="Close">
                ✕
              </button>
            </header>

            {items.length === 0 ? (
              <div className="crate-drawer__empty">
                <p className="wall-text">
                  The crate is empty. Add records as you go — there&rsquo;s nothing to check out.
                </p>
              </div>
            ) : (
              <div className="crate-drawer__scroll">
                <ul className="crate-drawer__list">
                  {items.map((ref) => (
                    <li key={ref.globalId} className="crate-item">
                      <Link
                        to={`/room/${ref.genre.id}/album/${ref.album.id}`}
                        onClick={onClose}
                        className="crate-item__cover"
                      >
                        <AlbumCover album={ref.album} size={300} />
                      </Link>
                      <div className="crate-item__info">
                        <span className="mono-label">{ref.album.artist}</span>
                        <span className="crate-item__title">
                          {ref.album.title} ({ref.album.year})
                        </span>
                        <span className="crate-item__room mono-label">{ref.genre.title}</span>
                      </div>
                      <div className="crate-item__actions">
                        <a
                          className="crate-item__discover"
                          href={buildDiscoverUrl(ref.album)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Discover on Apple Music"
                        >
                          ↗
                        </a>
                        <button
                          className="crate-item__remove"
                          onClick={() => removeFromCrate(ref.globalId)}
                          aria-label={`Remove ${ref.album.title}`}
                        >
                          ✕
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <Receipt items={items} />
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
