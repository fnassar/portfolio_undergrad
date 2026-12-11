import { useEffect, useState } from "react";

// A full-screen view that the browser's Back button closes. Opening it adds a history entry; closing
// it (a button, Esc, or Back) leaves that entry, so Back never skips past the page.
export default function useHistoryScreen(key) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onPop = () => setOpen(Boolean(window.history.state?.[key]));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [key]);

  const show = () => {
    window.history.pushState({ [key]: true }, "");
    setOpen(true);
  };

  const hide = () => {
    if (window.history.state?.[key]) window.history.back();
    else setOpen(false);
  };

  return [open, show, hide];
}
