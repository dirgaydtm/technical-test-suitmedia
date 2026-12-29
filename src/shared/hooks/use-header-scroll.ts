import { useEffect, useState } from "react";

const SCROLL_THRESHOLD = 5;

export function useHeaderScroll() {
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    let lastY = window.scrollY;

    function onScroll() {
      const y = window.scrollY;
      setAtTop(y <= 0);
      if (Math.abs(y - lastY) < SCROLL_THRESHOLD) return;
      setHidden(y > lastY && y > 0);
      lastY = y;
    }

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { hidden, atTop };
}
