import { Link } from "react-router-dom";
import { FAMILIES, summariesOfFamily, type GenreSummary } from "../../data";

/** The museum corridor: walk to the previous or next room of the wing without going back upstairs. */
export default function RoomCorridor({ genreId, family }: { genreId: string; family: string }) {
  const rooms = summariesOfFamily(family);
  const i = rooms.findIndex((g) => g.id === genreId);
  const prev: GenreSummary | undefined = rooms[i - 1];
  const next: GenreSummary | undefined = rooms[i + 1];
  const wing = FAMILIES.find((f) => f.id === family);

  return (
    <nav className="room-corridor" aria-label="Museum corridor">
      {prev ? (
        <Link className="room-corridor__door room-corridor__door--prev" to={`/room/${prev.id}`}>
          <span className="mono-label">← previous room</span>
          <span className="room-corridor__name">{prev.title}</span>
        </Link>
      ) : (
        <span className="room-corridor__door room-corridor__door--void" aria-hidden="true" />
      )}
      <Link className="room-corridor__lobby mono-label" to="/">
        {wing ? wing.label.toLowerCase() : "the lobby"} · back to the lobby
      </Link>
      {next ? (
        <Link className="room-corridor__door room-corridor__door--next" to={`/room/${next.id}`}>
          <span className="mono-label">next room →</span>
          <span className="room-corridor__name">{next.title}</span>
        </Link>
      ) : (
        <span className="room-corridor__door room-corridor__door--void" aria-hidden="true" />
      )}
    </nav>
  );
}
