import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { removeFromCrate, useCrate } from "../../lib/crate";
import { useCrateItems } from "../../hooks/useGenre";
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
  const items = useCrateItems(crate);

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

            {crate.length === 0 ? (
              <div className="crate-drawer__empty">
                <p className="wall-text">
                  The crate is empty. Add records as you go — there&rsquo;s nothing to check out.
                </p>
              </div>
            ) : (
              <div className="crate-drawer__scroll">
                <ul className="crate-drawer__list">
                  {items.map((item) => (
                    <li key={item.globalId} className="crate-item">
                      <Link
                        to={`/room/${item.genreId}/album/${item.album.id}`}
                        onClick={onClose}
                        className="crate-item__cover"
                      >
                        <AlbumCover album={item.album} size={300} />
                      </Link>
                      <div className="crate-item__info">
                        <span className="mono-label">{item.album.artist}</span>
                        <span className="crate-item__title">
                          {item.album.title} ({item.album.year})
                        </span>
                        <span className="crate-item__room mono-label">{item.genreTitle}</span>
                      </div>
                      <div className="crate-item__actions">
                        <a
                          className="crate-item__discover"
                          href={buildDiscoverUrl(item.album)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Discover on Apple Music"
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
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
