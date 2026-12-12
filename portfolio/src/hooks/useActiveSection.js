import { useEffect, useState } from "react";

// The id of the section (from `ids`) under the middle of the screen, or null. Checked after every
// scroll and resize (once per frame), so a fast scroll or a short screen never misses one.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  const key = ids.join(" ");

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      const current = key.split(" ").find((id) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= middle && rect.bottom > middle;
      });
      setActive(current ?? null);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key]);

  return active;
}
