import { useEffect, useState } from "react";

// Keep each history entry independent, including visits to the same audience.
export function useGuideSelection(key: string, count: number, collapsible = false) {
  function read() {
    const saved = history.state?.[key];
    return Number.isInteger(saved) && saved >= (collapsible ? -1 : 0) && saved < count
      ? Number(saved) : 0;
  }
  const [index, setIndex] = useState(read);
  useEffect(() => {
    const restore = () => setIndex(read());
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [key, count, collapsible]);
  function choose(next: number) {
    history.replaceState({ ...history.state, [key]: next }, "");
    setIndex(next);
  }
  return [index, choose] as const;
}
