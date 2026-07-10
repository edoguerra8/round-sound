import { Link } from "react-router-dom";
import { summariesOfFamily, type GenreSummary } from "../../data";

/** The corridor: walk to the previous or next room of the wing without going back upstairs. */
export default function RoomCorridor({ genreId, family }: { genreId: string; family: string }) {
  const rooms = summariesOfFamily(family);
  const i = rooms.findIndex((g) => g.id === genreId);
  const prev: GenreSummary | undefined = rooms[i - 1];
  const next: GenreSummary | undefined = rooms[i + 1];

  return (
    <nav className="room-corridor" aria-label="Museum corridor">
      <span className="pencil-line room-corridor__rule" aria-hidden="true" />
      {prev ? (
        <Link className="room-corridor__door" to={`/room/${prev.id}`}>
          ← {prev.title}
        </Link>
      ) : (
        <span className="room-corridor__door room-corridor__door--void" aria-hidden="true" />
      )}
      <Link className="room-corridor__lobby" to="/">
        lobby
      </Link>
      {next ? (
        <Link className="room-corridor__door room-corridor__door--next" to={`/room/${next.id}`}>
          {next.title} →
        </Link>
      ) : (
        <span className="room-corridor__door room-corridor__door--void" aria-hidden="true" />
      )}
    </nav>
  );
}
