"use client";

import { useEffect } from "react";

// The top bar's LinkedIn and Contact links repeat the contact strip on the opening screen, so they stay hidden until the strip
// scrolls away under the bar, even on phones where the strip starts below the first screen.
// The hiding itself is in globals.css (.nav-late).
export function NavReveal() {
  useEffect(() => {
    const strip = document.getElementById("contact-strip");
    const root = document.documentElement;
    if (!strip) return;

    const update = () => {
      // offsetTop ignores the strip's entrance animation, so the measurement is right from the first frame.
      let top = 0;
      for (let el: HTMLElement | null = strip; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
      const bottom = top + strip.offsetHeight;
      const navHeight = 48;
      root.toggleAttribute("data-nav-links", scrollY + navHeight >= bottom);
    };

    // The huge bottom margin counts "still below the screen" as visible, so the only change it reports is the strip passing
    // under the bar. That way a menu link that jumps straight past the strip is caught too.
    const io = new IntersectionObserver(update, { rootMargin: "-48px 0px 100000px 0px" });
    io.observe(strip);
    addEventListener("resize", update);
    return () => {
      io.disconnect();
      removeEventListener("resize", update);
      root.removeAttribute("data-nav-links");
    };
  }, []);
  return null;
}
