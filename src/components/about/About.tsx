import { useEffect } from "react";
import { Link } from "react-router-dom";
import SpiralMark from "../shared/SpiralMark";
import "../../styles/about.css";

/** Room 0 — the manifesto. The philosophy of the place, hung like wall-text. */
export default function About() {
  useEffect(() => {
    document.title = "Room 0: The Manifesto — Round Sound";
    return () => {
      document.title = "Round Sound — choose, and listen";
    };
  }, []);

  return (
    <main className="page about">
      <article className="about__panel">
        <p className="mono-label about__kicker">room 0 · the manifesto</p>
        <h1 className="about__title">Nothing here is for sale.</h1>

        <div className="about__text">
          <p className="wall-text">
            This is a record shop with no till. Every sleeve on these walls was dug up, listened
            to, argued over and finally hung — not to be sold, but to be found. Where a shop would
            say <em>buy</em>, this place says <em>listen</em>.
          </p>
          <p className="wall-text">
            There is no algorithm in the building. No autoplay, no &ldquo;because you liked&rdquo;,
            no queue curling around the block. You walk the wings, you pull a record from the
            crate, you read the wall-text, and you decide. The choosing <em>is</em> the listening.
          </p>
          <p className="wall-text">
            {`Two hundred and forty rooms won't hold all of music — they aren't meant to. Each room
            is a starting point: a way into a genre, marked with a place to begin and a path to
            walk. The real collection is the one you leave with.`}
          </p>
          <p className="wall-text">
            Admission is free. The checkout prints a receipt for a total of 0.00 —{" "}
            <span className="hand-note">paid in curiosity</span>. Dig deeper.
          </p>
        </div>

        <div className="about__mark" aria-hidden="true">
          <SpiralMark />
        </div>

        <Link to="/" className="mono-label about__back">
          ← enter the lobby
        </Link>
      </article>
    </main>
  );
}
