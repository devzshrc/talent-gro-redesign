import { useEffect } from "react";

// Retain fractional trackpad movement until it adds up to a full pixel.
// Touch, horizontal gestures, zoom and keyboard scrolling stay native.
export function useSmoothScroll(organization: boolean) {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let target = scrollY;
    let position = scrollY;
    let last = 0;
    let response = 90;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }

    function tick(time: number) {
      if (Math.abs(scrollY - position) > 1) {
        stop();
        return;
      }
      const dt = Math.max(0, Math.min(50, time - last));
      last = time;
      position += (target - position) * (1 - Math.exp(-dt / response));
      if (Math.abs(target - position) < 0.5) position = target;
      window.scrollTo({ top: position, behavior: "instant" });
      frame = position === target ? 0 : requestAnimationFrame(tick);
    }

    function wheel(event: WheelEvent) {
      const { deltaY, deltaX, deltaMode } = event;
      if (
        !event.cancelable ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        !deltaY ||
        Math.abs(deltaX) >= Math.abs(deltaY) ||
        !(event.target instanceof Element) ||
        event.target.closest(
          "dialog,[popover],textarea,select,[contenteditable]",
        ) ||
        document.querySelector("dialog[open]")
      ) {
        stop();
        return;
      }
      const delta =
        deltaY * (deltaMode === 1 ? 16 : deltaMode === 2 ? innerHeight : 1);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max <= 0) return;
      const now = performance.now();
      if (!last || now - last > 150 || Math.abs(scrollY - position) > 1) {
        position = target = scrollY;
      }
      // Drop remaining momentum immediately on reversal.
      if ((target - position) * delta < 0) target = position;
      target = Math.min(max, Math.max(0, target + delta));
      // Shorter settling time for precise gestures, longer for wheel steps.
      response = 48 + 48 * Math.min(1, Math.abs(delta) / 100);
      event.preventDefault();
      if (!frame) {
        last = now;
        frame = requestAnimationFrame(tick);
      }
    }
    function sync() {
      stop();
      window.removeEventListener("wheel", wheel);
      if (!reduce.matches)
        window.addEventListener("wheel", wheel, { passive: false });
    }
    sync();
    reduce.addEventListener("change", sync);
    window.addEventListener("pointerdown", stop, true);
    window.addEventListener("keydown", stop, true);
    return () => {
      stop();
      reduce.removeEventListener("change", sync);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("pointerdown", stop, true);
      window.removeEventListener("keydown", stop, true);
    };
  }, [organization]);
}
