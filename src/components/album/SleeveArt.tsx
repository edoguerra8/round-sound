import { useRef, useState } from "react";
import type { Album } from "../../types";
import AlbumCover from "../shared/AlbumCover";

/** big sleeve with a pointer-tracked 3D tilt and a vinyl disc peeking out on hover */
export default function SleeveArt({ album }: { album: Album }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function onPointerMove(e: React.PointerEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  }

  return (
    <div
      className="sleeve-art"
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <div className="sleeve-art__vinyl" aria-hidden="true" />
      <div
        className="sleeve-art__jacket"
        style={{ transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      >
        <AlbumCover album={album} size={600} />
        <span className="sleeve-art__price-tag mono-label" aria-hidden="true">
          DISCOVERY
        </span>
      </div>
    </div>
  );
}
