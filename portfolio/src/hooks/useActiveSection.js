import { useEffect, useState } from "react";

// The id of the section (from `ids`) crossing the middle of the screen, or null.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  const key = ids.join(" ");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    key.split(" ").forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [key]);

  return active;
}
