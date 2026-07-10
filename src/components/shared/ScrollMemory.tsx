import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Keeps the visitor's place in the museum. Each page's scroll position is
 * saved per path; back/forward restores it (waiting for lazy room chunks to
 * stretch the page), any other navigation starts at the top. The booth route
 * is an overlay on its room, so opening/closing it never moves the scroll.
 */

const keyFor = (pathname: string) => `diggers-museum:scroll:${pathname.replace(/\/album\/.*$/, "")}`;

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

export default function ScrollMemory() {
  const location = useLocation();
  const navType = useNavigationType();
  const base = location.pathname.replace(/\/album\/.*$/, "");

  useLayoutEffect(() => {
    const key = keyFor(base);

    if (navType === "POP") {
      const y = Number(sessionStorage.getItem(key) ?? 0);
      // async room chunks arrive a beat later — wait until the page is tall enough
      let tries = 0;
      const restore = () => {
        if (document.documentElement.scrollHeight - window.innerHeight >= y || tries > 30) {
          window.scrollTo(0, y);
        } else {
          tries++;
          requestAnimationFrame(restore);
        }
      };
      restore();
    } else {
      window.scrollTo(0, 0);
    }

    const save = () => sessionStorage.setItem(key, String(window.scrollY));
    window.addEventListener("scroll", save, { passive: true });
    return () => {
      save();
      window.removeEventListener("scroll", save);
    };
  }, [base, navType]);

  return null;
}
